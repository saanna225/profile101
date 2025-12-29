import { useEffect, useState, useRef } from "react";

interface TimelineStop {
  title: string;
  subtitle: string;
  delay: number;
}

const timelineStops: TimelineStop[] = [
  { title: "University of Wisconsin Madison", subtitle: "Masters in Electrical and Computer Engineering", delay: 0 },
  { title: "Nestlé Internship", subtitle: "APM Role", delay: 200 },
  { title: "Varcons Technology Internship", subtitle: "Business Strategist Role", delay: 400 },
  { title: "JSSATE Bengaluru, India", subtitle: "Bachelors in Electronics and Communication", delay: 600 },
];

const AboutSection = () => {
  const [visibleStops, setVisibleStops] = useState<number[]>([]);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleMouseEnter = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch((err) => console.log("Audio play failed:", err));
    }
  };

  const handleMouseLeave = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  useEffect(() => {
    timelineStops.forEach((stop, index) => {
      setTimeout(() => {
        setVisibleStops((prev) => [...prev, index]);
      }, stop.delay);
    });
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left - Timeline */}
        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-fade-in">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed animate-fade-in">
            Product Manager with a technical and creative background spanning ECE, Machine Learning, and business
            strategy. Bridging technology and user needs to build impactful solutions.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed animate-fade-in">
            To check on my projects, look at my{" "}
            <a
              href="https://github.com/saanna225"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-secondary transition-colors underline"
            >
              GitHub
            </a>
          </p>

          {/* Timeline */}
          <div className="relative pl-8 space-y-6">
            {/* Vertical line */}
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-transparent" />

            {timelineStops.map((stop, index) => (
              <div
                key={index}
                className={`relative transition-all duration-700 ${
                  visibleStops.includes(index) ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                }`}
              >
                {/* Dot */}
                <div
                  className={`absolute -left-8 top-2 w-4 h-4 rounded-full border-2 ${
                    index === 0
                      ? "bg-primary border-primary"
                      : index === 1
                        ? "bg-secondary border-secondary"
                        : "bg-accent border-accent"
                  } shadow-glow-mixed`}
                />

                {/* Content */}
                <div className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-colors duration-300">
                  <h3 className="font-semibold text-foreground">{stop.title}</h3>
                  <p className="text-sm text-muted-foreground">{stop.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Portrait */}
        <div className="flex justify-center items-center animate-fade-in-right">
          <div className="relative flex flex-col items-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-2xl blur-2xl opacity-30 animate-float" />
            <div className="flex flex-col items-center space-y-3">
              <h3 className="text-2xl md:text-3xl italic text-foreground font-light">Sahana Diwakar</h3>
              <div
                className="relative w-64 h-96 md:w-80 md:h-[480px] rounded-2xl overflow-hidden border-2 border-border cursor-pointer transition-transform hover:scale-105"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <img src="/images/profile.jpg" alt="Portrait" className="w-full h-full object-cover" />
                <audio ref={audioRef} src="/audio/intro.m4a" preload="auto" />
              </div>
              <p className="text-sm text-muted-foreground italic">Hover over the image to hear me talk</p>
              <div className="mt-6 p-4 bg-card/50 border border-border rounded-lg max-w-80">
                <p className="text-sm text-muted-foreground text-center">
                  <span className="font-semibold text-primary">Fun fact:</span> I love photoshopping! I take my neighborhood kids on hikes to help them click and edit pictures on weekends!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
