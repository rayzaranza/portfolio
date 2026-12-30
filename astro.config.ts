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
      name: "Karrik",
      cssVariable: "--font-family-heading",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/Karrik/Karrik-Regular.woff2"],
            weight: 400,
            style: "normal",
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Karrik",
      cssVariable: "--font-family-body",
      options: {
        variants: [
          {
            src: [
              "./src/assets/fonts/Schibsted-Grotesk/schibsted-grotesk-latin-400-normal.woff2",
            ],
            weight: 400,
            style: "normal",
          },
          {
            src: [
              "./src/assets/fonts/Schibsted-Grotesk/schibsted-grotesk-latin-400-italic.woff2",
            ],
            weight: 400,
            style: "italic",
          },
        ],
      },
    },
  ],
});
