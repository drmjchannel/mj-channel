/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    useWasmBinary: true
  },
  // 只保留 www.mjchannel.net 一個正式網址，避免搜尋引擎看到重複的網站。
  async redirects() {
    return ["mjchannel.net", "mj-channel.vercel.app"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: "https://www.mjchannel.net/:path*",
      permanent: true
    }));
  }
};

export default nextConfig;
