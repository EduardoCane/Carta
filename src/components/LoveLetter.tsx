import { useEffect, useRef, useState } from "react";
import { config } from "@/config/loveLetterConfig";

const LoveLetter = () => {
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

  const today = new Date();
  const dateStr = `${today.getDate().toString().padStart(2, "0")}/${(today.getMonth() + 1).toString().padStart(2, "0")}/${today.getFullYear()}`;

  return (
    <section ref={sectionRef} id="carta" className="py-12 sm:py-20 px-4">
      <div
        className={`max-w-2xl mx-auto bg-paper rounded-2xl shadow-xl border border-border p-6 sm:p-10 md:p-14 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-3">
            Feliz San Valentín
          </h1>
          <p className="font-display text-xl sm:text-2xl text-primary italic">
            {config.partnerName}
          </p>
          <p className="text-muted-foreground font-body text-sm mt-3">
            De: <span className="text-foreground">{config.yourName}</span>
          </p>
          <p className="text-muted-foreground font-body text-xs mt-1">{dateStr}</p>
          <div className="w-24 h-px bg-primary/30 mx-auto mt-6" />
        </div>

        {/* Body */}
        <div className="space-y-5 font-body text-foreground/90 leading-relaxed text-base sm:text-lg">
          {config.letterParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Signature */}
        <div className="mt-10 pt-6 border-t border-border">
          <p className="font-body text-foreground/80 italic mb-2">Con todo mi amor,</p>
          <p className="font-display text-xl text-foreground">{config.yourName}</p>
        </div>

        {/* P.D. */}
        <div className="mt-8 bg-rose-soft rounded-xl p-4 border border-rose-medium/50">
          <p className="font-body text-sm text-foreground/80 italic">
            <span className="font-semibold not-italic">P.D.</span> {config.postData}
          </p>
        </div>
      </div>
    </section>
  );
};

export default LoveLetter;
