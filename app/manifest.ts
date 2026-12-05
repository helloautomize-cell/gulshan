import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ritual Dentistry, Pitampura",
    short_name: "Ritual Dentistry",
    description: "Family and restorative dental clinic in Pitampura, Delhi, led by Dr. Smita Saraf.",
    start_url: "/",
    display: "browser",
    background_color: "#FBF6F1",
    theme_color: "#FBF6F1",
    icons: [
      { src: "/icon.png", sizes: "1024x1024", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
