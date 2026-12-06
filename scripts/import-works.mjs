// Imports the works kept outside the repo into optimised web assets.
//
// Source of truth: /Users/yanghan/Desktop/作品集网站/作品
// Each folder is one project. The file carrying the 01 mark (or 封面/首页) is
// the cover; every other image becomes a preview page, in natural order.
//
// Run from the project root:
//   node scripts/import-works.mjs
//
// Outputs:
//   public/projects/<slug>/cover.webp  3:2 cover padded with the artwork's
//                                      edge colour, for the ring atlas
//   public/projects/<slug>/hero.webp   the same cover at its own aspect, for
//                                      the project reader (no letterboxing)
//   public/projects/<slug>/01.webp...  preview pages, max 1600px wide
//   components/ring/projects.js        regenerated project list

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC_ROOT = "/Users/yanghan/Desktop/作品集网站/作品";
const OUT_ROOT = path.resolve("public/projects");
const PROJECTS_FILE = path.resolve("components/ring/projects.js");

// Folder name -> slug, English name, discipline and year shown on the ring.
// The year is read off the source files; edit here if it should differ.
const CONFIG = [
  { folder: "Arosin", slug: "arosin", name: "Arosin", type: "Brand Identity", year: "2024" },
  { folder: "微醺时刻", slug: "mellow-drunk-hour", name: "Mellow Drunk Hour", type: "Brand Identity", year: "2026" },
  { folder: "摇尾巴", slug: "wagging-the-tail", name: "Wagging the Tail", type: "Brand Identity", year: "2024" },
  { folder: "智写 AI ", slug: "smartwrite-ai", name: "SmartWrite AI", type: "Product Design", year: "2026" },
  { folder: "空山集", slug: "empty-hills", name: "Empty Hills", type: "Brand Identity", year: "2024" },
  { folder: "酒馆网页设计", slug: "tavern-website", name: "Tavern Website", type: "Web Design", year: "2026" },
  { folder: "[赫]你相遇", slug: "meets-you", name: "[He] Meets You", type: "Brand Campaign", year: "2026" },
];

const IMAGE_RE = /\.(jpe?g|png|gif|webp)$/i;

const natural = (a, b) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

const listImages = async (dir) => {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && IMAGE_RE.test(e.name) && !e.name.startsWith("."))
    .map((e) => e.name)
    .sort(natural);
};

const isCover = (name) => {
  const base = name.replace(IMAGE_RE, "");
  if (/封面|首页|主视觉/.test(base)) return true;
  return /(^|[^\d])0?1([^\d]|$)/.test(base);
};

// Some exports carry a huge dead margin: 微醺时刻's cover GIF is 1214x640 with
// the artwork floating in the middle of a black field, which reads as a black
// card with a stamp on it. Crop to the ink instead — measured by scanning for
// any pixel brighter than the black, at a low threshold, because the caption
// under the poster is dim enough that sharp's built-in trim drops it.
const INK = 18;

const inkBox = async (data, width, height) => {
  const probe = 400;
  const scale = Math.min(1, probe / width);
  const w = Math.max(1, Math.round(width * scale));
  const h = Math.max(1, Math.round(height * scale));
  const { data: px, info } = await sharp(data)
    .resize(w, h, { fit: "fill" })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  let left = w;
  let right = -1;
  let top = h;
  let bottom = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * info.width + x) * 4;
      const alpha = px[i + 3];
      const bright = Math.max(px[i], px[i + 1], px[i + 2]);
      if (alpha < 12 || bright < INK) continue;
      if (x < left) left = x;
      if (x > right) right = x;
      if (y < top) top = y;
      if (y > bottom) bottom = y;
    }
  }
  if (right < 0) return null;

  const pad = 0.02;
  const sx = (v) => Math.max(0, Math.min(width, Math.round(v / scale)));
  const sy = (v) => Math.max(0, Math.min(height, Math.round(v / scale)));
  const box = {
    left: sx(left - w * pad),
    top: sy(top - h * pad),
    width: 0,
    height: 0,
  };
  box.width = Math.min(width - box.left, sx(right + w * pad) - box.left + 1);
  box.height = Math.min(height - box.top, sy(bottom + h * pad) - box.top + 1);
  return box;
};

// Where the artwork actually lives inside its own frame. Used by the cover and
// by the reader's first image, so both show the ink and not the dead margin.
const inkCrop = async (src) => {
  const first = await sharp(src, { animated: false })
    .rotate()
    .toBuffer({ resolveWithObject: true });
  const box = await inkBox(first.data, first.info.width, first.info.height);
  const kept = box ? (box.width * box.height) / (first.info.width * first.info.height) : 1;
  return { first, box: kept < 0.9 ? box : null };
};

/* ---------------------------------------------------------------- covers */

// The card is a fixed 3:2 frame; artwork that is not gets a blurred enlargement
// of itself behind the contain fit, so a portrait poster sits in its own light
// instead of in a flat colour bar.
// The ring's atlas cell is 512x341, so 1024 wide is exactly 2x: anything more
// is bytes the card cannot show. This was 1600x1067, which cost ~700KB for the
// seven covers on their own.
const CARD_W = 1024;
const CARD_H = 683;

