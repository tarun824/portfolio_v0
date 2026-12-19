import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tarun R S — Software Engineer · 2 Yrs Exp | AI Agents & Full-Stack",
    short_name: "Tarun R S",
    description:
      "Tarun R S — Software Engineer with 2 years of experience at Prodoc AI. I build production AI agents, MCP tool servers, full-stack web and Flutter mobile apps.",
    start_url: "/",
    display: "standalone",
    background_color: "#1A1A1A",
    theme_color: "#1A1A1A",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
