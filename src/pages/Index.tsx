import { useState, useRef } from "react";
import { Printer, Heart } from "lucide-react";
import WelcomeEnvelope from "@/components/WelcomeEnvelope";
import LoveLetter from "@/components/LoveLetter";
import Memories from "@/components/Memories";
import Reasons from "@/components/Reasons";
import FinalQuestion from "@/components/FinalQuestion";
import { config } from "@/config/loveLetterConfig";

const Index = () => {
  const [opened, setOpened] = useState(false);
  const letterRef = useRef<HTMLDivElement>(null);

  const getYouTubeEmbedUrl = (url: string) => {
    try {
      const parsed = new URL(url);
      let id = "";

      if (parsed.hostname.includes("youtu.be")) {
        id = parsed.pathname.replace("/", "");
      } else if (parsed.searchParams.get("v")) {
        id = parsed.searchParams.get("v") || "";
      } else if (parsed.pathname.includes("/embed/")) {
        id = parsed.pathname.split("/embed/")[1] || "";
      }

      if (!id) return "";
      return `https://www.youtube.com/embed/${id}?autoplay=1&loop=1&playlist=${id}&rel=0`;
    } catch {
      return "";
    }
  };

  const handleOpen = () => {
    setOpened(true);
    setTimeout(() => {
      letterRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handlePrint = () => {
    window.print();
  };

  if (!opened) {
    return <WelcomeEnvelope onOpen={handleOpen} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border no-print">
        <div className="max-w-3xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Heart size={20} className="text-primary" fill="hsl(var(--primary))" />
            <span className="font-display text-sm text-foreground">San Valentín</span>
          </div>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors font-body"
            aria-label="Imprimir o guardar como PDF"
          >
            <Printer size={16} />
            <span className="hidden sm:inline">Guardar PDF</span>
          </button>
        </div>
      </header>

      <div ref={letterRef}>
        <LoveLetter />
      </div>

      <Memories />
      <Reasons />
      <FinalQuestion />

      {/* Footer */}
      <footer className="py-8 text-center border-t border-border no-print">
        <p className="font-body text-xs text-muted-foreground">
          Hecho con 💖 para {config.partnerName}
        </p>
      </footer>

      {config.youtubeUrl ? (
        <div className="fixed bottom-4 right-4 w-72 sm:w-80 aspect-video bg-card border border-border rounded-xl shadow-lg overflow-hidden no-print">
          <iframe
            src={getYouTubeEmbedUrl(config.youtubeUrl)}
            title="Música de fondo"
            className="w-full h-full"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        </div>
      ) : null}
    </div>
  );
};

export default Index;
