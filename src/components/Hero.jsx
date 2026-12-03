import { useEffect, useRef, useState } from "react";
import { m, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { YoutubeIcon, FacebookIcon, WhatsappIcon } from "./Icons";
import LuxuryButton from "./LuxuryButton";
import { siteConfig } from "../data/siteConfig";
import { scrollToTarget } from "../lib/smoothScroll";

// Desktop Hero Images (Landscape WebP — concert.webp shared with Events to avoid duplicate bundling)
import dHero1 from "../images/desktop-hero1.webp";
import dHero2 from "../images/desktop-hero2.webp";
import dHero3 from "../images/desktop-hero3.webp";
import dHero4 from "../images/concert.webp";
import dHero5 from "../images/desktop-hero5.webp";

// Mobile Hero Images (Portrait WebP)
import mHero1 from "../images/mobile-hero1.webp";
import mHero2 from "../images/mobile-hero2.webp";
import mHero3 from "../images/mobile-hero3.webp";
import mHero4 from "../images/sachithra.webp";
import mHero5 from "../images/mobile-hero5.webp";
import mHero6 from "../images/mobile-hero6.webp";
import mHero7 from "../images/mobile-hero7.webp";
import mHero8 from "../images/mobile-hero8.webp";

const desktopImages = [dHero1, dHero2, dHero3, dHero4, dHero5];
const mobileImages = [mHero1, mHero2, mHero3, mHero4, mHero5, mHero6, mHero7, mHero8];
const SLIDE_DURATION_MS = 8000;

function getInitialIsMobile() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 767px)").matches;
}

