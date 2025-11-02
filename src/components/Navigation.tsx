import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, FileText, BookOpen, Phone } from "lucide-react";

const Navigation = () => {
  const [isContactExpanded, setIsContactExpanded] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left - Contact Info */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsContactExpanded(!isContactExpanded)}
            className="text-foreground hover:text-primary transition-colors duration-300"
          >
            Connect with Me
          </button>
          {isContactExpanded && (
            <div className="flex items-center gap-3 animate-fade-in-left">
              <a
                href="mailto:sahanadiwakar12@gmail.com"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
              <a
                href="tel:6082177494"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Phone</span>
              </a>
              <a
                href="https://www.linkedin.com/in/sahana-diwakar/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          )}
        </div>

        {/* Center - CV & Blog */}
        <div className="flex items-center gap-4">
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2"
            asChild
          >
            <a href="/Sahana-Diwakar-Resume.pdf" download>
              <FileText className="w-4 h-4" />
              CV / Resume
            </a>
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2"
            asChild
          >
            <a href="https://medium.com/@sahanadiwakar12" target="_blank" rel="noopener noreferrer">
              <BookOpen className="w-4 h-4" />
              Blog
            </a>
          </Button>
        </div>

        {/* Right - Animated Logo */}
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary animate-glow-pulse" />
      </div>
    </nav>
  );
};

export default Navigation;
