import type { Experiment } from "../types";

const palette = {
  navy: "#172D4B",
  sky: "#C5D9F5",
  cream: "#F3F0E7",
  sage: "#DCE7D5",
  amber: "#DCE7D5",
  lavender: "#E4DCEE",
};

const videoId = "18C4TGXNA75r76diO0wHx1UI6l5dyz_RW";

export const composio: Experiment = {
  id: "composio",
  number: "002",
  companies: ["Composio"],
  title: "Composio: A GTM agent in action",
  headline: "What if my GTM research started before I did?",
  support: "I wanted to see what a lead enrichment agent could look like for a growth team. So I put together a developer marketing video using Composio's Playground, with a real GTM use case at the center.",
  date: "December 2026",
  status: "Video experiment",
  tags: ["Developer marketing", "Agent workflows", "GTM automation"],
  disclaimer: "An independent portfolio experiment, not an official Composio campaign.",
  palette,
  featuredVideo: {
    title: "Composio: GTM lead enrichment demo",
    embedUrl: `https://drive.google.com/file/d/${videoId}/preview`,
    watchUrl: `https://drive.google.com/file/d/${videoId}/view`,
    duration: "3:35",
  },
  modules: [],
};
