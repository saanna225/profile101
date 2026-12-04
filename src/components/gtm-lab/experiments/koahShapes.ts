import type { Experiment } from "../types";

const palette = {
  navy: "#172D4B",
  sky: "#C5D9F5",
  cream: "#F3F0E7",
  sage: "#DCE7D5",
  amber: "#EBC68B",
  lavender: "#E4DCEE",
};

const SDK_SKETCH = `// Conceptual sketch only. This is not the real Koah SDK.
const intent = readShoppingIntent(conversation);

if (intent.level !== "ready") {
  // Not enough intent yet, so no request is sent.
  return { slot: "empty", reason: intent.level };
}

const request = {
  context: lastTurns(conversation, 3),
  placement: "after_assistant_reply",
  constraints: { goal: "gift", budgetUsd: 200 },
};

const ad = await adProvider.requestAd(request); // simulated`;

const NO_FILL_SKETCH = `// Conceptual sketch only. Handling "no fill" gracefully.
const ad = await adProvider.requestAd(request);

if (!ad) {
  // Nothing relevant came back. Show nothing.
  // The conversation should never feel like it has a gap.
  return renderReply(reply);
}

return renderReply(reply, { sponsored: ad });`;

export const koahShapes: Experiment = {
  id: "koah-shapes",
  number: "001",
  companies: ["Koah", "Shapes"],
  title: "Koah × Shapes: The GTM Viewpoint",
  headline: "Right conversation. Wrong ad.",
  support:
    "What happens when multiplayer AI meets contextual advertising? An independent exploration of product experience, developer growth and partnership opportunities.",
  date: "December 2026",
  status: "Research in progress",
  tags: ["Developer marketing", "Community", "Partnerships"],
  disclaimer:
    "An independent exploration. I am not affiliated with Koah or Shapes, and there is no commercial relationship.",
  palette,
  modules: [
    {
      id: "product-intelligence",
      label: "Product Intelligence",
      headline: "The conversation vs. the ad.",
      summary: "How a sponsored recommendation feels inside a chat, and what a better placement could look like.",
      illustration: "chat-compare",
      span: 12,
      palette: { bg: palette.sky, ink: palette.navy, accent: palette.amber, soft: palette.cream },
      blocks: [
        {
          kind: "text",
          heading: "What I did",
          body: "I explored Shapes as a real user with a real shopping goal: a graduation gift for a friend who loves football, with a $200 budget. I looked at the relevance, timing and placement of every sponsored element I came across.",
        },
        { kind: "demo", demo: "shapes-contextual", props: { observedSrc: "/lab/shapes-gift-conversation.gif" } },
        {
          kind: "media",
          items: [
            {
              type: "gif",
              src: "/lab/shapes-gift-conversation.gif",
              alt: "Recording of my Shapes conversation about a football gift with a $200 budget",
              caption: "Observed: my real Shapes conversation",
              placeholder: "Add your annotated screenshot of the Shapes conversation here.",
              aspect: "4 / 3",
            },
            {
              type: "screenshot",
              src: "/lab/shapes-sponsored-card.png",
              alt: "Screenshot of a Shapes chat about a coastal hike, followed by a sponsored card about gifts and Orlando",
              caption: "Observed: the sponsored placement. It sits after the reply, and the topic does not match.",
              placeholder: "Add your annotated screenshot of the sponsored placement here.",
              aspect: "4 / 3",
            },
          ],
        },
        {
          kind: "bullets",
          heading: "What I looked for",
          status: "observation",
          items: [
            "Relevance: does the sponsored item match what the conversation is actually about?",
            "Timing: does it appear after the user has shown real intent, or before?",
            "Placement: does it sit where the user is already looking, and is it clearly labelled?",
            "Annotated notes will be added here, next to the screenshots, once they are ready.",
          ],
        },
        {
          kind: "bullets",
          heading: "Proposed improvements",
          status: "proposed",
          items: [
            "Treat relevance as a gate. When the match is weak, show nothing.",
            "Wait for clear shopping intent, such as a goal plus a budget.",
            "Match the card to the stated goal and budget, not only the topic.",
            "Always label it as sponsored and keep it visually separate from the reply.",
            "Let people dismiss a sponsored card and say why.",
          ],
        },
        { kind: "bullets", heading: "Validated results", status: "validated", items: [] },
        {
          kind: "sources",
          links: [{ label: "Koah Labs", href: "https://www.koahlabs.com/" }],
        },
      ],
    },
    {
      id: "developer-lab",
      label: "Developer Lab",
      headline: "Under the hood.",
      summary: "How conversation context could inform an ad request, and what should happen when nothing fits.",
      illustration: "code-card",
      span: 7,
      palette: { bg: palette.navy, ink: palette.cream, accent: palette.amber, soft: "#223D63" },
      blocks: [
        {
          kind: "callout",
          tone: "warn",
          text: "Everything in this module is a simulation. The real Koah SDK is not connected to this site.",
        },
        {
          kind: "text",
          heading: "The idea",
          body: "A conversation already holds the signals an ad request would need: what the person wants, how far along they are, and any constraints. The question is when to use them, and when to stay quiet.",
        },
        {
          kind: "code",
          title: "From conversation to ad request",
          language: "ts",
          caption: "Conceptual workflow. Names and fields are illustrative.",
          code: SDK_SKETCH,
        },
        { kind: "demo", demo: "dev-simulator" },
        {
          kind: "code",
          title: "No fill, handled well",
          language: "ts",
          caption: "The best experience for a missing ad is no visible change at all.",
          code: NO_FILL_SKETCH,
        },
        {
          kind: "media",
          items: [
            {
              type: "gif",
              src: "/lab/koah-sdk-setup.gif",
              alt: "Step by step walkthrough of loading the SDK, with a synthetic chat preview",
              caption: "Independent walkthrough. A simulation with no live SDK call.",
              placeholder: "Add a short GIF of an integration walkthrough or the simulator here.",
              aspect: "16 / 9",
            },
          ],
        },
        {
          kind: "bullets",
          heading: "What I will document",
          status: "proposed",
          items: [
            "Ad eligibility: which conversations should qualify and which should not.",
            "Placement: where a sponsored card belongs relative to the reply.",
            "No-fill behaviour: what the user and the developer see when nothing matches.",
            "Documentation and integration feedback from a first-time developer's point of view.",
          ],
        },
        { kind: "bullets", heading: "Validated results", status: "validated", items: [] },
        {
          kind: "sources",
          links: [
            { label: "Koah documentation", href: "https://docs.koahlabs.com/" },
            { label: "Koah Labs", href: "https://www.koahlabs.com/" },
          ],
        },
      ],
    },
    {
      id: "community",
      label: "Community",
      headline: "Build with builders.",
      summary: "A developer community plan where feedback flows back into docs and product.",
      illustration: "network",
      span: 5,
      palette: { bg: palette.sage, ink: palette.navy, accent: palette.amber, soft: palette.cream },
      blocks: [
        {
          kind: "text",
          heading: "The hypothesis",
          body: "Publishers adopt a monetization tool faster when they can learn from other builders and see their feedback turn into real changes.",
        },
        {
          kind: "bullets",
          heading: "Proposed activation strategy",
          status: "proposed",
          items: [
            "Developer community activation: start where AI builders already gather.",
            "AI publisher monetization workshops: small, hands-on sessions that end with a working integration.",
            "Creator-led technical content and educational resources, written by people who have shipped.",
            "Community-sourced integration feedback, collected in the open.",
          ],
        },
        {
          kind: "loop",
          heading: "The feedback loop",
          steps: ["Developers", "Community", "Documentation", "Engineering", "Developers"],
        },
        {
          kind: "bullets",
          heading: "Proposed engagement metrics",
          status: "proposed",
          items: [
            "Developers who start an integration after a workshop.",
            "Questions answered, and how long it takes.",
            "Feedback items that become documentation or product fixes.",
            "Workshop attendees who go on to ship.",
          ],
        },
        { kind: "bullets", heading: "Validated results", status: "validated", items: [] },
      ],
    },
    {
      id: "partnerships",
      label: "Partnerships",
      headline: "Make the connection.",
      summary: "Why Shapes could be a publisher worth talking to, and how a first pilot could work.",
      illustration: "brand-signal",
      span: 5,
      palette: { bg: palette.lavender, ink: palette.navy, accent: palette.amber, soft: palette.cream },
      blocks: [
        {
          kind: "callout",
          tone: "warn",
          text: "This is an independent partnership hypothesis. It is not an existing commercial relationship.",
        },
        {
          kind: "bullets",
          heading: "Why Shapes could be a publisher prospect",
          status: "proposed",
          items: [
            "Conversations happen in a social, multiplayer setting where shared interests come up naturally.",
            "People state goals and constraints in plain language, which is the kind of context contextual ads need.",
            "A product with an active community has an audience worth reaching, if the ads respect it.",
          ],
        },
        {
          kind: "media",
          items: [
            {
              type: "screenshot",
              src: "/lab/shapes-sponsored-card.png",
              alt: "Screenshot of a sponsored card inside a Shapes conversation",
              caption: "Observed: a sponsored card already appears inside Shapes conversations. I do not know who serves it.",
              placeholder: "Add screenshots of the advertising placements you observed here.",
              aspect: "16 / 10",
            },
          ],
        },
        {
          kind: "bullets",
          heading: "Publisher qualification criteria",
          status: "proposed",
          items: [
            "An engaged audience that talks about goals and plans.",
            "Conversations where recommendations are welcome.",
            "A team open to testing placements carefully.",
            "A clear way to label and control sponsored content.",
          ],
        },
        {
          kind: "bullets",
          heading: "A possible pilot and outreach",
          status: "proposed",
          items: [
            "Start with one placement type, in one kind of conversation.",
            "Open with a personalized product teardown, not a generic pitch.",
            "Agree up front on what a good result looks like.",
          ],
        },
        {
          kind: "columns",
          heading: "Who benefits",
          columns: [
            { title: "Publishers", items: ["New revenue", "Control over placement"] },
            { title: "Advertisers", items: ["Relevant moments", "Clear intent"] },
            { title: "Users", items: ["Useful suggestions", "Clear labels", "Quiet when nothing fits"] },
          ],
        },
        { kind: "bullets", heading: "Validated results", status: "validated", items: [] },
      ],
    },
    {
      id: "growth",
      label: "Growth",
      headline: "From clicks to pipeline.",
      summary: "How technical content could turn into qualified publisher conversations.",
      illustration: "funnel",
      span: 7,
      palette: { bg: palette.amber, ink: palette.navy, accent: palette.cream, soft: palette.cream },
      blocks: [
        {
          kind: "callout",
          tone: "info",
          text: "No results are reported here. Every number below is something I plan to track, not something I have measured.",
        },
        {
          kind: "loop",
          heading: "The funnel",
          steps: ["Technical content", "Developer engagement", "Qualified publishers", "Partnership conversations"],
        },
        {
          kind: "bullets",
          heading: "Proposed motions",
          status: "proposed",
          items: [
            "Publisher discovery and qualification.",
            "Personalized product teardowns.",
            "Technical content distribution.",
            "Community-led lead generation.",
            "Discovery calls and integration opportunities.",
          ],
        },
        {
          kind: "bullets",
          heading: "Proposed metrics and experiment tracking",
          status: "proposed",
          items: [
            "Publishers identified and qualified.",
            "Teardowns sent, and replies received.",
            "Content views that lead to a docs visit or a signup.",
            "Discovery calls booked.",
            "One experiment log per test: hypothesis, setup, result.",
          ],
        },
        { kind: "bullets", heading: "Validated results", status: "validated", items: [] },
      ],
    },
    {
      id: "wait-time",
      label: "Wait Time",
      headline: "Monetize the wait, not the frustration.",
      summary: "What if a sponsored card could appear while an agent is still working, instead of after the answer?",
      illustration: "wait-slot",
      span: 12,
      palette: { bg: palette.cream, ink: palette.navy, accent: palette.sage, soft: "#E9E5D8" },
      blocks: [
        {
          kind: "callout",
          tone: "info",
          text: "Observed items come from my own Shapes session. Proposed items are a hypothesis I have not tested.",
        },
        {
          kind: "text",
          heading: "What I noticed",
          body: "While I used Shapes, the agent worked for over a minute on several tasks at once. A status chip showed 4 tasks in progress and a running timer. Separately, a sponsored card for a travel destination appeared after a reply about a coastal hike. I could not tell which ad provider served it.",
        },
        {
          kind: "media",
          items: [
            {
              type: "screenshot",
              src: "/lab/shapes-sponsored-card.png",
              alt: "Screenshot of a Shapes chat about a coastal hike, followed by a sponsored card about gifts and Orlando",
              caption: "Observed: a sponsored card after a reply about a hike. The topic did not match.",
              placeholder: "",
              aspect: "16 / 7",
            },
            {
              type: "video",
              src: "/lab/agent-waiting.mp4",
              poster: "/lab/agent-waiting-poster.jpg",
              alt: "Recording of a Shapes chat while the agent works, with a status chip showing 4 tasks in progress and a running timer",
              caption: "Observed: the agent working on 4 tasks, with a running timer.",
              placeholder: "",
              aspect: "960 / 486",
            },
          ],
        },
        {
          kind: "text",
          heading: "The question",
          body: "Can we monetize latency without monetizing frustration? Instead of interrupting a finished conversation, test a non-blocking, contextual sponsored card while the agent does its research.",
        },
        { kind: "demo", demo: "wait-simulator" },
        {
          kind: "bullets",
          heading: "What I would test as a developer",
          status: "proposed",
          items: [
            "Asynchronous ad requests during longer agent tasks.",
            "Context matching based on the latest user intent.",
            "Suppressing ads when responses are quick or no relevant inventory is available.",
            "Click-through rate, measured alongside abandonment, user satisfaction and response latency.",
          ],
        },
        {
          kind: "text",
          heading: "Why it could be a new placement",
          body: "This is not a better ad recommendation. It is a different moment. The user is already waiting, and nothing finished is being interrupted.",
        },
        {
          kind: "callout",
          tone: "warn",
          text: "This placement is a hypothesis. SDK support, publisher policies and user acceptance would need to be validated before recommending any production rollout.",
        },
        { kind: "bullets", heading: "Validated results", status: "validated", items: [] },
      ],
    },
  ],
};
