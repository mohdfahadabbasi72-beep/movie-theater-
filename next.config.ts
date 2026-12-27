import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // The whole site lives in /public as plain HTML, CSS and JavaScript.
      // These rewrites give the static pages clean URLs.
      { source: "/", destination: "/index.html" },
      { source: "/watch", destination: "/watch.html" },
      { source: "/films", destination: "/movies.html" },
      { source: "/film", destination: "/film.html" },
      { source: "/watch-history", destination: "/history.html" },
    ];
  },
};

export default nextConfig;
