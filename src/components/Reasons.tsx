import { useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";
import { config } from "@/config/loveLetterConfig";

const Reasons = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-12 sm:py-20 px-4 bg-rose-soft">
      <div className="max-w-2xl mx-auto text-center mb-10">
        <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-2">
          Razones por las que te amo 💕
        </h2>
        <p className="text-muted-foreground font-body text-sm">
          Y estas son solo algunas...
        </p>
      </div>

      <div
        className={`max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3 ${
          visible ? "stagger-children" : ""
        }`}
      >
        {config.reasons.map((reason, i) => (
          <div
            key={i}
            className="flex items-start gap-3 bg-card rounded-xl p-4 border border-border shadow-sm"
          >
            <Heart
              size={16}
              className="text-primary mt-0.5 flex-shrink-0"
              fill="hsl(var(--primary))"
            />
            <p className="font-body text-sm text-foreground/85">{reason}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reasons;
