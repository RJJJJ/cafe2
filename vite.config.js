import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  server: {
    host: "127.0.0.1", // 強制用 IPv4
    port: 5174,        // 換個 port
    strictPort: true,  // 如果被占用就直接報錯（方便判斷）
  },
});