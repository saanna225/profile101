interface ProgressIndicatorProps {
  currentSection: number;
  totalSections: number;
}

const ProgressIndicator = ({ currentSection, totalSections }: ProgressIndicatorProps) => {
  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
      {Array.from({ length: totalSections }).map((_, index) => (
        <div
          key={index}
          className={`w-2 rounded-full transition-all duration-300 ${
            index === currentSection
              ? "h-12 bg-gradient-to-b from-primary to-secondary"
              : "h-2 bg-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  );
};

export default ProgressIndicator;
