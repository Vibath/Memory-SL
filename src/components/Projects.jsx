import { useState, useEffect, useRef } from "react";
import { m, AnimatePresence } from "framer-motion";
import SectionHeader from "./SectionHeader";
import LuxuryButton from "./LuxuryButton";
import { YoutubeIcon, FacebookIcon, PlayIcon, CloseIcon, ExternalLinkIcon } from "./Icons";
import { siteConfig } from "../data/siteConfig";
import { lockScroll, unlockScroll } from "../lib/smoothScroll";

import memoryLossImage from "../images/memoryloss.webp";
import memoryStreetThumb from "../images/memory-street-thumb.webp";

const projects = [
  {
    id: "memory-on-street",
    title: "Memory On Street",
    subtitle: "Street Concert Series",
    description:
      "Memory On Street is a signature street pocket concert series fully organized by us. It’s completely free and open to anyone. Minimal setup, pure vibe — successfully held in Sahas Uyana Kandy, Prison Park, Kurunegala Lake Round, Ampara Town, and Gampola Town.",
    image: memoryStreetThumb,
    alt: "Memory On Street free live music concert by Memory SL in Kandy, Sri Lanka",
    width: 1200,
    height: 675,
    platform: "youtube",
    ctaLabel: "Watch on YouTube",
    url: siteConfig.resources.memoryOnStreetPlaylistUrl,
    embedPlaylistId: siteConfig.resources.memoryOnStreetPlaylistId,
  },
  {
    id: "memoryloss-episodes",
    title: "MemoryLoss Episodes",
    subtitle: "Short-Form Covers",
    description:
      "A fast-paced, high-quality video series of one-minute covers featuring unique visual aesthetics and tight studio production. Created exclusively for Reels and TikTok to deliver our signature sound in bite-sized, cinematic episodes.",
    image: memoryLossImage,
    alt: "MemoryLoss Episodes short-form live music covers by Memory SL Sri Lanka",
    width: 516,
    height: 620,
    platform: "facebook",
    ctaLabel: "Watch on Facebook",
    url: siteConfig.band.facebook,
    embedPlaylistId: null,
  },
];

export default function Projects() {
  const [activeVideo, setActiveVideo] = useState(null);
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(null);
  const modalRef = useRef(null);

  const openVideo = (project, e) => {
    triggerRef.current = e.currentTarget;
    setActiveVideo(project);
  };

  useEffect(() => {
    if (!activeVideo) return undefined;

    lockScroll();
    closeButtonRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveVideo(null);
        return;
      }
      if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [activeVideo]);

  return (
    <section
      id="projects"
      className="relative w-full py-14 md:py-24 cv-auto"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-0 w-[800px] h-[600px] ambient-glow-subtle pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionHeader
          eyebrow="Digital & Live"
          title="Original"
          accent="Productions."
          titleClassName="text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
          breakAccentOnMobile
          className="mb-12 md:mb-20"
        />

        <div className="flex flex-col space-y-16 md:space-y-24">
          {projects.map((project, i) => {
            const isEven = i % 2 === 0;
            const PlatformIcon = project.platform === "youtube" ? YoutubeIcon : FacebookIcon;

            const mediaCard = (
              <div className="relative z-10 w-full aspect-video rounded overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-white/5 bg-zinc-900">
                <img
                  src={project.image}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-[transform,filter] duration-700 ease-out"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/40 group-hover:bg-black/15 transition-colors duration-500"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-black/55 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 group-hover:border-brand-gold/60 transition-[transform,border-color] duration-500 shadow-xl">
                    <PlayIcon className="w-6 h-6 sm:w-8 sm:h-8 text-white group-hover:text-brand-gold transition-colors ml-1" />
                  </div>
                </div>
              </div>
            );

            return (
              <m.article
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className={`flex flex-col gap-10 md:gap-16 lg:gap-20 items-center ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Thumbnail: opens click-to-load YouTube preview if embeddable, otherwise links out */}
                {project.embedPlaylistId ? (
                  <button
                    type="button"
                    onClick={(e) => openVideo(project, e)}
                    aria-label={`Play ${project.title} video preview`}
                    className="w-full md:w-1/2 relative group block text-left cursor-pointer"
                  >
                    {mediaCard}
                  </button>
                ) : (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.ctaLabel} — ${project.title}`}
                    className="w-full md:w-1/2 relative group block"
                  >
                    {mediaCard}
                  </a>
                )}

                {/* Text Block */}
                <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left">
                  <p className="font-sans text-brand-gold text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase mb-3">
                    {project.subtitle}
                  </p>

                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 uppercase tracking-wide">
                    {project.title}
                  </h3>

                  <p className="font-sans text-gray-300 font-light text-sm sm:text-base leading-relaxed max-w-lg mb-8 mx-auto md:mx-0">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                    {project.embedPlaylistId && (
                      <LuxuryButton
                        variant="outlineGold"
                        size="sm"
                        onClick={(e) => openVideo(project, e)}
                        leftIcon={<PlayIcon className="w-4 h-4" />}
                      >
                        Play Preview
                      </LuxuryButton>
                    )}

                    <LuxuryButton
                      href={project.url}
                      variant="outline"
                      size="sm"
                      aria-label={`${project.ctaLabel} — ${project.title}`}
                      leftIcon={<PlatformIcon className="w-4 h-4" />}
                    >
                      {project.ctaLabel}
                    </LuxuryButton>
                  </div>
                </div>
              </m.article>
            );
          })}
        </div>
      </div>

      {/* Click-to-Load YouTube Lite Modal (zero iframe cost until clicked) */}
      <AnimatePresence>
        {activeVideo && (
          <m.div
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`${activeVideo.title} video player`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-[150] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <m.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-brand-surface border border-white/10 rounded overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-brand-gold">
                    {activeVideo.subtitle}
                  </p>
                  <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
                    {activeVideo.title}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <LuxuryButton
                    href={activeVideo.url}
                    variant="outline"
                    size="sm"
                    className="hidden sm:inline-flex"
                    rightIcon={<ExternalLinkIcon className="w-3 h-3" />}
                  >
                    YouTube
                  </LuxuryButton>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setActiveVideo(null)}
                    aria-label="Close video player"
                    className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <CloseIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="relative w-full aspect-video bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/videoseries?list=${activeVideo.embedPlaylistId}&autoplay=1`}
                  title={activeVideo.title}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
