/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typedRoutes: false,
  async rewrites() {
    // In dev, proxy /api/* to the Express server (server/server.js).
    // In prod, you can either keep this external API server or move the logic to Next route handlers.
    if (process.env.NODE_ENV === "development") {
      const apiPort = process.env.API_PORT || "1007";
      return [
        {
          source: "/api/:path*",
          destination: `http://localhost:${apiPort}/api/:path*`,
        },
      ];
    }
    return [];
  },
};

module.exports = nextConfig;

