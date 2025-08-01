import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import pxtoviewport from "postcss-px-to-viewport";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools()],
  css: {
    postcss: {
      plugins: [
        pxtoviewport({
          viewportWidth: 750, // 设计稿宽度
          viewportHeight: 1334, // 设计稿高度（可选）
          unitPrecision: 5, // 单位转换后保留的精度
          viewportUnit: "vw", // 转换后的单位
          selectorBlackList: [], // 不转换的选择器
          minPixelValue: 1, // 最小转换像素值
          mediaQuery: false, // 是否在媒体查询中转换
          replace: true, // 是否直接替换属性值
          exclude: [/node_modules/], // 排除的文件
        }),
      ],
    },
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
