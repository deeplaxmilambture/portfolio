// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,
// };

// module.exports = nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: { unoptimized: true },
  // IMPORTANT: replace 'deeplaxmi-portfolio' with your actual repo name
  basePath: process.env.NODE_ENV === 'production' ? '/deeplaxmi-portfolio' : '',
  trailingSlash: true,
};

module.exports = nextConfig;