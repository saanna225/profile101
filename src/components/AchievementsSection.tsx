import { Award, BookOpen, Trophy } from "lucide-react";

const achievements = [
  {
    type: "publication",
    icon: BookOpen,
    title: "ML in Product Management",
    subtitle: "IEEE Conference 2023",
    color: "primary"
  },
  {
    type: "certificate",
    icon: Trophy,
    title: "Product Management Pro",
    subtitle: "Stanford Online",
    color: "secondary"
  },
  {
    type: "award",
    icon: Award,
    title: "Innovation Award",
    subtitle: "Nestlé APM Program",
    color: "accent"
  },
  {
    type: "publication",
    icon: BookOpen,
    title: "AI Ethics Framework",
    subtitle: "Tech Journal 2024",
    color: "primary"
  },
  {
    type: "certificate",
    icon: Trophy,
    title: "ML Specialization",
    subtitle: "Coursera",
    color: "secondary"
  },
  {
    type: "award",
    icon: Award,
    title: "Leadership Excellence",
    subtitle: "University of Stuttgart",
    color: "accent"
  }
];

const AchievementsSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          Milestones That Matter
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Publications · Certificates · Awards
        </p>
        
        {/* Horizontal Scroll Container */}
        <div className="overflow-x-auto pb-6 scrollbar-hide">
          <div className="flex gap-6 min-w-max px-4">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              const colorClass = 
                achievement.color === "primary" ? "border-primary text-primary" :
                achievement.color === "secondary" ? "border-secondary text-secondary" :
                "border-accent text-accent";
              
              return (
                <div
                  key={index}
                  className={`w-64 bg-card rounded-xl border-2 ${colorClass} p-6 flex-shrink-0 hover:shadow-glow-mixed transition-all duration-300 animate-fade-in`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-12 h-12 rounded-full bg-background border-2 ${colorClass} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {achievement.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="text-center mt-8 text-sm text-muted-foreground">
          ← Scroll to explore more →
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
