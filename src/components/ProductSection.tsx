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
