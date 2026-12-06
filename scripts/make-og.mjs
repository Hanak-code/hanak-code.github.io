// Draws public/og.png — the card that shows up when the link is shared.
// Run from the project root: node scripts/make-og.mjs
import sharp from "sharp";
import { SITE } from "../app/site.js";

const W = 1200;
const H = 630;

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#fafafa" />
  <rect x="64" y="64" width="1072" height="502" fill="none" stroke="#0a0a0a" stroke-opacity="0.12" />
  <text x="104" y="150" font-family="Helvetica, Arial, sans-serif" font-size="20" letter-spacing="3.2" fill="#0a0a0a" fill-opacity="0.45">SELECTED WORK</text>
  <text x="104" y="300" font-family="Helvetica, Arial, sans-serif" font-size="104" font-weight="500" letter-spacing="-3" fill="#0a0a0a">${esc(SITE.name)}</text>
  <text x="104" y="372" font-family="Helvetica, Arial, sans-serif" font-size="34" fill="#0a0a0a" fill-opacity="0.7">${esc(SITE.role)}</text>
  <line x1="104" y1="440" x2="1096" y2="440" stroke="#0a0a0a" stroke-opacity="0.12" />
  <text x="104" y="492" font-family="Helvetica, Arial, sans-serif" font-size="22" fill="#0a0a0a" fill-opacity="0.5">Seven projects · brand identity, packaging, product, web</text>
  <circle cx="1064" cy="486" r="14" fill="#0a0a0a" />
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile("public/og.png");
console.log("wrote public/og.png");
