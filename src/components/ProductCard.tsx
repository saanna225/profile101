import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "./ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";

interface InsightRow {
  metric: string;
  impact: string;
}

interface ProductCardProps {
  painPoint: string;
  solution: string;
  outcome: string;
  index: number;
  userInsights?: InsightRow[];
  businessImpacts?: InsightRow[];
}

const ProductCard = ({ painPoint, solution, outcome, index, userInsights = [], businessImpacts = [] }: ProductCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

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
              setIsSheetOpen(true);
            }}
            className="flex items-center justify-center gap-2 text-sm text-accent hover:text-secondary transition-colors"
          >
            View Details
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side="right" className="w-full sm:max-w-2xl overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Product Insights
            </SheetTitle>
            <SheetDescription className="text-base">
              {painPoint}
            </SheetDescription>
          </SheetHeader>
          
          <div className="mt-6 space-y-8">
            {/* User Insights Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-primary">User Insights</h3>
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-1/3">Metric</TableHead>
                      <TableHead>Impact</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userInsights.map((insight, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="font-medium">{insight.metric}</TableCell>
                        <TableCell>{insight.impact}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Business Impacts Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-secondary">Business Impacts</h3>
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-1/3">Metric</TableHead>
                      <TableHead>Impact</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {businessImpacts.map((impact, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="font-medium">{impact.metric}</TableCell>
                        <TableCell>{impact.impact}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Solution & Outcome Summary */}
            <div className="bg-accent/10 p-4 rounded-lg space-y-3">
              <div>
                <h4 className="text-sm font-semibold text-secondary mb-1">Solution</h4>
                <p className="text-sm text-muted-foreground">{solution}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-primary mb-1">Outcome</h4>
                <p className="text-sm text-muted-foreground">{outcome}</p>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default ProductCard;
