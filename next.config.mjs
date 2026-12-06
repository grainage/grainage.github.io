// Static export for GitHub Pages (see .github/workflows/pages.yml).
// PAGES_BASE_PATH is set by the deploy and is empty for grainage.github.io (root of the domain).
const basePath = process.env.PAGES_BASE_PATH || ""

/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "export",
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
    experimental: { inlineCss: true },
    env: { NEXT_PUBLIC_BASE_PATH: basePath },
}
export default nextConfig
