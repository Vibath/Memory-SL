import { m } from "framer-motion";

export default function SectionHeader({
  eyebrow,
  title,
  accent,
  accentGradient = "from-white to-white/40",
  titleClassName = "text-4xl sm:text-5xl md:text-6xl lg:text-7xl",
  className = "mb-10 md:mb-16",
  breakAccentOnMobile = false,
}) {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <m.div
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="flex items-center gap-4 mb-4"
      >
        <div className="w-8 h-[2px] bg-brand-gold" />
        <span className="font-sans text-brand-gold text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase">
          {eyebrow}
        </span>
        <div className="w-8 h-[2px] bg-brand-gold" />
      </m.div>

      <m.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className={`font-display ${titleClassName} font-black text-white uppercase tracking-tight leading-[0.95]`}
      >
        {title}{" "}
        {breakAccentOnMobile && <br className="md:hidden" />}
        <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>
          {accent}
        </span>
      </m.h2>
    </div>
  );
}
