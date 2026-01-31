import { useRef } from "react";
import { Badge } from "@/components/ui/badge";

interface ProjectEntry {
  headline: string;
  detail: string;
  skills: string[];
  delay: number;
}

interface CapabilityCard {
  title: string;
  description: string;
  delay: number;
}

const projectEntries: ProjectEntry[] = [
  {
    headline: "Built LLM agent workflows that automate product and marketing tasks",
    detail: "Created Claude-powered automation with n8n MCP using JSON schemas for structured AI outputs",
    skills: ["LLM orchestration", "prompt engineering", "agent architecture", "workflow automation"],
    delay: 0,
  },
  {
    headline: "Deployed RAG chatbot serving 50+ researchers with 90% precision, reducing manual searches by 70%",
    detail: "Containerized OpenAI + FAISS solution with FastAPI for scalability",
    skills: ["RAG architecture", "vector search", "API development", "AI evaluation frameworks"],
    delay: 150,
  },
  {
    headline: "Led GenAI sentiment analysis system driving 60% customer retention through A/B experiments",
    detail: "Managed 5-member team, collaborated with UI/UX, presented demos to stakeholders at Nestlé",
    skills: ["A/B testing", "cross-functional leadership", "GenAI implementation", "stakeholder presentations"],
    delay: 300,
  },
  {
    headline: "Launched 0→1 yoga platform increasing traffic 40% through data-driven funnel optimization",
    detail: "Analyzed HubSpot funnels, reduced drop-offs 20%, ran Lean experiments with 4-person team",
    skills: ["MVP development", "funnel analysis", "growth experimentation", "user research"],
    delay: 450,
  },
];

const capabilityCards: CapabilityCard[] = [
  {
    title: "AI Agent Implementation",
    description: "Design and deploy AI agents that automate repetitive product and marketing workflows, reducing operational overhead while maintaining quality",
    delay: 0,
  },
  {
    title: "Conference Presentations & Client Insights",
    description: "Present technical insights and product outcomes to clients and at industry conferences, translating complex AI capabilities into business value",
    delay: 100,
  },
  {
    title: "Customer Acquisition",
    description: "Bring new customers through data-driven growth strategies, funnel optimization, and product-led growth tactics proven to increase adoption",
    delay: 200,
  },
  {
    title: "Rapid AI/ML Product Execution",
    description: "Build and ship AI features from 0→1 using systematic experimentation, ensuring both technical feasibility and measurable business impact",
    delay: 300,
  },
];

const AboutSection = () => {
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleMouseEnter = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch((err) => console.log("Audio play failed:", err));
    }
  };

  const handleMouseLeave = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <section className="flex items-start justify-center px-6 py-24">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Left - Content */}
        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-fade-in">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed animate-fade-in">
            Building and scaling AI-powered products — from LLM agents to RAG systems — with a foundation in ECE, Machine Learning, and data-driven experimentation. Turning complex technical capabilities into real user impact.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed animate-fade-in">
            To check on my projects, look at my{" "}
            <a
              href="https://github.com/saanna225"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-secondary transition-colors underline"
            >
              GitHub
            </a>
          </p>

          {/* Block 1: What I Did | Skills I Built */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold tracking-widest text-muted-foreground uppercase animate-fade-in">
              What I Did <span className="text-primary">|</span> Skills I Built
            </h3>

            <div className="space-y-4">
              {projectEntries.map((entry, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 transition-colors duration-300 animate-fade-in"
                  style={{ animationDelay: `${entry.delay}ms` }}
                >
                  <h4 className="font-semibold text-foreground text-sm leading-snug">
                    {entry.headline}
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {entry.detail}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {entry.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="outline"
                        className={`text-xs ${
                          skillIndex % 2 === 0
                            ? "border-primary/40 text-primary"
                            : "border-secondary/40 text-secondary"
                        }`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Block 2: What I Can Do For Your Company */}
          <div className="space-y-4 mt-8">
            <h3 className="text-lg font-extrabold tracking-wide text-foreground uppercase animate-fade-in">
              What I Can Do For Your Company
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {capabilityCards.map((card, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-4 hover:shadow-glow-mixed hover:border-primary/50 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${card.delay}ms` }}
                >
                  <h4 className="font-semibold text-foreground text-sm mb-2">
                    {card.title}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right - Portrait */}
        <div className="flex justify-center items-start animate-fade-in-right md:sticky md:top-28">
          <div className="relative flex flex-col items-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-2xl blur-2xl opacity-30 animate-float" />
            <div className="flex flex-col items-center space-y-3">
              <h3 className="text-2xl md:text-3xl italic text-foreground font-light">Sahana Diwakar</h3>
              <div
                className="relative w-64 h-96 md:w-80 md:h-[480px] rounded-2xl overflow-hidden border-2 border-border cursor-pointer transition-transform hover:scale-105"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <img src="/images/profile.jpg" alt="Portrait" className="w-full h-full object-cover" />
                <audio ref={audioRef} src="/audio/intro.m4a" preload="auto" />
              </div>
              <p className="text-sm text-muted-foreground italic">Hover over the image to hear me talk</p>
              <div className="mt-6 p-4 bg-card/50 border border-border rounded-lg max-w-80">
                <p className="text-sm text-muted-foreground text-center">
                  <span className="font-semibold text-primary">Fun fact:</span> I love photoshopping! I take my neighborhood kids on hikes to help them click and edit pictures on weekends!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
