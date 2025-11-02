import ProductCard from "./ProductCard";

const products = [
  {
    painPoint: "Video creators struggle with dialogue tone optimization and spend hours on retakes",
    solution: "AI Dialogue Tone Recommendation System in CapCut - analyzes script/video context and suggests suitable tones (Viral Hook, Storytelling, Explainer)",
    outcome: "25% reduction in editing time, 40-50% higher export rate, 12% increase in subscription conversions",
    userInsights: [
      { metric: "Time Efficiency", impact: "Reduces manual retakes and fine-tuning" },
      { metric: "Creative Confidence", impact: "Helps beginners create professional-quality dialogue without technical skills" },
      { metric: "Higher Engagement", impact: "Optimized tones improve short-form viewer retention by 15-20%" },
      { metric: "Satisfaction Loop", impact: "Real-time trending feedback boosts user motivation" }
    ],
    businessImpacts: [
      { metric: "Increased Retention", impact: "Personalized tone suggestions reduce editing time by ~25%, keeping users engaged longer in-app" },
      { metric: "Higher Export Rate", impact: "Creators who achieve polished dialogue faster are 40-50% more likely to export and share videos" },
      { metric: "Revenue Growth", impact: "Freemium approach can increase subscription conversions by ~12%" },
      { metric: "Brand Differentiation", impact: "Positions CapCut as the AI-first creative companion, not just an editing tool" },
      { metric: "TikTok Integration", impact: "Trend data recommendations increase exports, visibility, and platform loyalty" }
    ]
  },
  {
    painPoint: "Artisans lack digital visibility and depend on intermediaries to reach global buyers",
    solution: "GenAI Artisan Visibility Platform - Voice AI storytelling with blockchain verification and multilingual SEO optimization",
    outcome: "QR-to-contact conversion increased from 0% to 30%, ready to scale to 500+ daily users",
    userInsights: [
      { metric: "For Artisans", impact: "Eliminates dependency on intermediaries through direct digital visibility" },
      { metric: "Voice to Content", impact: "Converts spoken narratives to multilingual storefront content automatically" },
      { metric: "Digital Identity", impact: "Builds secure digital identity with blockchain authenticity" },
      { metric: "For Buyers", impact: "Humanized connection via voice stories with authenticity assurance" },
      { metric: "Discovery", impact: "Simplified discovery through SEO-ranked artisan pages" }
    ],
    businessImpacts: [
      { metric: "Conversion Growth", impact: "Voice-based storytelling raised conversion from 0% → 30%" },
      { metric: "Scalability", impact: "Google Cloud Run + Gemini API handles 10+ concurrent users, ready for 500+ daily users" },
      { metric: "Trust Differentiation", impact: "Blockchain certificates increase transparency, 15-20% higher buyer retention potential" },
      { metric: "Monetization Path", impact: "Verified artisans subscription tier (₹199/month) opens recurring revenue" },
      { metric: "Google Ecosystem", impact: "Gemini API, Cloud SQL, Firebase Auth, Blockchain Node Service integration" }
    ]
  },
  {
    painPoint: "New users struggle to locate saved pins after saving, leading to 40%+ abandonment",
    solution: "Smart 'Saved Pins Navigation' Button - Floating navigation with contextual awareness that lights up when pins are saved",
    outcome: "12-15% improvement in week-1 retention, 30% longer session time for returning users",
    userInsights: [
      { metric: "Beginners", impact: "Immediate feedback after saving builds confidence and reduces cognitive load" },
      { metric: "Seniors", impact: "One-tap access with larger icons improves usability on tablets and smartphones" },
      { metric: "Frequent Users", impact: "Faster workflow for pinning and revisiting ideas during browsing" },
      { metric: "Accessibility", impact: "Voice navigation and haptic confirmation support included" }
    ],
    businessImpacts: [
      { metric: "New User Retention", impact: "Reduces confusion for 40%+ of new users, improving week-1 retention by 12-15%" },
      { metric: "Demographic Expansion", impact: "Attracts 50+ age users who value clarity and obvious UI buttons" },
      { metric: "Ad Impression Lift", impact: "Users spend ~30% longer per session viewing saved boards, increasing ad exposure" },
      { metric: "Brand Positioning", impact: "Reinforces Pinterest as inclusive platform with WCAG 2.2 compliance" },
      { metric: "Accessibility Standards", impact: "Senior-friendly UX improves market reach and usability scores" }
    ]
  },
  {
    painPoint: "Users miss savings opportunities because they don't check offers before or after transactions",
    solution: "Transaction-Linked Offer Arrow + Daily Smart Deal Digest - Shows relevant offers after each transaction with daily savings recap",
    outcome: "3-5× higher offer click-through rates, 20% increase in weekly app opens",
    userInsights: [
      { metric: "Simplicity", impact: "Offers appear right where spending happens, no hunting required" },
      { metric: "Awareness", impact: "Users learn to optimize daily spend without changing behavior" },
      { metric: "Satisfaction", impact: "Daily savings recap provides dopamine boost and feeling of being smart" },
      { metric: "Accessibility", impact: "Seniors can tap arrow instead of navigating multiple tabs" }
    ],
    businessImpacts: [
      { metric: "Offer Engagement", impact: "Transaction-linked placements drive 3-5× higher click-through vs standalone rewards pages" },
      { metric: "Cross-Sell Growth", impact: "Real-time deal awareness encourages Chase-linked merchant use, boosting interchange revenue" },
      { metric: "Customer Retention", impact: "Personalized post-transaction nudges improve app open rate by ~20% weekly" },
      { metric: "Cost Efficiency", impact: "Uses existing partner data and reward APIs with no new acquisition cost" },
      { metric: "Partner ROI", impact: "Higher redemption volume increases partner satisfaction and loyalty" }
    ]
  }
];

const ProductSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Product Thinking
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Pain Points → Solutions → Outcomes
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {products.map((product, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <ProductCard {...product} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
