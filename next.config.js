/** @type {import('next').NextConfig} */
const nextConfig = {
  // Retired pages. Permanent, so search engines move their signals to the homepage.
  async redirects() {
    return [
      { source: "/for-brokers", destination: "/", permanent: true },
      { source: "/for-carriers", destination: "/", permanent: true },
      { source: "/solution", destination: "/#how", permanent: true },
      { source: "/vision", destination: "/", permanent: true },
      // v2: the US Role Desk page is retired (decision L4, technical-specs/59-landing-page-v2).
      { source: "/desk", destination: "/", permanent: true },
    ];
  },
  // No remote image hosts: the site serves its own images only, so the old Sanity, blog and Gravatar allow-list is gone.
};

module.exports = nextConfig;
