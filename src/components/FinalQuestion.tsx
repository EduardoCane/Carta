import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { config } from "@/config/loveLetterConfig";

const FinalQuestion = () => {
  const [answered, setAnswered] = useState(false);

  const handleAnswer = () => {
    setAnswered(true);

    // Heart confetti
    const colors = ["#e11d48", "#f472b6", "#fda4af", "#fecdd3"];
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });
    }, 300);
  };

  return (
    <section className="py-16 sm:py-24 px-4 text-center">
      {!answered ? (
        <div className="max-w-lg mx-auto animate-slide-up">
          <Sparkles className="mx-auto text-gold mb-4" size={32} />
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-8 leading-snug">
            ¿Quieres seguir siendo mi San Valentín hoy y siempre?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleAnswer}
              className="bg-primary text-primary-foreground font-display text-lg px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Sí 💖
            </button>
            <button
              onClick={handleAnswer}
              className="bg-secondary text-secondary-foreground font-display text-lg px-8 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Obvio 😌
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-lg mx-auto animate-slide-up">
          <Heart
            className="mx-auto text-primary mb-6 animate-pulse-soft"
            size={64}
            fill="hsl(var(--primary))"
          />
          <p className="font-display text-2xl sm:text-3xl text-foreground mb-6 italic leading-relaxed">
            {config.surpriseMessage}
          </p>
          <div className="w-16 h-px bg-primary/30 mx-auto mb-6" />
          <p className="font-body text-muted-foreground text-sm">
            — {config.yourName}
          </p>
        </div>
      )}
    </section>
  );
};

export default FinalQuestion;
