/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    // En Hostinger /_next/image responde 503. Los archivos de public/ sí cargan.
    unoptimized: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/embed/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *",
          },
        ],
      },
      {
        source: "/vitadentis.vcf",
        headers: [
          {
            key: "Content-Type",
            value: "text/vcard; charset=utf-8",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="VitaDentis.vcf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
