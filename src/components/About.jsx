import { useEffect, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";

function CountUpPercent({ target = 100, active, reducedMotion }) {
  const [value, setValue] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return undefined;
    }
    if (!active) return undefined;

    const duration = 1400;
    const start = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out for smooth luxury deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, target, reducedMotion]);

  return (
    <span className="inline-flex items-baseline">
      <span>{value}</span>
      <m.span
        initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0.4, scale: 0.8 }}
        animate={active ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.5, delay: reducedMotion ? 0 : 1.05, ease: [0.19, 1, 0.22, 1] }}
        className="text-brand-gold"
      >
        %
      </m.span>
    </span>
  );
}

function SlotRollWord({ words, active, delay = 0, reducedMotion }) {
  const finalWord = words[words.length - 1];

  if (reducedMotion) {
    return <span>{finalWord}</span>;
  }

  const finalShift = `-${((words.length - 1) / words.length) * 100}%`;

  return (
    <span className="relative inline-block h-[1.25em] leading-[1.25] overflow-hidden align-top">
      <span className="sr-only">{finalWord}</span>
      <m.span
        aria-hidden="true"
        initial={{ y: "0%" }}
        animate={active ? { y: finalShift } : { y: "0%" }}
        transition={{
          duration: 1.35,
          delay,
          ease: [0.19, 1, 0.22, 1],
        }}
        className="flex flex-col"
      >
        {words.map((word, idx) => {
          const isFinal = idx === words.length - 1;
          return (
            <m.span
              key={word}
              initial={{ opacity: isFinal ? 1 : 0.35 }}
              animate={active && !isFinal ? { opacity: 0 } : undefined}
              transition={{ duration: 0.25, delay: delay + 1.15 }}
              className={`flex items-center justify-center sm:justify-start h-[1.25em] leading-none ${
                isFinal ? "text-white" : "text-white/30"
              }`}
            >
              {word}
            </m.span>
          );
        })}
      </m.span>
    </span>
  );
}

export default function About() {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative w-full py-14 md:py-32"
    >
      {/* Ambient Radial Glow (zero GPU blur cost) & Watermark */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] ambient-glow-subtle rounded-full pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute top-[58%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center pointer-events-none select-none z-0 overflow-hidden"
      >
        <span className="font-display text-[28vw] md:text-[21vw] font-black text-white/[0.02] tracking-tighter leading-none">
          MEMORY
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Top Section: Split Editorial Layout */}
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start text-center lg:text-left gap-12 lg:gap-20">
          {/* Left Side: Eyebrow & Title */}
          <div className="w-full lg:w-5/12 flex flex-col items-center lg:items-start">
            <m.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="flex items-center justify-center lg:justify-start gap-4 mb-6"
            >
              <div className="w-8 lg:w-12 h-[2px] bg-brand-gold" />
              <span className="font-sans text-brand-gold text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase">
                The Legacy
              </span>
              <div className="w-8 h-[2px] bg-brand-gold lg:hidden" />
            </m.div>

            <m.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-display text-4xl sm:text-5xl md:text-7xl font-black text-white uppercase leading-[0.95] tracking-tight"
            >
              Elevating <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/30">
                Every <br className="hidden lg:block" /> Moment.
              </span>
            </m.h2>
          </div>

          {/* Right Side: Description */}
          <div className="w-full lg:w-7/12 flex flex-col justify-end items-center lg:items-start lg:pt-16">
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="font-sans text-gray-300 font-light text-sm sm:text-base md:text-lg leading-relaxed space-y-6 max-w-2xl mx-auto lg:mx-0"
            >
              <p>
                Based in Kandy and performing island-wide, Memory SL is one of the premier live
                music bands in Sri Lanka. From live music in Kandy to stages across Colombo and
                beyond, we craft unforgettable moments through soulful vocals, high-energy
                performances, and a passion that connects with every audience.
              </p>
              <p>
                Trusted among the top wedding bands in Kandy and Sri Lanka, we also headline
                corporate galas, concerts, and exclusive private celebrations — curating a seamless
                symphony of sound and style that resonates long after the final note is played.
              </p>
            </m.div>
          </div>
        </div>

        {/* Bottom Section: Full-Width Animated Stats Banner */}
        <m.div
          ref={statsRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 md:mt-32 w-full grid grid-cols-1 sm:grid-cols-3 border-t border-b border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10"
        >
          <div className="relative flex flex-col items-center sm:items-start py-8 sm:py-10 sm:pr-10 text-center sm:text-left hover:bg-white/[0.02] transition-colors duration-500 px-4 sm:px-0">
            <p className="font-display text-4xl sm:text-5xl font-black text-white mb-2 tracking-normal leading-[1.25]">
              <CountUpPercent
                target={100}
                active={statsInView}
                reducedMotion={prefersReducedMotion}
              />
            </p>
            <m.p
              initial={{ opacity: 0, y: 6 }}
              animate={statsInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.35 }}
              className="font-sans text-xs text-gray-400 uppercase tracking-[0.2em] font-medium"
            >
              Live Music
            </m.p>
          </div>

          <div className="relative flex flex-col items-center sm:items-start py-8 sm:py-10 sm:px-10 text-center sm:text-left hover:bg-white/[0.02] transition-colors duration-500 px-4">
            <p className="font-display text-4xl sm:text-5xl font-black text-white mb-2 tracking-tight leading-[1.25]">
              <SlotRollWord
                words={["Live", "Elite", "Best", "Top"]}
                active={statsInView}
                delay={0.12}
                reducedMotion={prefersReducedMotion}
              />
            </p>
            <m.p
              initial={{ opacity: 0, y: 6 }}
              animate={statsInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.5 }}
              className="font-sans text-xs text-gray-400 uppercase tracking-[0.2em] font-medium"
            >
              Performers
            </m.p>
          </div>

          <div className="relative flex flex-col items-center sm:items-start py-8 sm:py-10 sm:pl-10 text-center sm:text-left hover:bg-white/[0.02] transition-colors duration-500 px-4 sm:px-0">
            <p className="font-display text-4xl sm:text-5xl font-black text-white mb-2 tracking-tight leading-[1.25]">
              <SlotRollWord
                words={["Raw", "Real", "Loud", "Pure"]}
                active={statsInView}
                delay={0.24}
                reducedMotion={prefersReducedMotion}
              />
            </p>
            <m.p
              initial={{ opacity: 0, y: 6 }}
              animate={statsInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.65 }}
              className="font-sans text-xs text-gray-400 uppercase tracking-[0.2em] font-medium"
            >
              Energy
            </m.p>
          </div>
        </m.div>
      </div>
    </section>
  );
}
