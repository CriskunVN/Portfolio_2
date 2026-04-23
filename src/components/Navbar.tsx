import { useState, useEffect, useCallback } from "react";

const navLinks = ["Home", "Projects", "Contact"];

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [hoveredSayHi, setHoveredSayHi] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = useCallback((link: string) => {
    setActiveLink(link);
    const sectionMap: Record<string, string> = {
      Home: "hero",
      Projects: "selected-works",
      Contact: "contact",
    };
    document.getElementById(sectionMap[link] || "hero")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <div
        className={`inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-shadow duration-300 ${
          scrolled ? "shadow-md shadow-black/10" : ""
        }`}
      >
        {/* Logo */}
        <button
          className="group relative w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform hover:scale-110"
          onClick={() => handleNavClick("Home")}
        >
          <span className="absolute inset-0 rounded-full accent-gradient group-hover:accent-gradient-reverse transition-all" />
          <span className="absolute inset-[2px] rounded-full bg-bg" />
          <span className="relative font-display italic text-[13px] text-text-primary">$$$</span>
        </button>


        {/* Nav Links */}
        <div className="flex items-center">
          {navLinks.map((link) => (
            <>  
        <span className="hidden sm:block w-px h-5 bg-stroke mx-1" />

            <button
              key={link}
              onClick={() => handleNavClick(link)}
              className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-200 ${
                activeLink === link
                  ? "text-text-primary bg-stroke/50"
                  : "text-muted hover:text-text-primary hover:bg-stroke/50"
              }`}
            >
              {link}
            </button>
              </>
          ))}
        </div>


        {/* Say hi button */}
        {/* <button
          className="relative text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-200 text-muted hover:text-text-primary"
          onMouseEnter={() => setHoveredSayHi(true)}
          onMouseLeave={() => setHoveredSayHi(false)}
          onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
        >
          {hoveredSayHi && (
            <span className="absolute rounded-full accent-gradient animate-gradient-shift" style={{ inset: "-2px" }} />
          )}
          <span
            className="relative flex items-center gap-1 rounded-full"
            style={{ background: hoveredSayHi ? "hsl(var(--surface))" : "transparent" }}
          >
            Say hi <span className="text-[10px]">↗</span>
          </span>
        </button> */}
      </div>
    </nav>
  );
}
