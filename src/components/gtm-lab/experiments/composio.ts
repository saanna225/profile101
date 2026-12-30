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
  modules: [
    {
      id: "composio-brief",
      label: "The use case",
      headline: "From tabs to leads.",
      summary: "A lead enrichment agent built around the first few steps of a GTM team's research workflow.",
      illustration: "network",
      span: 12,
      palette: { bg: palette.sky, ink: palette.navy, accent: palette.amber, soft: palette.cream },
      blocks: [
        {
          kind: "text",
          heading: "The problem",
          body: "Before reaching out to a potential customer, a growth team needs to know what the company does, why it fits, who to talk to and whether there is a timely reason to reach out. That means a lot of research across different tools. I wanted to explore how much of that first pass an agent could handle.",
        },
        {
          kind: "bullets",
          heading: "The ideal customer profile (ICP)",
          items: [
            "US-based AI agent startups, from Seed to Series B, with 5 to 100 employees.",
            "A recent funding round or AI engineering hiring signal within the last six months.",
            "Relevant decision-makers, such as a founder, CTO or VP of Sales.",
          ],
        },
        {
          kind: "text",
          heading: "The brief I gave the agent",
          body: "Find 10 new companies per run, research why they fit, identify two relevant contacts per company and score each company out of 10. Keep the sources and reasoning, skip companies already in the sheet, and prepare a short Slack summary of the top three.",
        },
      ],
    },
    {
      id: "composio-workflow",
      label: "Developer lab",
      headline: "From a prompt to a workflow.",
      summary: "How research, enrichment and a handoff to the GTM team could happen in one agent session.",
      illustration: "code-card",
      span: 7,
      palette: { bg: palette.navy, ink: palette.cream, accent: "#2C4A72", soft: "#223D63" },
      blocks: [
        {
          kind: "text",
          heading: "What I explored",
          body: "In the Composio Playground, I defined the agent's task and configured toolkits for Exa, Hunter, Google Sheets, Slack and Gmail. The interesting part was designing the instructions and deciding which tools should be available to the agent.",
        },
        {
          kind: "loop",
          heading: "Proposed daily workflow",
          steps: ["Discover companies", "Research and enrich", "Check duplicates", "Score and explain", "Write to Sheets", "Summarize in Slack"],
        },
        {
          kind: "bullets",
          heading: "What a useful lead record needs",
          items: [
            "Company, business description, size and funding or hiring signal.",
            "Contact name, role and work email, where available.",
            "A fit score, one-line reasoning, source links and a status for human review.",
          ],
        },
        {
          kind: "callout",
          tone: "info",
          text: "This video explores the workflow in the Playground. The daily run is part of the proposed agent brief, not a claim that a production schedule is running or that leads were delivered.",
        },
        {
          kind: "sources",
          links: [{ label: "Explore Composio", href: "https://composio.dev/" }],
        },
      ],
    },
    {
      id: "composio-marketing",
      label: "Developer marketing",
      headline: "Show the use case, not just the feature.",
      summary: "A product walkthrough with a GTM problem as the hook, and a technical experiment as the proof of concept.",
      illustration: "funnel",
      span: 5,
      palette: { bg: palette.sage, ink: palette.navy, accent: palette.sky, soft: palette.cream },
      blocks: [
        {
          kind: "text",
          heading: "The content experiment",
          body: "Instead of starting with a list of integrations, I opened the video with a playful hook and then moved into the actual Playground. The idea is to give a developer or growth operator a reason to watch, followed by a concrete workflow they could explore themselves.",
        },
        {
          kind: "bullets",
          heading: "What I would test next",
          status: "proposed",
          items: [
            "Compare a use-case-led hook with a feature-led hook on LinkedIn and X.",
            "Measure video completion and click-through to the documentation or Playground.",
            "For the agent itself, compare manual research time, duplicate rate and human-reviewed lead quality against the workflow.",
          ],
        },
        {
          kind: "text",
          heading: "What counts as success?",
          body: "Not just views. Does the video help a builder understand what to do next? And does the workflow produce useful, verifiable research? I have not measured campaign or production results yet.",
        },
      ],
    },
  ],
};
