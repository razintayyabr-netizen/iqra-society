/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/give', destination: '/donate', permanent: true },
      { source: '/donation', destination: '/donate', permanent: true },
      { source: '/donations', destination: '/donate', permanent: true },
      { source: '/zakat', destination: '/donate', permanent: true },
      { source: '/sadaqah', destination: '/donate', permanent: true },
      { source: '/paypal', destination: '/donate', permanent: true },
      { source: '/donate/quran', destination: '/donate?cause=quran', permanent: true },
      { source: '/donate/bangladesh', destination: '/donate?cause=bangladesh', permanent: true },
      { source: '/donate/myanmar', destination: '/donate?cause=myanmar', permanent: true },
    ];
  },
};

export default nextConfig;
