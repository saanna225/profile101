import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface ProductCardProps {
  painPoint: string;
  solution: string;
  outcome: string;
  index: number;
}

const ProductCard = ({ painPoint, solution, outcome, index }: ProductCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const borderColor = index % 2 === 0 ? "border-primary" : "border-secondary";

  return (
    <div className="perspective-1000">
      <div
        className={`relative h-80 cursor-pointer transition-transform duration-600 transform-style-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front */}
        <div className={`absolute inset-0 backface-hidden bg-card rounded-xl border-2 ${borderColor} p-6 flex flex-col justify-between hover:shadow-glow-mixed transition-shadow duration-300`}>
          <div>
            <div className="text-xs font-semibold text-muted-foreground mb-2">PAIN POINT</div>
            <h3 className="text-xl font-bold text-foreground mb-4">{painPoint}</h3>
          </div>
          <div className="text-center text-sm text-muted-foreground">
            Tap to reveal solution →
          </div>
        </div>

        {/* Back */}
        <div className={`absolute inset-0 backface-hidden rotate-y-180 bg-card rounded-xl border-2 ${borderColor} p-6 flex flex-col justify-between`}>
          <div>
            <div className="text-xs font-semibold text-secondary mb-2">SOLUTION</div>
            <p className="text-base text-foreground mb-4">{solution}</p>
            
            <div className="text-xs font-semibold text-primary mb-2">OUTCOME</div>
            <p className="text-sm text-muted-foreground">{outcome}</p>
          </div>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            className="flex items-center justify-center gap-2 text-sm text-accent hover:text-secondary transition-colors"
          >
            View Details
            <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
          </button>
          
          {isExpanded && (
            <div className="mt-4 p-3 bg-background rounded-lg text-xs text-muted-foreground animate-slide-up">
              Additional context and metrics would go here...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
