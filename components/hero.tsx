import React, { useEffect, useState } from "react";
import Link from "next/link";

function TypingText({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[index % phrases.length];
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (!deleting) {
      // Typing forward
      if (display.length < currentPhrase.length) {
        timer = setTimeout(() => {
          setDisplay(currentPhrase.slice(0, display.length + 1));
        }, 80);
      } else {
        // Pause at full phrase, then start deleting
        timer = setTimeout(() => setDeleting(true), 800);
      }
    } else {
      // Deleting
      if (display.length > 0) {
        timer = setTimeout(() => {
          const newLen = Math.max(0, display.length - 1);
          setDisplay(currentPhrase.slice(0, newLen));
        }, 50);
      } else {
        // Finished deleting -> move to next phrase and start typing
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [display, deleting, index, phrases]);

  return (
    <span className="inline-block">
      {display}
      <span className="ml-2 h-12 w-px -translate-y-2 align-middle bg-foreground inline-block animate-blink" />
    </span>
  );
}

export default function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center justify-center bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mb-8 flex justify-center">
          <span className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium border border-accent/30">
            Desain Interior Berkualitas Premium
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 tracking-tight text-balance">
          Wujudkan ruang impian mu dengan{' '}
          <TypingText phrases={["estetika tinggi", "sentuhan professional"]} />
        </h1>

        <p className="text-lg sm:text-xl text-foreground/70 mb-12 max-w-2xl mx-auto text-balance leading-relaxed">
          <strong>Adiron Cipta Kreasi</strong> — mitra terpercaya dalam mewujudkan ruang yang fungsional, estetis, dan berkarakter.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link href="#portfolio" className="px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold text-lg inline-block text-center">
            Lihat Portofolio
          </Link>
          <Link href="#contact" className="px-8 py-4 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition font-semibold text-lg inline-block text-center">
            Konsultasi Gratis
          </Link>
        </div>

        {/* Hero Image */}
        <div className="relative overflow-hidden rounded-2xl h-96 sm:h-[500px] bg-gradient-to-br from-primary/20 to-accent/20">
          <img src="/modern-interior-design-living-room-elegant.jpg" alt="Interior Design Showcase" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  )
}
