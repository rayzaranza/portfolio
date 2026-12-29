import mdx from "@astrojs/mdx";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  devToolbar: {
    enabled: false,
  },
  image: {
    layout: "full-width",
    responsiveStyles: true,
  },
  integrations: [mdx()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Geologica",
      cssVariable: "--font-family",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/Geologica-Bold.woff2"],
            weight: 700,
            style: "normal",
            display: "swap",
          },
          {
            src: ["./src/assets/fonts/Geologica-Medium.woff2"],
            weight: 500,
            style: "normal",
            display: "swap",
          },
          {
            src: ["./src/assets/fonts/Geologica-Regular.woff2"],
            weight: 400,
            style: "normal",
            display: "swap",
          },
        ],
      },
    },
  ],
});
