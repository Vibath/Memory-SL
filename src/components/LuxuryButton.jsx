const SIZE_CLASSES = {
  sm: "px-5 py-2.5 text-[11px] tracking-[0.22em]",
  md: "px-7 md:px-8 py-3.5 md:py-4 text-[11px] sm:text-xs tracking-[0.2em]",
  lg: "px-8 py-4 sm:px-10 sm:py-5 text-[11px] sm:text-xs tracking-[0.2em]",
};

const VARIANT_CONFIG = {
  outline: {
    base: "text-white border border-white/25 bg-black/25 backdrop-blur-sm hover:border-brand-gold hover:shadow-[0_0_24px_rgba(212,163,115,0.4)]",
    waveBg: "bg-brand-gold",
    sheen: "via-white/55",
    hoverText: "text-black",
    reducedHoverText: "motion-reduce:group-hover:text-black",
    iconColor: "text-white group-hover:text-black",
  },
  outlineGold: {
    base: "text-brand-gold border border-brand-gold/50 bg-black/20 backdrop-blur-sm hover:border-brand-gold hover:shadow-[0_0_24px_rgba(212,163,115,0.45)]",
    waveBg: "bg-brand-gold",
    sheen: "via-white/55",
    hoverText: "text-black",
    reducedHoverText: "motion-reduce:group-hover:text-black",
    iconColor: "text-brand-gold group-hover:text-black",
  },
  solid: {
    base: "text-black bg-brand-gold border border-brand-gold hover:border-white/50 hover:shadow-[0_0_24px_rgba(212,163,115,0.45)]",
    waveBg: "bg-brand-bg",
    sheen: "via-brand-gold/45",
    hoverText: "text-white",
    reducedHoverText: "motion-reduce:group-hover:text-white",
    iconColor: "text-black group-hover:text-white",
  },
};

export default function LuxuryButton({
  children,
  href,
  external = true,
  variant = "outline",
  size = "md",
  leftIcon = null,
  rightIcon = null,
  dot = false,
  reverseOnDesktop = false,
  className = "",
  type = "button",
  ...rest
}) {
  const v = VARIANT_CONFIG[variant] || VARIANT_CONFIG.outline;
  const s = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  const displayClass = /\bhidden\b/.test(className) ? "" : "inline-flex";
  const sharedClasses = `group relative ${displayClass} items-center justify-center overflow-hidden rounded font-sans font-semibold uppercase transition-[border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] active:scale-95 ${s} ${v.base} ${className}`;

  const content = (
    <>
      {/* Liquid Wave Fill */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 ${v.waveBg} translate-y-[102%] skew-y-6 group-hover:translate-y-0 group-hover:skew-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none`}
      />

      {/* Diagonal Spotlight Sheen */}
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent ${v.sheen} to-transparent -skew-x-[25deg] -translate-x-full group-hover:translate-x-[380%] transition-transform duration-700 delay-75 ease-out pointer-events-none motion-reduce:hidden`}
      />

      {/* Foreground Content + Kinetic Vertical Text Roll */}
      <span
        className={`relative z-10 inline-flex items-center gap-2.5 leading-none py-0.5 ${
          reverseOnDesktop ? "md:flex-row-reverse" : ""
        }`}
      >
        {dot && (
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-brand-gold group-hover:bg-black transition-colors duration-300"
          />
        )}

        {leftIcon && (
          <span
            className={`inline-flex shrink-0 transition-[color,transform] duration-300 group-hover:scale-110 ${v.iconColor}`}
          >
            {leftIcon}
          </span>
        )}

        <span className="relative block overflow-hidden">
          <span
            className={`block transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-full motion-reduce:transform-none ${v.reducedHoverText}`}
          >
            {children}
          </span>
          <span
            aria-hidden="true"
            className={`absolute inset-0 block ${v.hoverText} translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0 motion-reduce:hidden`}
          >
            {children}
          </span>
        </span>

        {rightIcon && (
          <span
            className={`inline-flex shrink-0 transition-[color,transform] duration-300 ${v.iconColor}`}
          >
            {rightIcon}
          </span>
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={sharedClasses}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={sharedClasses} {...rest}>
      {content}
    </button>
  );
}
