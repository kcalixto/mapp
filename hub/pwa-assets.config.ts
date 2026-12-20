import {
  defineConfig,
  minimal2023Preset,
} from "@vite-pwa/assets-generator/config";

// Gera os ícones do PWA a partir de public/icon.svg:
//   npx pwa-assets-generator
// Os PNGs gerados ficam em public/ e são commitados.
export default defineConfig({
  headLinkOptions: { preset: "2023" },
  preset: {
    ...minimal2023Preset,
    maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: "#0d1422" } },
    apple: { ...minimal2023Preset.apple, resizeOptions: { background: "#0d1422" } },
  },
  images: ["public/icon.svg"],
});
