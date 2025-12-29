import { ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const prototypes = [
  {
    name: "AnythingElse",
    url: "https://anythingelse.lovable.app/",
    description: "Never forget essentials when leaving home - wallet, gym bag, and more"
  },
  {
    name: "EasySplit",
    url: "https://easysplit.lovable.app/auth",
    description: "Split bills effortlessly with friends by uploading bill pictures"
  },
  {
    name: "Imbue Growth Sphere",
    url: "https://imbue-growth-sphere.lovable.app/",
    description: "Interactive growth and development platform"
  },
  {
    name: "Campus Closet Chronicles",
    url: "https://campus-closet-chronicles.lovable.app/",
    description: "Campus fashion and lifestyle showcase"
  }
];

const PrototypesSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl w-full">
        {/* Current Work Section */}
        <div className="mb-16 text-center">
          <h3 className="text-2xl md:text-3xl font-semibold text-primary mb-3">Current Work</h3>
          <p className="text-lg text-muted-foreground italic max-w-2xl mx-auto">
            Exploring finance-investment lessons, a weekly newsletter for people starting out new including me!!{" "}
            <a
              href="https://medium.com/@sahanadiwakar12"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-secondary transition-colors underline not-italic font-medium"
            >
              Check it out here
            </a>
          </p>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
          Live Prototypes
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Explore interactive demos and prototypes
        </p>
        
        <div className="grid md:grid-cols-2 gap-6">
          {prototypes.map((prototype, index) => (
            <a
              key={index}
              href={prototype.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Card className="h-full transition-all duration-300 hover:shadow-glow-mixed hover:scale-105 hover:border-primary/50">
                <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <ExternalLink className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {prototype.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {prototype.description}
                  </p>
                  <span className="text-xs text-primary flex items-center gap-2">
                    View Demo <ExternalLink className="w-3 h-3" />
                  </span>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrototypesSection;
