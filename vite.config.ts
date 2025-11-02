import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
    base: "./",
    build: {
        outDir: "./docs", // 构建时输出目录
        assetsDir: './', // 放置生成的静态资源的目录
        rollupOptions: { // 构建后是否进行代码分割
            output: {
                entryFileNames: "[name]-[hash].js",
                chunkFileNames: "[name]-[hash].js",
                assetFileNames: "[name]-[hash].[ext]"
            }
        }
    },
    server: {
        host: "0.0.0.0",
        port: 20000
    },
    resolve: {
        alias: {
            "@": "/src"
        },
    },
    define: {},
    plugins: [vue()]
})
