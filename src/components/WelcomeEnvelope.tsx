import { useState, useEffect, useRef } from "react";
import { Heart } from "lucide-react";
import { config } from "@/config/loveLetterConfig";

const FloatingHeart = ({ delay, left, size }: { delay: number; left: string; size: number }) => (
  <div
    className="absolute text-primary/20 animate-float-heart pointer-events-none"
    style={{ left, animationDelay: `${delay}s`, top: `${Math.random() * 80}%` }}
  >
    <Heart size={size} fill="currentColor" />
  </div>
);

const WelcomeEnvelope = ({ onOpen }: { onOpen: () => void }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(onOpen, 800);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background px-4">
      {/* Floating hearts background */}
      <FloatingHeart delay={0} left="10%" size={20} />
      <FloatingHeart delay={0.5} left="80%" size={16} />
      <FloatingHeart delay={1} left="30%" size={24} />
      <FloatingHeart delay={1.5} left="65%" size={18} />
      <FloatingHeart delay={2} left="50%" size={22} />
      <FloatingHeart delay={2.5} left="15%" size={14} />
      <FloatingHeart delay={1.2} left="90%" size={20} />

      <div
        className={`relative transition-all duration-700 ${
          isOpening ? "scale-110 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Envelope */}
        <div className="bg-card rounded-2xl shadow-xl border border-border p-8 sm:p-12 max-w-sm w-full text-center">
          <div className="mb-6">
            <Heart
              className="mx-auto text-primary animate-pulse-soft"
              size={48}
              fill="hsl(var(--primary))"
            />
          </div>

          <p className="text-muted-foreground font-body text-sm mb-2 tracking-wider uppercase">
            Para
          </p>
          <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-6 italic">
            {config.partnerName} 💌
          </h2>

          <div className="w-16 h-px bg-primary/30 mx-auto mb-6" />

          <p className="text-muted-foreground font-body text-sm mb-8">
            Tienes un mensaje especial esperándote...
          </p>

          <button
            onClick={handleOpen}
            className="bg-primary text-primary-foreground font-display text-lg px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Abrir mi carta
          </button>
        </div>
      </div>
    </section>
  );
};

export default WelcomeEnvelope;
