// GITHUB_PAGES=true builds a static export for GitHub Pages (see .github/workflows/pages.yml).
// Without it the build is the normal Vercel build.
const pages = process.env.GITHUB_PAGES === "true"
const basePath = pages ? process.env.PAGES_BASE_PATH || "" : ""

/** @type {import('next').NextConfig} */
const nextConfig = pages
    ? {
          output: "export",
          basePath,
          trailingSlash: true,
          images: { unoptimized: true },
          env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_HOST: "pages" },
      }
    : {
          env: { NEXT_PUBLIC_BASE_PATH: "", NEXT_PUBLIC_HOST: "vercel" },
          // Images are pre-sized WebP files in /public/media, served as plain static files.
          async headers() {
              return [{ source: "/media/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }]
          },
      }
export default nextConfig
