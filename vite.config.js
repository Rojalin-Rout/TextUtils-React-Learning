// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [
//     react({
//       babel: {
//         plugins: [['babel-plugin-react-compiler']],
//       },
//     }),
//   ],
// })


import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Replace with your GitHub repo name when deploying
const repoName = "TextUtils-React-Learning";

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
  ],

  // 👉 Required for GitHub Pages deployment
  base: `/${repoName}/`,

  server: {
    port: 5173,
    open: true, // auto open browser
  },

  build: {
    outDir: "dist",
    sourcemap: true,
  },

  preview: {
    port: 4173,
    open: true,
  },
});