export default function Hero() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { amount: 0.05 });
  const [current, setCurrent] = useState(0);
  const [isMobile, setIsMobile] = useState(getInitialIsMobile);
  const prefersReducedMotion = useReducedMotion();

  // Sync breakpoint cleanly via MediaQueryList (only fires on threshold cross, never on every resize pixel)
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const onChange = (e) => {
      setIsMobile(e.matches);
      setCurrent(0);
    };

    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  const activeImages = isMobile ? mobileImages : desktopImages;
  const safeIndex = current % activeImages.length;

  // Advance slide every 8 seconds only while Hero is visible in the viewport
  useEffect(() => {
    if (!heroInView) return undefined;
    const timer = window.setTimeout(() => {
      setCurrent((prev) => (prev + 1) % activeImages.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeImages.length, current, heroInView]);

  // Preload upcoming slide so crossfades never flash blank on slow networks
  useEffect(() => {
    const nextSrc = activeImages[(safeIndex + 1) % activeImages.length];
    const img = new Image();
    img.src = nextSrc;
  }, [activeImages, safeIndex]);

  const scrollToAbout = () => {
    scrollToTarget("#about");
  };

  const socialLinks = [
    {
      label: "Watch Memory SL on YouTube",
      tooltip: "WATCH",
      href: siteConfig.band.youtube,
      icon: YoutubeIcon,
    },
    {
      label: "Book Memory SL on WhatsApp",
      tooltip: "BOOK",
      href: siteConfig.band.bookWhatsapp,
      icon: WhatsappIcon,
    },
    {
      label: "Follow Memory SL on Facebook",
      tooltip: "SOCIAL",
      href: siteConfig.band.facebook,
      icon: FacebookIcon,
    },
  ];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full h-[100svh] min-h-[600px] bg-brand-bg overflow-hidden"
    >
      {/* BACKGROUND LAYER */}
      <div className="absolute inset-0 w-full h-full z-0 bg-black">
        <AnimatePresence initial={false}>
          <m.img
            key={`${isMobile ? "m" : "d"}-${safeIndex}`}
            src={activeImages[safeIndex]}
            alt="Memory SL live music and wedding band performing on stage in Kandy, Sri Lanka"
            fetchPriority={safeIndex === 0 ? "high" : "auto"}
            loading="eager"
            decoding={safeIndex === 0 ? "sync" : "async"}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.12 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 0.8 }
                : { opacity: 0.8, scale: 1 }
            }
            exit={{ opacity: 0 }}
            transition={
              prefersReducedMotion
                ? { opacity: { duration: 0.6 } }
                : {
                    opacity: { duration: 1.8, ease: "easeInOut" },
                    scale: { duration: 20, ease: "linear" },
                  }
            }
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Directional Gradient Overlays (lighter photo overall, darker backing behind MEMORY SL. text) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 hidden md:block pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.72) 28%, rgba(5,5,5,0.35) 52%, rgba(5,5,5,0.06) 78%, rgba(5,5,5,0.12) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 md:hidden pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,5,5,0.32) 0%, rgba(5,5,5,0.58) 46%, rgba(5,5,5,0.62) 68%, rgba(5,5,5,0.85) 100%)",
          }}
        />
        {/* Soft bottom melt into the page canvas */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-36 z-10 bg-gradient-to-t from-brand-bg via-brand-bg/50 to-transparent pointer-events-none"
        />
      </div>

      {/* UNIFIED RESPONSIVE CONTENT LAYER (Single <h1>, single animation tree) */}
      <div className="relative z-30 h-full flex flex-col justify-center items-center md:items-start text-center md:text-left px-6 md:px-12 lg:px-24 pt-12 pb-32 md:py-0">
        <div className="max-w-2xl lg:max-w-3xl flex flex-col items-center md:items-start">
          {/* Eyebrow */}
          <m.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col md:flex-row items-center gap-3 md:gap-4 mb-6 group"
          >
            <div className="hidden md:block w-12 h-[2px] bg-brand-gold transition-colors duration-500 group-hover:bg-white" />
            <span className="font-sans text-brand-gold text-[11px] sm:text-xs lg:text-sm font-semibold md:font-medium tracking-[0.22em] uppercase transition-colors duration-500 group-hover:text-white">
              <span className="md:hidden">Where Memories Come Alive</span>
              <span className="hidden md:inline">Curators of Live Entertainment</span>
            </span>
            <div className="md:hidden w-12 h-[2px] bg-brand-gold" />
          </m.div>

          {/* Single Primary H1 */}
          <m.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="font-display text-6xl sm:text-7xl md:text-7xl lg:text-9xl font-black text-white leading-[0.92] tracking-tight uppercase"
          >
            MEMORY <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b md:bg-gradient-to-r from-white to-white/45">
              SL.
            </span>
          </m.h1>

          {/* Lead Copy */}
          <m.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="font-sans text-gray-300 md:text-gray-400 text-xs sm:text-sm lg:text-lg font-light leading-relaxed max-w-[300px] sm:max-w-md md:max-w-xl mt-6 md:mt-8"
          >
            Sri Lanka’s premier live music band from Kandy — curating the soundtrack to weddings, corporate galas, and unforgettable nights island-wide.
          </m.p>

          {/* Action Buttons */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-8 md:mt-12 inline-grid grid-cols-1 sm:grid-cols-2 items-stretch gap-4"
          >
            <LuxuryButton
              onClick={scrollToAbout}
              variant="outline"
              size="md"
              className="w-full min-h-[50px] md:min-h-[54px] whitespace-nowrap"
            >
              Discover More
            </LuxuryButton>

            <LuxuryButton
              href={siteConfig.band.bookWhatsapp}
              variant="solid"
              size="md"
              leftIcon={<WhatsappIcon className="w-4 h-4" />}
              className="w-full min-h-[50px] md:min-h-[54px] whitespace-nowrap"
            >
              Book Your Event
            </LuxuryButton>
          </m.div>
        </div>
      </div>

      {/* SOCIAL SIDEBAR (Desktop right rail / Mobile bottom row) */}
      <div className="absolute bottom-16 md:bottom-auto left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-12 md:top-1/2 md:-translate-y-1/2 z-30 flex md:flex-col gap-4 items-center">
        <div className="hidden md:block w-[1px] h-14 bg-white/20" aria-hidden="true" />
        {socialLinks.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.tooltip}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="group relative w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center backdrop-blur-md border bg-black/45 border-white/25 hover:border-white/70 hover:bg-white/10 transition-[transform,background-color,border-color] duration-300 hover:scale-105"
            >
              <Icon className="w-5 h-5 md:w-[21px] md:h-[21px] text-brand-gold group-hover:text-brand-goldLight transition-colors duration-300" />
              <span
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-sans text-xs tracking-widest whitespace-nowrap text-white"
              >
                {item.tooltip}
              </span>
            </a>
          );
        })}
        <div className="hidden md:block w-[1px] h-14 bg-white/20" aria-hidden="true" />
      </div>

      {/* CENTERED GUITAR-STRING & FRET INLAY SLIDE INDICATOR */}
      <div
        role="tablist"
        aria-label="Hero slideshow controls"
        className="absolute bottom-5 md:bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center px-6"
      >
        {/* Fine Guitar String Line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        <div className="relative z-10 flex items-center gap-3.5 sm:gap-4">
          {activeImages.map((_, i) => {
            const isActive = i === safeIndex;
            return (
              <button
                key={`${isMobile ? "m" : "d"}-dot-${i}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show slide ${i + 1} of ${activeImages.length}`}
                onClick={() => setCurrent(i)}
                className="group py-2 px-0.5 flex items-center justify-center focus-visible:outline-brand-gold"
              >
                {isActive ? (
                  <span className="relative block w-10 h-[3px] bg-white/25 overflow-hidden">
                    <m.span
                      key={`${isMobile ? "m" : "d"}-${safeIndex}`}
                      initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                      animate={heroInView ? { scaleX: 1 } : undefined}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: SLIDE_DURATION_MS / 1000, ease: "linear" }
                      }
                      className="absolute inset-0 bg-brand-gold origin-left"
                    />
                  </span>
                ) : (
                  <span className="block w-2 h-2 rotate-45 border border-white/45 bg-brand-bg transition-[border-color,background-color,transform] duration-300 group-hover:border-brand-gold group-hover:bg-brand-gold/30 group-hover:scale-125" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
