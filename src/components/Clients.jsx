import { useEffect, useRef, useState } from "react";
import {
  m,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import SectionHeader from "./SectionHeader";

import Citadel from "../images/clients/citadel.webp";
import EarlsRegency from "../images/clients/earls-regency.webp";
import Daraz from "../images/clients/daraz.webp";
import Mas from "../images/clients/mas.webp";
import Victoria from "../images/clients/victoria.webp";
import Randles from "../images/clients/randles.webp";
import FabCeylon from "../images/clients/fab-ceylon.webp";
import PortView from "../images/clients/port-view.webp";
import Joint from "../images/clients/joint.webp";
import Covalent from "../images/clients/covalent.webp";
import Ctc from "../images/clients/ctc.webp";
import TheLongBar from "../images/clients/the-long-bar.webp";

const clients = [
  { name: "Cinnamon Citadel", logo: Citadel, width: 161, height: 160 },
  { name: "Earl's Regency", logo: EarlsRegency, width: 160, height: 160 },
  { name: "Daraz", logo: Daraz, width: 122, height: 160 },
  { name: "MAS Holdings", logo: Mas, width: 320, height: 122 },
  { name: "Ceylon Tobacco Company", logo: Ctc, width: 308, height: 145 },
  { name: "Victoria Golf Resort", logo: Victoria, width: 161, height: 160 },
  { name: "Randles Pavilion", logo: Randles, width: 160, height: 160 },
  { name: "Fab Ceylon", logo: FabCeylon, width: 160, height: 160 },
  { name: "Port View Restaurant", logo: PortView, width: 160, height: 160 },
  { name: "The Joint Pub", logo: Joint, width: 160, height: 160 },
  { name: "The Long Bar", logo: TheLongBar, width: 312, height: 102 },
  { name: "Covalent Systems", logo: Covalent, width: 160, height: 160 },
];

// Phones get two lanes of six; larger screens get a single lane of all twelve.
const mobileTop = clients.slice(0, 6);
const mobileBottom = clients.slice(6);

const EDGE_FADE =
  "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)";

const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

function getInitialIsDesktop() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(min-width: 768px)").matches;
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(getInitialIsDesktop);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = (e) => setIsDesktop(e.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

function Logo({ client, decorative }) {
  return (
    <li className="group flex shrink-0 flex-col items-center px-4 md:px-6">
      <div className="flex h-16 items-center justify-center md:h-24">
        <img
          src={client.logo}
          alt={decorative ? "" : client.name}
          width={client.width}
          height={client.height}
          loading="lazy"
          decoding="async"
          draggable="false"
          className="h-full w-auto max-w-[9.5rem] select-none object-contain opacity-80 transition-[opacity,transform] duration-500 ease-out md:max-w-[13rem] md:group-hover:scale-105 md:group-hover:opacity-100"
        />
      </div>
      <span
        aria-hidden="true"
        className="mt-5 whitespace-nowrap font-sans text-xs text-gray-400 transition-colors duration-300 md:mt-6 md:text-sm md:group-hover:text-brand-gold"
      >
        {client.name}
      </span>
    </li>
  );
}

function Group({ items, decorative }) {
  return (
    <ul
      className="flex shrink-0 items-start"
      aria-hidden={decorative ? "true" : undefined}
    >
      {items.map((client) => (
        <Logo key={client.name} client={client} decorative={decorative} />
      ))}
    </ul>
  );
}

// One lane. The row holds identical copies of its logos and slides left by
// exactly one copy's width before wrapping, so the loop never shows a seam.
function MarqueeRow({
  items,
  copies,
  direction,
  speed,
  hoverFactor,
  runningRef,
}) {
  const rowRef = useRef(null);
  const groupWidth = useRef(0);
  const baseX = useMotionValue(0);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const measure = () => {
      groupWidth.current = el.offsetWidth / copies;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [copies, items]);

  const x = useTransform(baseX, (v) => {
    const w = groupWidth.current;
    return w > 0 ? `${wrap(-w, 0, v)}px` : "0px";
  });

  useAnimationFrame((_, delta) => {
    if (!runningRef.current) return;
    const seconds = Math.min(delta, 64) / 1000;
    baseX.set(
      baseX.get() + direction * speed * seconds * hoverFactor.get()
    );
  });

  return (
    <div
      className="overflow-hidden py-3 md:py-6"
      style={{ maskImage: EDGE_FADE, WebkitMaskImage: EDGE_FADE }}
    >
      <m.div
        ref={rowRef}
        style={{ x }}
        className="flex w-max will-change-transform"
      >
        {Array.from({ length: copies }, (_, i) => (
          <Group key={i} items={items} decorative={i > 0} />
        ))}
      </m.div>
    </div>
  );
}

export default function Clients() {
  const sectionRef = useRef(null);
  const runningRef = useRef(false);
  const inView = useInView(sectionRef, { margin: "200px 0px" });

  useEffect(() => {
    const syncRunning = () => {
      runningRef.current = inView && !document.hidden;
    };
    syncRunning();
    document.addEventListener("visibilitychange", syncRunning);
    return () => document.removeEventListener("visibilitychange", syncRunning);
  }, [inView]);

  const reduced = Boolean(useReducedMotion());
  const isDesktop = useIsDesktop();

  // Hovering with a mouse eases the lane to a stop so a logo can be read.
  const hoverFactor = useSpring(1, { stiffness: 90, damping: 20 });
  const handleEnter = (e) => {
    if (e.pointerType === "mouse") hoverFactor.set(0);
  };
  const handleLeave = () => hoverFactor.set(1);

  return (
    <section
      id="clients"
      ref={sectionRef}
      className="relative w-full py-12 md:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[1000px] -translate-x-1/2 -translate-y-1/2 ambient-glow-subtle"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeader
          eyebrow="Our Network"
          title="Trusted"
          accent="By."
          accentGradient="from-brand-gold to-brand-goldLight"
          titleClassName="text-4xl md:text-5xl"
          className="mb-10 md:mb-14"
        />
      </div>

      {reduced ? (
        // Reduced motion: a still, wrapped wall of logos instead of a moving belt.
        <ul className="relative z-10 mx-auto flex max-w-6xl flex-wrap justify-center gap-y-8 px-4">
          {clients.map((client) => (
            <Logo key={client.name} client={client} />
          ))}
        </ul>
      ) : (
        <div
          onPointerEnter={handleEnter}
          onPointerLeave={handleLeave}
          className="relative z-10 border-y border-white/5"
        >
          {isDesktop ? (
            <MarqueeRow
              items={clients}
              copies={2}
              direction={-1}
              speed={45}
              hoverFactor={hoverFactor}
              runningRef={runningRef}
            />
          ) : (
            <>
              <MarqueeRow
                items={mobileTop}
                copies={2}
                direction={-1}
                speed={32}
                hoverFactor={hoverFactor}
                runningRef={runningRef}
              />
              <MarqueeRow
                items={mobileBottom}
                copies={2}
                direction={1}
                speed={26}
                hoverFactor={hoverFactor}
                runningRef={runningRef}
              />
            </>
          )}
        </div>
      )}
    </section>
  );
}