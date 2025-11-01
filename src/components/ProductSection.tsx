import ProductCard from "./ProductCard";

const products = [
  {
    painPoint: "Users struggled to find relevant content in a complex dashboard",
    solution: "Implemented AI-powered search with contextual filters and personalized recommendations",
    outcome: "40% increase in user engagement and 25% reduction in support tickets"
  },
  {
    painPoint: "Manual data entry caused delays and errors in workflow",
    solution: "Built automated data pipeline with ML validation and error detection",
    outcome: "Reduced processing time by 60% and improved data accuracy to 98%"
  },
  {
    painPoint: "Low conversion rates on mobile checkout experience",
    solution: "Redesigned checkout flow with one-tap payment and progress indicators",
    outcome: "Mobile conversion increased by 35% within first month"
  },
  {
    painPoint: "Teams lacked visibility into project progress and blockers",
    solution: "Created real-time dashboard with automated status updates and alerts",
    outcome: "Project delivery time improved by 30% and team satisfaction up 45%"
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
