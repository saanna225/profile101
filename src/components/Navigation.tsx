import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, FileText, BookOpen, Phone, Code } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const Navigation = () => {
  const [isContactExpanded, setIsContactExpanded] = useState(false);

  const skillsData = [
    { category: "Software Tools", skills: "SQL, Python, PowerBI, Tableau, AWS Sagemaker" },
    { category: "Product and Marketing", skills: "Confluence, Jira, CRM, Hubspot, Canva, Adobe Photoshop, Gong.io, Figma" },
    { category: "Machine Learning Tools", skills: "Pytorch, Keras, HuggingFace, Google Vertex AI" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left - Contact Info & Skills */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsContactExpanded(!isContactExpanded)}
            className="text-foreground hover:text-primary transition-colors duration-300"
          >
            Connect with Me
          </button>
          
          <Sheet>
            <SheetTrigger asChild>
              <button className="text-foreground hover:text-primary transition-colors duration-300 flex items-center gap-2">
                <Code className="w-4 h-4" />
                Skills
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[90vw] sm:w-[600px] overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Technical Skills</SheetTitle>
                <SheetDescription>
                  Comprehensive toolkit spanning software development, product management, and machine learning
                </SheetDescription>
              </SheetHeader>
              
              <div className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[200px]">Category</TableHead>
                      <TableHead>Skills</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {skillsData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{row.category}</TableCell>
                        <TableCell>{row.skills}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </SheetContent>
          </Sheet>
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
            <a href="/Sahana-Diwakar-Resume.pdf" target="_blank" rel="noopener noreferrer">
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
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary animate-glow-pulse flex items-center justify-center">
          <span className="text-white font-bold text-lg">SD</span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
