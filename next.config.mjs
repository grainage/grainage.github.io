/** @type {import('next').NextConfig} */
const nextConfig = {
  // Images are pre-sized WebP files in /public/media, served as plain static files.
  async headers() {
    return [{ source: "/media/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }]
  },
}
export default nextConfig
