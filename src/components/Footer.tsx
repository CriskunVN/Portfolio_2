import { useEffect, useRef } from "react";
import gsap from "gsap";

const marqueeText = "BUILDING THE FUTURE • ";
const socialLinks = [
  { name: "GitHub", href: "https://github.com/CrisKunVN" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/tranthienphu" },
];

export default function Footer() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      className="relative bg-bg/70 pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-gradient-to-b from-bg via-surface to-bg"
          style={{ transform: "scaleY(-1)" }}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10">
        {/* Marquee */}
        <div className="overflow-hidden mb-16 md:mb-24">
          <div ref={marqueeRef} className="flex whitespace-nowrap">
            {Array.from({ length: 20 }).map((_, i) => (
              <span
                key={i}
                className="text-5xl md:text-7xl lg:text-8xl font-display italic text-text-primary/5 mx-4 shrink-0"
              >
                {marqueeText}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center px-6 mb-16 md:mb-24">
          <p className="text-xs text-muted uppercase tracking-[0.3em] mb-6">
            Get in touch
          </p>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-display italic text-text-primary mb-8">
            Let's work together
          </h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:tranthienphu22024@gmail.com"
              className="group relative inline-flex items-center gap-2 rounded-full text-sm px-8 py-4 text-text-primary transition-all duration-300 hover:scale-105 border border-stroke hover:border-transparent"
            >
              <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute inset-[2px] rounded-full bg-bg opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2">
                tranthienphu22024@gmail.com
                <span className="text-base">↗</span>
              </span>
            </a>
            <a
              href="tel:+84876398860"
              className="group relative inline-flex items-center gap-2 rounded-full text-sm px-8 py-4 text-text-primary transition-all duration-300 hover:scale-105 border border-stroke hover:border-transparent"
            >
              <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute inset-[2px] rounded-full bg-bg opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2">
                +84 876 398 860
                <span className="text-base">📞</span>
              </span>
            </a>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="border-t border-stroke pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted hover:text-text-primary uppercase tracking-[0.15em] transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="text-xs text-muted uppercase tracking-[0.15em]">
                Looking for internship opportunity
              </span>
            </div>
          </div>
          <div className="text-center mt-8">
            <p className="text-xs text-muted/50">
              © 2026 Tran Thien Phu. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
