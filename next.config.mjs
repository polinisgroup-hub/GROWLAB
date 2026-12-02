/** @type {import('next').NextConfig} */
const nextConfig = {
  // Exporta HTML estático en /out: se puede subir a Netlify, Vercel, Hostinger, etc.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
