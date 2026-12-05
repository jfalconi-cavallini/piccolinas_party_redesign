import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        // Redesign imagery generated in Higgsfield. Run `npm run localize-images`
        // to copy these into /public and drop this dependency.
        protocol: "https",
        hostname: "d8j0ntlcm91z4.cloudfront.net",
        pathname: "/user_3HkHSptqVH9zGate3ynWC6OorCM/**",
      },
    ],
  },
};

export default nextConfig;
