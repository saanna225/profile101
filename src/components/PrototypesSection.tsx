import { ExternalLink, FileText } from "lucide-react";

const prototypes = [
  {
    name: "AnythingElse",
    url: "https://anythingelse.lovable.app/",
    description: "Never forget essentials when leaving home - wallet, gym bag, and more",
  },
  {
    name: "EasySplit",
    url: "https://easysplit.lovable.app/auth",
    description: "Split bills effortlessly with friends by uploading bill pictures",
  },
];

const productBreakdowns = [
  {
    name: "Ditto",
    url: "https://docs.google.com/document/d/1X1C_8oprXC1nGhnMyh2igjKYIJyazW2o/edit?usp=sharing&ouid=116182164587503574981&rtpof=true&sd=true",
  },
];

const PrototypesSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <div className="max-w-4xl w-full">
        {/* Current Work Section */}
        <div className="mb-8 text-center">
          <h3 className="text-2xl md:text-3xl font-semibold text-primary mb-3">Current Work</h3>
          <p className="text-lg text-muted-foreground italic max-w-2xl mx-auto">
            Exploring finance-investment lessons, a weekly newsletter for people starting out new, including me!!{" "}
            <a
              href="https://drive.google.com/drive/folders/1g1XtZJBJ8vFDo1_cKy0JbCbe136Xd-sC?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-secondary transition-colors underline not-italic font-medium"
            >
              Check it out here
            </a>
          </p>
        </div>

        {/* Product Breakdown - Startups - Horizontal Scroll */}
        <div className="mb-16">
          <h4 className="text-xl font-medium text-center text-foreground mb-4">Product Breakdown - Startups</h4>
          <div className="overflow-hidden relative">
            <div className="flex animate-marquee-single">
              {productBreakdowns.map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors group"
                >
                  <FileText className="w-4 h-4 text-primary" />
                  <span className="text-foreground group-hover:text-primary transition-colors whitespace-nowrap">
                    {item.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">Live Prototypes</h2>
        <p className="text-center text-muted-foreground mb-12">Explore interactive demos and prototypes</p>

        <div className="grid md:grid-cols-2 gap-6">
          {prototypes.map((prototype, index) => (
            <a key={index} href={prototype.url} target="_blank" rel="noopener noreferrer" className="group">
              <div className="h-full transition-all duration-300 hover:shadow-glow-mixed hover:scale-105 border rounded-lg border-border hover:border-primary/50 bg-card p-8 flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <ExternalLink className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {prototype.name}
                </h3>
                <p className="text-sm text-muted-foreground">{prototype.description}</p>
                <span className="text-xs text-primary flex items-center gap-2">
                  View Demo <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrototypesSection;
