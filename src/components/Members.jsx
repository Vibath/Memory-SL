import { useState, useRef } from "react";
import { m } from "framer-motion";
import SectionHeader from "./SectionHeader";

import sachith from "../images/sachith.webp";
import pahan from "../images/pahan.webp";
import sachithra from "../images/sachithra.webp";
import kalum from "../images/kalum.webp";
import lahiru from "../images/lahiru.webp";
import rukshan from "../images/rukshan.webp";
import bucky from "../images/bucky.webp";

const members = [
  {
    name: "Sachith",
    role: "Frontman",
    image: sachith,
    width: 720,
    height: 1078,
    bioContinuation:
      "is the iconic voice and soul of Memory SL. As the frontman and a contestant of The Voice Sri Lanka, he brings a unique blend of emotional depth and high-voltage performance to the stage. Known for his ability to masterfully deliver any genre, his stage presence captivates audiences and sets the tone for every show.",
  },
  {
    name: "Pahan",
    role: "Vocalist",
    image: pahan,
    width: 720,
    height: 1079,
    bioContinuation:
      "brings a rich, deep vocal resonance that perfectly grounds the band's sound. His soulful, velvety timbre blends seamlessly with Sachith's dynamic range, adding incredible depth and rich harmonies to create a truly captivating and powerful frontman duo.",
  },
  {
    name: "Sachithra",
    role: "Keyboardist & Producer",
    image: sachithra,
    width: 900,
    height: 1349,
    bioContinuation:
      "is the musical architect behind the scenes — not only the band’s keyboardist, but also its music producer. With a deep love for synths and electronic textures, he crafts the rich, layered sound that defines Memory SL, bringing both innovation and emotion to the arrangements.",
  },
  {
    name: "Kalum",
    role: "Bassist",
    image: kalum,
    width: 720,
    height: 1079,
    bioContinuation:
      "is the groove engine of Memory SL. With smooth yet punchy basslines, he anchors the band’s rhythm section with precision and soul. Whether it's a laid-back groove or a high-energy anthem, his playing brings weight and depth to every song.",
  },
  {
    name: "Lahiru",
    role: "Drummer",
    image: lahiru,
    width: 1079,
    height: 720,
    bioContinuation:
      "is the heartbeat of the band — a powerful and energetic drummer known for his tight timing and explosive fills. His heavy-hitting style and commanding stage presence electrify the crowd and drive the band's energy from start to finish.",
  },
  {
    name: "Rukshan",
    role: "Guitarist",
    image: rukshan,
    width: 720,
    height: 1079,
    bioContinuation:
      "delivers crisp, clean guitar parts that add clarity and punch to the band’s arrangements. A rising talent, he brings fresh energy and a modern edge to the stage while fitting seamlessly into the band's signature sound.",
  },
  {
    name: "Bucky",
    role: "Band Manager",
    image: bucky,
    width: 720,
    height: 900,
    bioContinuation:
      "is the strategic force behind Memory SL. From event coordination to client communication, he manages the business side of the band with precision and professionalism. His vision and execution play a vital role in shaping the band’s legacy.",
  },
];

