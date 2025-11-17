import { useEffect, useRef, useState } from "react";
import Navigation from "@/components/Navigation";
import AboutSection from "@/components/AboutSection";
import ProductSection from "@/components/ProductSection";
import PrototypesSection from "@/components/PrototypesSection";
import GallerySection from "@/components/GallerySection";
import AchievementsSection from "@/components/AchievementsSection";
import ProgressIndicator from "@/components/ProgressIndicator";
import { Button } from "@/components/ui/button";
import { Play, Pause } from "lucide-react";

const Index = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const [isAutoScrollPaused, setIsAutoScrollPaused] = useState(false);
  const sectionsRef = useRef<HTMLDivElement[]>([]);
  const autoScrollTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastInteractionRef = useRef<number>(Date.now());

  const totalSections = 5;

  // Scroll to section
  const scrollToSection = (index: number) => {
    const section = sectionsRef.current[index];
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      lastInteractionRef.current = Date.now();
    }
  };

  // Auto-scroll logic
  useEffect(() => {
    if (isAutoScrollPaused) return;

    const checkAndScroll = () => {
      const timeSinceLastInteraction = Date.now() - lastInteractionRef.current;
      
      if (timeSinceLastInteraction >= 35000) {
        const nextSection = (currentSection + 1) % totalSections;
        scrollToSection(nextSection);
      }
    };

    autoScrollTimerRef.current = setInterval(checkAndScroll, 1000);

    return () => {
      if (autoScrollTimerRef.current) {
        clearInterval(autoScrollTimerRef.current);
      }
    };
  }, [currentSection, isAutoScrollPaused]);

  // Track current section on scroll
  useEffect(() => {
    const handleScroll = () => {
      lastInteractionRef.current = Date.now();
      
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      sectionsRef.current.forEach((section, index) => {
        if (section) {
          const { offsetTop, offsetHeight } = section;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setCurrentSection(index);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle user interaction
  useEffect(() => {
    const handleInteraction = () => {
      lastInteractionRef.current = Date.now();
    };

    window.addEventListener("mousedown", handleInteraction);
    window.addEventListener("touchstart", handleInteraction);
    window.addEventListener("keydown", handleInteraction);

    return () => {
      window.removeEventListener("mousedown", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };
  }, []);

  return (
    <div className="bg-background text-foreground">
      <Navigation />
      
      {/* Progress Indicator */}
      <ProgressIndicator currentSection={currentSection} totalSections={totalSections} />
      
      {/* Auto-scroll Toggle */}
      <Button
        onClick={() => setIsAutoScrollPaused(!isAutoScrollPaused)}
        size="icon"
        variant="outline"
        className="fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full border-2 hover:shadow-glow-mixed"
      >
        {isAutoScrollPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
      </Button>

      {/* Sections */}
      <div ref={(el) => el && (sectionsRef.current[0] = el)}>
        <AboutSection />
      </div>
      
      <div ref={(el) => el && (sectionsRef.current[1] = el)}>
        <ProductSection />
      </div>
      
      <div ref={(el) => el && (sectionsRef.current[2] = el)}>
        <PrototypesSection />
      </div>
      
      <div ref={(el) => el && (sectionsRef.current[3] = el)}>
        <GallerySection />
      </div>
      
      <div ref={(el) => el && (sectionsRef.current[4] = el)}>
        <AchievementsSection />
      </div>
    </div>
  );
};

export default Index;