const cover = async (src, dest) => {
  const { first, box } = await inkCrop(src);
  const art = box ? await sharp(first.data).extract(box).toBuffer({ resolveWithObject: true }) : first;

  const back = await sharp(art.data)
    .resize(CARD_W, CARD_H, { fit: "cover", position: "centre" })
    .blur(44)
    .modulate({ brightness: 0.9, saturation: 0.9 })
    .toBuffer();

  const front = await sharp(art.data)
    .resize(CARD_W, CARD_H, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();

  await sharp(back)
    .composite([{ input: front }])
    .webp({ quality: 84, effort: 5 })
    .toFile(dest);
};

// WebP itself caps a side at 16383px, and a 1000px-wide case study easily runs
// past that: 智写 AI's detail page is 2395x32768 at source. Rather than shrink
// it until it fits (unreadable) or crop it (missing content), long pages are
// cut into slices that the reader stacks back up in order.
const SLICE = 9000;

const page = async (src, outDir, nextName, slug) => {
  const { data, info } = await sharp(src, { animated: false })
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .toBuffer({ resolveWithObject: true });

  const slices = [];
  for (let top = 0; top < info.height; top += SLICE) {
    const height = Math.min(SLICE, info.height - top);
    const name = nextName();
    await sharp(data)
      .extract({ left: 0, top, width: info.width, height })
      .webp({ quality: 82, effort: 4 })
      .toFile(path.join(outDir, `${name}.webp`));
    slices.push(`/projects/${slug}/${name}.webp`);
  }

  return slices;
};

// Same picture as the cover, but without the 3:2 letterbox: the reader shows
// one image per row, so padding bars would read as part of the artwork.
// A GIF cover keeps its motion here — the card can only hold a still frame, so
// the reader is the one place the animation survives.
const hero = async (src, dest) => {
  const { first, box } = await inkCrop(src);
  const { pages } = await sharp(src, { animated: false }).metadata();

  if ((pages ?? 1) > 1) {
    let job = sharp(src, { animated: true });
    if (box) job = job.extract(box);
    await job
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 80, effort: 4, loop: 0 })
      .toFile(dest);
    return;
  }

  const art = box ? await sharp(first.data).extract(box).toBuffer({ resolveWithObject: true }) : first;
  await sharp(art.data)
    .resize({ width: 1600, height: 2000, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 84, effort: 5 })
    .toFile(dest);
};

const quote = (s) => JSON.stringify(s);

const run = async () => {
  const records = [];

  for (const cfg of CONFIG) {
    const dir = path.join(SRC_ROOT, cfg.folder);
    const files = await listImages(dir);
    if (!files.length) {
      console.warn(`skip ${cfg.folder}: no images`);
      continue;
    }

    let coverName = files.find(isCover);
    if (!coverName) {
      coverName = files[0];
      console.warn(`${cfg.folder}: no 01/封面 file, using ${coverName}`);
    }

    const previews = files.filter((f) => f !== coverName);
    const outDir = path.join(OUT_ROOT, cfg.slug);
    await fs.mkdir(outDir, { recursive: true });
    // Slices are numbered per run; clear the old numbering so a page that now
    // splits into fewer pieces cannot leave orphans behind.
    for (const f of await fs.readdir(outDir)) {
      if (/^\d+\.webp$/.test(f)) await fs.rm(path.join(outDir, f));
    }

    process.stdout.write(`${cfg.name}: cover ${coverName}, ${previews.length} previews … `);
    await cover(path.join(dir, coverName), path.join(outDir, "cover.webp"));
    await hero(path.join(dir, coverName), path.join(outDir, "hero.webp"));

    const pages = [];
    let n = 0;
    const nextName = () => String(++n).padStart(2, "0");
    for (const preview of previews) {
      pages.push(...(await page(path.join(dir, preview), outDir, nextName, cfg.slug)));
    }

    records.push({
      ...cfg,
      cover: `/projects/${cfg.slug}/cover.webp`,
      hero: `/projects/${cfg.slug}/hero.webp`,
      pages,
      sourceCount: files.length,
    });
    console.log("done");
  }

  const body = records
    .map((p) => {
      const pages = p.pages.map((s) => `      ${quote(s)},`).join("\n");
      return `  {
    slug: ${quote(p.slug)},
    name: ${quote(p.name)},
    type: ${quote(p.type)},
    year: ${quote(p.year)},
    cover: ${quote(p.cover)},
    hero: ${quote(p.hero)},
    pages: [
${pages}
    ],
  },`;
    })
    .join("\n");

  const file = `// Generated by scripts/import-works.mjs — edit the config there and re-run.
//
// One entry per project. \`cover\` is the 01 image (the project's homepage),
// framed to the ring's 3:2 card; \`pages\` are the remaining previews in
// natural order. The first six ring slots follow this list.
export const PROJECTS = [
${body}
];

export const IMAGE_FILES = PROJECTS.map((p) => p.cover);
`;

  await fs.writeFile(PROJECTS_FILE, file);
  console.log(`\nwrote ${PROJECTS_FILE}`);
  console.table(records.map((r) => ({ name: r.name, pages: r.pages.length })));
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
