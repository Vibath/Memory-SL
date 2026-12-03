let lenisInstance = null;
let lockCount = 0;
let savedOverflow = "";

export function initSmoothScroll() {
  if (typeof window === "undefined") return () => {};

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let rafId = null;
  let cancelled = false;

  const stopLenis = () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }
  };

  const startLenis = async () => {
    if (reducedMotionQuery.matches || lenisInstance || cancelled) return;

    const { default: Lenis } = await import("lenis");
    if (cancelled || reducedMotionQuery.matches || lenisInstance) return;

    lenisInstance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    });

    if (lockCount > 0) {
      lenisInstance.stop();
    }

    const raf = (time) => {
      lenisInstance?.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);
  };

  startLenis();

  const handleMotionChange = (e) => {
    if (e.matches) {
      stopLenis();
    } else {
      startLenis();
    }
  };

  reducedMotionQuery.addEventListener("change", handleMotionChange);

  return () => {
    cancelled = true;
    reducedMotionQuery.removeEventListener("change", handleMotionChange);
    stopLenis();
  };
}

export function scrollToTarget(target, options = {}) {
  if (typeof window === "undefined") return;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      duration: 1.15,
      ...options,
    });
    return;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = reduced ? "auto" : "smooth";

  if (target === 0 || target === "#home") {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const element =
    typeof target === "string" ? document.querySelector(target) : target;

  if (element) {
    element.scrollIntoView({ behavior, block: options.block || "start" });
  }
}

export function lockScroll() {
  if (typeof document === "undefined") return;
  if (lockCount === 0) {
    savedOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenisInstance?.stop();
  }
  lockCount += 1;
}

export function unlockScroll() {
  if (typeof document === "undefined" || lockCount === 0) return;
  lockCount -= 1;
  if (lockCount === 0) {
    document.body.style.overflow = savedOverflow;
    lenisInstance?.start();
  }
}
