import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
  TiktokIcon,
  WhatsappIcon,
  DownloadIcon,
} from "./Icons";
import LuxuryButton from "./LuxuryButton";
import { siteConfig, BAND_PHONE, SOUNDGEAR_PHONE } from "../data/siteConfig";
import memoryLogo from "../images/logo.webp";
import soundgearLogo from "../images/soundgear-logo.webp";

export default function Contact() {
  return (
    <footer
      id="contact"
      className="relative w-full text-white pt-14 md:pt-20 pb-8 cv-auto"
    >
      {/* Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] ambient-glow pointer-events-none z-0"
      />

      {/* Giant Background Watermark */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center pointer-events-none select-none z-0 overflow-hidden"
      >
        <span className="font-display text-[28vw] md:text-[21vw] font-black text-white/[0.02] tracking-tighter leading-none">
          MEMORY
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Eyebrow & Main CTA Header */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-20">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-[2px] bg-brand-gold" />
            <span className="font-sans text-brand-gold text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase">
              Get in Touch
            </span>
            <div className="w-8 h-[2px] bg-brand-gold" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight">
            Make a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-brand-goldLight">
              Memory.
            </span>
          </h2>
          <p className="mt-4 font-sans text-[11px] sm:text-xs text-gray-400 uppercase tracking-[0.2em]">
            Based in Kandy &bull; Performing Island-Wide Across Sri Lanka
          </p>
        </div>

        {/* Two-Column Mirrored Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-0 mb-14 md:mb-24">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/10 -translate-x-1/2"
          />

          {/* COLUMN 1: MEMORY SL */}
          <div className="flex flex-col items-center md:items-end text-center md:text-right md:pr-16 lg:pr-24">
            <img
              src={memoryLogo}
              alt="Memory SL Logo"
              width="600"
              height="200"
              loading="lazy"
              decoding="async"
              className="h-12 md:h-16 w-auto object-contain mb-6 opacity-90"
            />

            <LuxuryButton
              href={siteConfig.band.bookWhatsapp}
              variant="outline"
              size="sm"
              reverseOnDesktop
              leftIcon={
                <WhatsappIcon className="w-4 h-4 text-[#25D366] group-hover:text-black transition-colors duration-300" />
              }
              className="mb-3"
            >
              Message Band
            </LuxuryButton>

            <a
              href={`tel:+${BAND_PHONE}`}
              className="font-sans text-xs text-gray-400 hover:text-brand-gold tracking-widest transition-colors mb-7"
            >
              {siteConfig.band.phoneDisplay}
            </a>

            <div className="flex flex-col items-center md:items-end gap-4 font-sans text-xs sm:text-sm text-gray-300 font-light tracking-wide">
              <a
                href={siteConfig.band.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center md:flex-row-reverse gap-4 hover:text-brand-gold transition-colors duration-300"
              >
                <FacebookIcon className="w-[18px] h-[18px]" />
                <span>Facebook</span>
              </a>
              <a
                href={siteConfig.band.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center md:flex-row-reverse gap-4 hover:text-brand-gold transition-colors duration-300"
              >
                <InstagramIcon className="w-[18px] h-[18px]" />
                <span>Instagram</span>
              </a>
              <a
                href={siteConfig.band.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center md:flex-row-reverse gap-4 hover:text-brand-gold transition-colors duration-300"
              >
                <YoutubeIcon className="w-[18px] h-[18px]" />
                <span>YouTube</span>
              </a>
              <a
                href={siteConfig.band.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center md:flex-row-reverse gap-4 hover:text-brand-gold transition-colors duration-300"
              >
                <TiktokIcon className="w-[18px] h-[18px]" />
                <span>TikTok</span>
              </a>
            </div>
          </div>

          {/* COLUMN 2: SOUNDGEAR */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left md:pl-16 lg:pl-24">
            <img
              src={soundgearLogo}
              alt="Memory Soundgear Logo"
              width="670"
              height="200"
              loading="lazy"
              decoding="async"
              className="h-14 md:h-16 w-auto object-contain mb-6 opacity-90"
            />

            <LuxuryButton
              href={siteConfig.soundgear.bookWhatsapp}
              variant="outline"
              size="sm"
              leftIcon={
                <WhatsappIcon className="w-4 h-4 text-[#25D366] group-hover:text-black transition-colors duration-300" />
              }
              className="mb-3"
            >
              Message Soundgear
            </LuxuryButton>

            <a
              href={`tel:+${SOUNDGEAR_PHONE}`}
              className="font-sans text-xs text-gray-400 hover:text-brand-gold tracking-widest transition-colors mb-7"
            >
              {siteConfig.soundgear.phoneDisplay}
            </a>

            <div className="flex flex-col items-center md:items-start gap-4 font-sans text-xs sm:text-sm text-gray-300 font-light tracking-wide">
              <a
                href={siteConfig.soundgear.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 hover:text-brand-gold transition-colors duration-300"
              >
                <FacebookIcon className="w-[18px] h-[18px]" />
                <span>Facebook</span>
              </a>
              <a
                href={siteConfig.soundgear.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 hover:text-brand-gold transition-colors duration-300"
              >
                <InstagramIcon className="w-[18px] h-[18px]" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        {/* Media Kit Download Banner */}
        <div className="flex justify-center mb-14 md:mb-24">
          <LuxuryButton
            href={siteConfig.resources.mediaKitFolder}
            variant="outlineGold"
            size="md"
            rightIcon={
              <DownloadIcon className="w-4 h-4 transition-transform duration-500 group-hover:translate-y-0.5" />
            }
          >
            Download Media Kit
          </LuxuryButton>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/10 font-sans text-[11px] uppercase tracking-widest text-gray-400">
          <p>&copy; {new Date().getFullYear()} Memory SL. All rights reserved.</p>

          <a
            href="https://www.dollyva.com"
            target="_blank"
            rel="noopener noreferrer"
            className="dollyva-credit flex items-center gap-2 text-gray-400"
          >
            <span>Powered by</span>
            <span className="relative inline-flex items-baseline font-bold text-gray-200">
              <span className="sr-only">Dollyva</span>
              <span aria-hidden="true" className="inline-flex">
                {"Dollyva".split("").map((char, index) => (
                  <span
                    key={`${char}-${index}`}
                    className="dollyva-letter"
                    style={{ "--i": index }}
                  >
                    {char}
                  </span>
                ))}
              </span>
              <span
                aria-hidden="true"
                className="dollyva-underline pointer-events-none absolute left-0 right-[0.1em] -bottom-1 h-[1px] bg-gradient-to-r from-brand-gold via-brand-goldLight to-brand-gold"
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
