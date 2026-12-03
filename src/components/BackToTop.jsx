import { useState, useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import { ChevronUpIcon } from "./Icons";
import { scrollToTarget } from "../lib/smoothScroll";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateVisibility = () => {
      setIsVisible(window.scrollY > 500);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateVisibility);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateVisibility();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    scrollToTarget(0);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <m.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[80] p-3 sm:p-4 rounded-full bg-brand-bg/80 backdrop-blur-md border border-white/15 text-white shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-colors duration-300 hover:border-brand-gold hover:text-brand-gold group"
          aria-label="Back to top"
        >
          <ChevronUpIcon className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </m.button>
      )}
    </AnimatePresence>
  );
}
