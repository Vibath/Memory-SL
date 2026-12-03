import { useState, useEffect, useRef } from "react";
import logo from "../images/logo.webp";
import { siteConfig } from "../data/siteConfig";
import { YoutubeIcon, InstagramIcon, FacebookIcon, WhatsappIcon } from "./Icons";
import LuxuryButton from "./LuxuryButton";
import { lockScroll, unlockScroll, scrollToTarget } from "../lib/smoothScroll";

const { navLinks } = siteConfig;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");

  const lastScrollY = useRef(0);
  const isMenuOpenRef = useRef(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    isMenuOpenRef.current = isMenuOpen;
  }, [isMenuOpen]);

  // 1. rAF-throttled scroll handler for header blur & hide-on-scroll-down (zero layout reads)
  useEffect(() => {
    let ticking = false;

    const updateHeader = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 50);

      if (currentY > lastScrollY.current && currentY > 100 && !isMenuOpenRef.current) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }

      lastScrollY.current = currentY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateHeader);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateHeader();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 2. IntersectionObserver Scroll Spy (auto-disconnects MutationObserver once all sections mount)
  useEffect(() => {
    const observedReal = new Set();
    const observedAll = new Set();
    let mutationObserver = null;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    const observeSections = () => {
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el && !observedAll.has(el)) {
          observer.observe(el);
          observedAll.add(el);
          if (el.tagName === "SECTION" || el.tagName === "FOOTER") {
            observedReal.add(link.href);
          }
        }
      }

      if (observedReal.size === navLinks.length && mutationObserver) {
        mutationObserver.disconnect();
        mutationObserver = null;
      }
    };

    observeSections();

    if (observedReal.size < navLinks.length) {
      const rootEl = document.getElementById("root") || document.body;
      mutationObserver = new MutationObserver(observeSections);
      mutationObserver.observe(rootEl, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);

  // 3. Body & Lenis scroll lock + background inert focus trap + Escape key close
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    lockScroll();

    const backgroundLandmarks = [
      document.getElementById("main-content"),
      document.getElementById("contact"),
    ].filter(Boolean);
    for (const el of backgroundLandmarks) {
      el.inert = true;
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      for (const el of backgroundLandmarks) {
        el.inert = false;
      }
      unlockScroll();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleNavClick = (e, targetHref) => {
    e.preventDefault();
    const wasOpen = isMenuOpen;
    setIsMenuOpen(false);

    const scrollNow = () => {
      if (targetHref === "#home") {
        scrollToTarget(0);
      } else {
        scrollToTarget(targetHref);
      }
    };

    if (wasOpen) {
      window.setTimeout(scrollNow, 350);
    } else {
      scrollNow();
    }
  };

  return (
    <>
      {/* --- HEADER --- */}
      <header
        className={`fixed top-0 left-0 w-full z-[100] flex justify-between items-center pointer-events-none transition-[transform,padding,background-color,border-color] duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] border-b ${
          isScrolled
            ? "py-4 px-6 md:px-12 bg-black/60 backdrop-blur-md border-white/5"
            : "py-6 md:py-8 px-6 md:px-12 border-transparent"
        } ${isHidden ? "-translate-y-full" : "translate-y-0"}`}
      >
        {/* Logo */}
        <a
          href="#home"
          aria-label="Memory SL — Home"
          onClick={(e) => handleNavClick(e, "#home")}
          className={`pointer-events-auto transition-opacity duration-500 ${
            !isMenuOpen && !isScrolled ? "mix-blend-difference" : ""
          }`}
        >
          <img
            src={logo}
            alt="Memory SL"
            width="600"
            height="200"
            decoding="async"
            className="h-8 md:h-10 w-auto object-contain"
          />
        </a>

        {/* Middle Tagline */}
        <div
          aria-hidden="true"
          className={`hidden md:flex flex-col items-center justify-center text-white/60 text-[11px] uppercase tracking-[0.3em] font-sans transition-opacity duration-500 ${
            isScrolled || isMenuOpen ? "opacity-0" : "opacity-100 mix-blend-difference"
          }`}
        >
          <span>Where Memories Come Alive</span>
          <span className="w-1 h-1 bg-brand-gold rounded-full mt-1 animate-pulse" />
        </div>

        {/* Right Controls: Quick Book CTA + Menu Trigger */}
        <div className="pointer-events-auto flex items-center gap-5 sm:gap-7">
          <LuxuryButton
            href={siteConfig.band.bookWhatsapp}
            variant="outlineGold"
            size="sm"
            dot
            className="hidden sm:inline-flex"
          >
            Book Now
          </LuxuryButton>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="site-menu"
            className={`flex items-center gap-4 group transition-colors duration-500 ${
              !isMenuOpen && !isScrolled ? "mix-blend-difference" : ""
            }`}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="text-white text-xs uppercase tracking-widest font-sans font-medium group-hover:text-brand-gold transition-colors hidden sm:block">
              {isMenuOpen ? "Close" : "Menu"}
            </span>

            <div className="relative flex flex-col justify-center w-8 h-8" aria-hidden="true">
              <span
                className={`absolute h-[2px] w-full bg-white transition-transform duration-500 ease-out group-hover:bg-brand-gold ${
                  isMenuOpen ? "rotate-45" : "-translate-y-1.5 group-hover:scale-x-75 origin-right"
                }`}
              />
              <span
                className={`absolute h-[2px] w-full bg-white transition-transform duration-500 ease-out group-hover:bg-brand-gold ${
                  isMenuOpen ? "-rotate-45" : "translate-y-1.5 group-hover:scale-x-50 origin-right"
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* --- FULL-SCREEN MENU OVERLAY --- */}
      <div
        id="site-menu"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-[90] bg-brand-bg flex flex-col justify-center items-center transition-[opacity,visibility] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] ambient-glow-subtle rounded-full pointer-events-none"
        />

        <nav
          aria-label="Primary"
          className="group/nav grid grid-cols-1 md:grid-cols-2 gap-y-4 md:gap-y-7 gap-x-20 lg:gap-x-32 relative z-10 w-full max-w-5xl px-8"
        >
          {navLinks.map((item, index) => {
            const isCurrent = active === item.href;

            return (
              <a
                key={item.name}
                href={item.href}
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={(e) => handleNavClick(e, item.href)}
                className="group relative flex items-center justify-center md:justify-start py-1 transition-opacity duration-300 md:group-hover/nav:opacity-25 md:hover:!opacity-100"
              >
                {/* Staggered Open/Close Entrance Wrapper */}
                <span className="block overflow-hidden">
                  <span
                    className={`block transition-[transform,opacity] duration-700 ease-out ${
                      isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                    }`}
                    style={{ transitionDelay: isMenuOpen ? `${index * 45}ms` : "0ms" }}
                  >
                    {/* Kinetic Vertical Slot-Roll Title */}
                    <span className="relative block overflow-hidden font-display font-black text-3xl md:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.08]">
                      <span
                        className={`block transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] md:group-hover:-translate-y-full motion-reduce:transform-none ${
                          isCurrent
                            ? "text-brand-gold"
                            : "text-white motion-reduce:md:group-hover:text-brand-gold"
                        }`}
                      >
                        {item.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className="hidden md:block absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-brand-goldLight translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0 motion-reduce:hidden"
                      >
                        {item.name}
                      </span>
                    </span>
                  </span>
                </span>
              </a>
            );
          })}
        </nav>

        <div
          className={`absolute bottom-10 flex flex-wrap justify-center items-center gap-6 sm:gap-10 px-6 transition-[transform,opacity] duration-700 delay-300 ${
            isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <a
            href={siteConfig.band.youtube}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isMenuOpen ? 0 : -1}
            className="inline-flex items-center gap-2.5 text-gray-400 hover:text-brand-gold font-sans text-xs tracking-[0.2em] uppercase transition-colors"
          >
            <YoutubeIcon className="w-4 h-4" />
            <span>YouTube</span>
          </a>
          <a
            href={siteConfig.band.instagram}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isMenuOpen ? 0 : -1}
            className="inline-flex items-center gap-2.5 text-gray-400 hover:text-brand-gold font-sans text-xs tracking-[0.2em] uppercase transition-colors"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>Instagram</span>
          </a>
          <a
            href={siteConfig.band.facebook}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isMenuOpen ? 0 : -1}
            className="inline-flex items-center gap-2.5 text-gray-400 hover:text-brand-gold font-sans text-xs tracking-[0.2em] uppercase transition-colors"
          >
            <FacebookIcon className="w-4 h-4" />
            <span>Facebook</span>
          </a>
          <a
            href={siteConfig.band.bookWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isMenuOpen ? 0 : -1}
            className="inline-flex items-center gap-2.5 text-brand-gold hover:text-white font-sans text-xs tracking-[0.2em] uppercase transition-colors"
          >
            <WhatsappIcon className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
