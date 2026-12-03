import { m } from "framer-motion";
import SectionHeader from "./SectionHeader";
import LuxuryButton from "./LuxuryButton";
import { ExternalLinkIcon, WhatsappIcon } from "./Icons";
import { siteConfig } from "../data/siteConfig";

const highlights = [
  "Ceremony & Reception Sets",
  "Full Live Band Lineup",
  "Soundgear & Lighting Option",
  "Kandy, Colombo & Island-Wide",
];

export default function WeddingPackages() {
  return (
    <section
      id="wedding-packages"
      className="relative w-full py-14 md:py-24 px-6 flex flex-col items-center justify-center"
    >
      {/* Lightweight Ambient Radial Glow (replaces infinite blurred GPU animation) */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] ambient-glow rounded-full pointer-events-none"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        <SectionHeader
          eyebrow="Curated Offerings"
          title="Tailored For Your"
          accent="Special Day."
          titleClassName="text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
          className="mb-6"
          breakAccentOnMobile
        />

        <m.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-sans text-gray-300 font-light text-sm sm:text-base leading-relaxed max-w-xl mb-8"
        >
          As one of the most sought-after wedding bands in Kandy and Sri Lanka, our wedding packages
          are thoughtfully curated to match your love story — from intimate ceremonies to grand
          receptions filled with soulful live music and timeless elegance.
        </m.p>

        {/* Key Offering Highlights */}
        <m.ul
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12"
        >
          {highlights.map((item) => (
            <li
              key={item}
              className="px-3.5 py-1.5 text-[11px] sm:text-xs font-sans tracking-wider uppercase text-gray-300 border border-white/10 bg-white/[0.03] rounded"
            >
              {item}
            </li>
          ))}
        </m.ul>

        {/* Actions: Brochure PDF + Direct WhatsApp Availability Check */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <LuxuryButton
            href={siteConfig.resources.weddingPackagesPdf}
            variant="outline"
            size="lg"
            rightIcon={
              <ExternalLinkIcon className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            }
          >
            View Wedding Packages
          </LuxuryButton>

          <LuxuryButton
            href={siteConfig.band.weddingWhatsapp}
            variant="solid"
            size="lg"
            leftIcon={<WhatsappIcon className="w-4 h-4" />}
          >
            Check Wedding Date
          </LuxuryButton>
        </m.div>
      </div>
    </section>
  );
}
