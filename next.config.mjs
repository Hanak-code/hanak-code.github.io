/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the whole site is prerendered anyway (one page plus its
  // metadata routes), so it can be served from any static host. This is what
  // lets GitHub Pages host it — there is no Node process there.
  output: "export",
  // `/project/` instead of `/project`, which is what Pages expects when it
  // resolves a directory to index.html.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
