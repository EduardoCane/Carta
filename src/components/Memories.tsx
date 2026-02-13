import { useEffect, useRef, useState } from "react";
import { config } from "@/config/loveLetterConfig";

const Memories = () => {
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

  if (!config.showPhotos) return null;

  return (
    <section ref={sectionRef} className="py-12 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-2">
          Nuestros Momentos ✨
        </h2>
        <p className="text-muted-foreground font-body text-sm">
          Cada foto cuenta una historia de nosotros
        </p>
      </div>

      <div
        className={`max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-4 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {config.photos.map((photo, i) => (
          <div
            key={i}
            className="bg-card rounded-xl shadow-md overflow-hidden border border-border group"
          >
            <div className="aspect-square bg-muted flex items-center justify-center overflow-hidden">
              {photo.url ? (
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  style={{ objectPosition: photo.position ?? "center" }}
                  loading="lazy"
                />
              ) : (
                <span className="text-muted-foreground text-3xl">📷</span>
              )}
            </div>
            <p className="p-3 font-body text-xs text-muted-foreground italic text-center">
              {photo.caption}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Memories;