export default function Members() {
  const [activeIndex, setActiveIndex] = useState(null);
  const lastTouchTimeRef = useRef(0);
  const lastPointerTypeRef = useRef("mouse");

  const isRecentTouch = () => Date.now() - lastTouchTimeRef.current < 800;

  const handleTouchStart = () => {
    lastTouchTimeRef.current = Date.now();
    lastPointerTypeRef.current = "touch";
  };

  const handlePointerDown = (e) => {
    lastPointerTypeRef.current = e.pointerType;
    if (e.pointerType !== "mouse") {
      lastTouchTimeRef.current = Date.now();
    }
  };

  const handlePointerEnter = (e, index) => {
    // Only hover-open on real mouse pointers (ignores touch & simulated mobile hover)
    if (e.pointerType !== "mouse" || isRecentTouch()) return;
    setActiveIndex(index);
  };

  const handlePointerLeave = (e) => {
    if (e.pointerType !== "mouse" || isRecentTouch()) return;
    setActiveIndex(null);
  };

  const handleClick = (index) => {
    // On desktop mouse hover, pointerEnter already opened the card; avoid immediately closing on click
    if (lastPointerTypeRef.current === "mouse" && !isRecentTouch()) {
      setActiveIndex(index);
      return;
    }
    // On touch/pen: tapping a different member switches straight to them in a single tap
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveIndex((prev) => (prev === index ? null : index));
    } else if (e.key === "Escape" && activeIndex === index) {
      setActiveIndex(null);
    }
  };

  return (
    <section
      id="members"
      className="relative py-14 md:py-24 px-6"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] ambient-glow-subtle pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader eyebrow="The Collective" title="Meet the" accent="Artists." />

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {members.map((member, index) => {
            const isOpen = activeIndex === index;
            const memberNumber = String(index + 1).padStart(2, "0");

            return (
              <m.div
                key={member.name}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                aria-label={`${member.name}, ${member.role}. ${isOpen ? "Hide biography" : "Show biography"}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.65, delay: index * 0.07 }}
                className={`relative w-full max-w-[320px] sm:max-w-none sm:w-[calc((100%-1.5rem)/2)] md:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)] xl:w-[calc((100%-6rem)/4)] aspect-[4/5] rounded overflow-hidden group cursor-pointer border transition-[border-color,box-shadow] duration-500 shadow-2xl text-left ${
                  isOpen
                    ? "border-brand-gold/60 shadow-[0_0_32px_rgba(212,163,115,0.2)]"
                    : "border-white/10"
                }`}
                onTouchStart={handleTouchStart}
                onPointerDown={handlePointerDown}
                onClick={() => handleClick(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPointerEnter={(e) => handlePointerEnter(e, index)}
                onPointerLeave={handlePointerLeave}
              >
                {/* Member Portrait */}
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role} of Memory SL`}
                  width={member.width}
                  height={member.height}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover transition-[filter] duration-500 ease-out ${
                    isOpen ? "grayscale-0 brightness-50" : "grayscale-[25%] brightness-100"
                  }`}
                />

                {/* Base Bottom Vignette for Resting Name Contrast */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/75 to-transparent pointer-events-none z-10"
                />

                {/* Dark Frosted Editorial Backdrop (backdrop-blur only active when open to avoid 7 idle GPU blur layers) */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 z-10 bg-gradient-to-b from-black/85 via-black/90 to-brand-bg/95 transition-opacity duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] pointer-events-none ${
                    isOpen ? "opacity-100 backdrop-blur-md" : "opacity-0"
                  }`}
                />

                {/* Top Gold Editorial Sweep Line */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 right-0 h-[2px] z-30 bg-gradient-to-r from-brand-gold via-brand-goldLight to-transparent origin-left transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] pointer-events-none ${
                    isOpen ? "scale-x-100" : "scale-x-0"
                  }`}
                />

                {/* Mobile Visual Cue */}
                <div
                  aria-hidden="true"
                  className={`absolute top-4 right-4 md:hidden transition-opacity duration-300 z-20 ${
                    isOpen ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <div className="bg-black/65 backdrop-blur-md border border-white/15 rounded px-3 py-1.5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-pulse" />
                    <span className="text-white text-[11px] uppercase tracking-widest font-sans">
                      Tap for Bio
                    </span>
                  </div>
                </div>

                {/* Top Newspaper Masthead Bar (Reveals on Hover / Tap) */}
                <div
                  aria-hidden={!isOpen}
                  className={`absolute top-5 inset-x-5 z-20 flex items-center justify-between pb-2.5 border-b border-brand-gold/30 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    isOpen ? "opacity-100 translate-y-0 delay-100" : "opacity-0 -translate-y-3 pointer-events-none"
                  }`}
                >
                  <span className="font-sans text-[11px] font-semibold text-brand-gold tracking-[0.2em] uppercase">
                    {member.role}
                  </span>
                  <span className="font-display text-xs font-black text-white/35 tracking-widest">
                    {memberNumber}
                  </span>
                </div>

                {/* Sliding Editorial Block: Name glides from bottom -> top, bio flows inline on the same line */}
                <div
                  className={`absolute inset-x-5 top-16 bottom-5 z-20 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none ${
                    isOpen ? "translate-y-0" : "translate-y-[calc(100%-56px)]"
                  }`}
                >
                  <div className="font-sans text-[13px] sm:text-sm text-gray-200 leading-[1.65] font-light">
                    <h3
                      className={`inline font-display font-black uppercase tracking-wide leading-none mr-2 transition-[color,font-size] duration-500 ${
                        isOpen
                          ? "text-2xl sm:text-[26px] text-brand-goldLight"
                          : "text-2xl md:text-3xl text-white"
                      }`}
                    >
                      {member.name}
                    </h3>
                    <span
                      aria-hidden={!isOpen}
                      className={`transition-opacity duration-500 ease-out ${
                        isOpen
                          ? "opacity-100 delay-150"
                          : "opacity-0 pointer-events-none select-none"
                      }`}
                    >
                      {member.bioContinuation}
                    </span>
                  </div>
                </div>

                {/* Resting Bottom Role Subtitle (Fades out as Name rises to top) */}
                <div
                  aria-hidden={isOpen}
                  className={`absolute bottom-5 inset-x-5 z-20 transition-[transform,opacity] duration-300 ease-out ${
                    isOpen ? "opacity-0 translate-y-2 pointer-events-none" : "opacity-100 translate-y-0"
                  }`}
                >
                  <p className="font-sans text-xs text-brand-gold tracking-[0.2em] uppercase">
                    {member.role}
                  </p>
                </div>

                {/* Mobile Close Hint */}
                <p
                  aria-hidden="true"
                  className={`absolute bottom-3 inset-x-5 z-20 font-sans text-[10px] text-gray-400 tracking-[0.22em] uppercase text-center md:hidden transition-opacity duration-300 ${
                    isOpen ? "opacity-100 delay-200" : "opacity-0 pointer-events-none"
                  }`}
                >
                  Tap to close
                </p>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
