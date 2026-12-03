import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { ChevronDownIcon, WhatsappIcon } from "./Icons";
import LuxuryButton from "./LuxuryButton";
import { siteConfig } from "../data/siteConfig";

import soundgearLogo from "../images/soundgear-logo.webp";
import soundgearPhoto from "../images/soundgear-main.webp";
import jbl from "../images/jbl.webp";
import siImpact from "../images/soundcraft.webp";
import pdp from "../images/pdp-drum.webp";
import lights from "../images/lights.webp";

const gearList = [
  {
    name: "JBL VRX900 PA System",
    image: jbl,
    width: 225,
    height: 225,
    description:
      "Premium JBL VRX900 line array system — delivers crisp, immersive sound coverage perfect for large weddings, concerts, and corporate events.",
  },
  {
    name: "Soundcraft Si Impact",
    image: siImpact,
    width: 600,
    height: 600,
    description:
      "Renowned for its legendary British EQ and pristine audio quality. This console delivers unmatched digital mixing power with a seamless, hands-on workflow.",
  },
  {
    name: "PDP MX Series Drum Kit",
    image: pdp,
    width: 720,
    height: 540,
    description:
      "A versatile 5-piece drum kit from PDP. Known for punchy toms and deep snare impact — a highly trusted kit loved by professional stage drummers.",
  },
  {
    name: "Stage Essentials",
    image: lights,
    width: 720,
    height: 480,
    description: (
      <ul className="list-none space-y-3 text-xs sm:text-sm text-gray-300 font-light">
        <li className="flex items-start gap-2">
          <span className="text-brand-gold mt-0.5" aria-hidden="true">✦</span>
          <span>
            <strong className="text-white font-medium">Amplifiers:</strong> High-headroom power
            amps with zero distortion.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-brand-gold mt-0.5" aria-hidden="true">✦</span>
          <span>
            <strong className="text-white font-medium">Guitar Rigs:</strong> Custom heads/cabs for
            rich rhythm &amp; lead tones.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-brand-gold mt-0.5" aria-hidden="true">✦</span>
          <span>
            <strong className="text-white font-medium">Stage Lighting:</strong> Intelligent
            lighting synchronized to the music.
          </span>
        </li>
      </ul>
    ),
  },
];

export default function Soundgear() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="soundgear"
      className="relative w-full bg-brand-bg py-24 md:py-32 px-6 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] ambient-glow-subtle rounded-full pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <m.img
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            src={soundgearLogo}
            alt="Memory Soundgear Logo"
            width="670"
            height="200"
            loading="lazy"
            decoding="async"
            className="h-16 md:h-24 w-auto object-contain mb-8"
          />

          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-6">
              The Heartbeat of <br className="md:hidden" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-brand-goldLight">
                Our Sound.
              </span>
            </h2>
            <p className="font-sans text-gray-300 font-light text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
              Soundgear is the dedicated audio and visual infrastructure of Memory SL. Available
              island-wide, it’s the full professional setup we trust for every performance.
              Featuring JBL VRX arrays, Soundcraft mixing, and high-end staging, Soundgear ensures
              every beat hits with absolute clarity and cinematic power.
            </p>
          </m.div>
        </div>

        {/* Cinematic Main Photo */}
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full aspect-video md:aspect-[21/9] rounded overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-white/5 bg-zinc-900 group"
        >
          <img
            src={soundgearPhoto}
            alt="Memory Soundgear full stage audio and lighting setup"
            width="1600"
            height="900"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-[filter] duration-700"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-80 pointer-events-none"
          />
        </m.div>

        {/* Actions: Toggle Specs + Inquire */}
        <div className="flex flex-wrap justify-center gap-4 mt-12">
          <LuxuryButton
            variant="outline"
            size="md"
            aria-expanded={expanded}
            aria-controls="soundgear-specs"
            onClick={() => setExpanded((prev) => !prev)}
            rightIcon={
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform duration-500 ${
                  expanded ? "rotate-180" : "group-hover:translate-y-0.5"
                }`}
              />
            }
          >
            {expanded ? "Close Tech Specs" : "Explore Technical Specs"}
          </LuxuryButton>

          <LuxuryButton
            href={siteConfig.soundgear.bookWhatsapp}
            variant="outlineGold"
            size="md"
            leftIcon={<WhatsappIcon className="w-4 h-4" />}
          >
            Inquire Rental
          </LuxuryButton>
        </div>

        {/* Expanded Tech Specs Grid */}
        <AnimatePresence>
          {expanded && (
            <m.div
              id="soundgear-specs"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 pt-4">
                {gearList.map((gear, index) => (
                  <m.div
                    key={gear.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="group relative bg-brand-surface rounded overflow-hidden border border-white/5 hover:border-brand-gold/30 transition-colors duration-500"
                  >
                    <div className="w-full aspect-[4/3] overflow-hidden bg-zinc-900">
                      <img
                        src={gear.image}
                        alt={gear.name}
                        width={gear.width}
                        height={gear.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-[transform,filter] duration-700 ease-out"
                      />
                    </div>

                    <div className="p-6 md:p-8">
                      <h3 className="font-display text-xl font-bold text-white mb-4 leading-tight group-hover:text-brand-gold transition-colors duration-300">
                        {gear.name}
                      </h3>
                      <div className="font-sans text-xs text-gray-300 font-light leading-relaxed">
                        {gear.description}
                      </div>
                    </div>
                  </m.div>
                ))}
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
