import { useState } from "react";
import SectionHeader from "./SectionHeader";

import weddingImg from "../images/wedding.webp";
import concertImg from "../images/concert.webp";
import nyeImg from "../images/nye.webp";
import corporateImg from "../images/corporate.webp";
import pubImg from "../images/pub.webp";

const EVENTS = [
  {
    id: "01",
    title: "Weddings",
    subtitle: "The Perfect Soundtrack",
    highlights: ["Kandy", "Colombo", "Kurunegala", "Kegalle", "Southern Region"],
    description:
      "One of the most successful wedding bands in Kandy, Memory SL has built a highly trusted client base extending across Colombo, Kurunegala, Kegalle, and the Southern region. With a perfect blend of emotion, high energy, and pure elegance, we turn your special day into an unforgettable celebration filled with joy and lifelong memories.",
    image: weddingImg,
    width: 1200,
    height: 821,
  },
  {
    id: "02",
    title: "Concerts & Festivals",
    subtitle: "High-Voltage Arenas",
    highlights: ["Outdoor Stages", "Major Festivals", "Food Fairs"],
    description:
      "From massive outdoor stages to intimate indoor venues, Memory SL delivers high-octane live performances that captivate audiences. We have powered major festivals, food fairs, and large-scale concerts with electrifying sets that keep the crowd engaged and moving from the very first beat to the final encore.",
    image: concertImg,
    width: 1600,
    height: 1064,
  },
  {
    id: "03",
    title: "Festive Galas & NYE",
    subtitle: "Iconic Celebrations",
    highlights: ["Cinnamon Citadel Kandy", "Christmas Eve", "New Year’s Eve"],
    description:
      "Memory SL has become the signature sound for elite seasonal celebrations. For consecutive festive seasons, we have headlined the spectacular Christmas Eve and New Year’s Eve galas at the prestigious Cinnamon Citadel Kandy. We deliver premium, curated live entertainment that matches the grandeur and luxury of these iconic nights.",
    image: nyeImg,
    width: 1200,
    height: 800,
  },
  {
    id: "04",
    title: "Corporate Events",
    subtitle: "Professional Excellence",
    highlights: ["Daraz", "MAS Holdings", "Annual Galas"],
    description:
      "A trusted name in the corporate entertainment space, Memory SL frequently headlines annual galas and large-scale corporate events for leading brands, including Daraz and MAS Holdings. Our performances are meticulously tailored to reflect professionalism, corporate brand identity, and exceptional production value.",
    image: corporateImg,
    width: 1200,
    height: 900,
  },
  {
    id: "05",
    title: "Pubs & Lounges",
    subtitle: "The Colombo Nightlife",
    highlights: ["Port View Restaurant", "The Joint Pub", "Colombo Residencies"],
    description:
      "Memory SL brings an electrifying yet intimate vibe to some of Colombo's most famous nightlife spots. You can catch our recent live sets at premier venues like Port View Restaurant and The Joint Pub. As we continue to expand our footprint in the city's live music scene, we bring our signature sound to elite pubs, lounges, and residencies.",
    image: pubImg,
    width: 1200,
    height: 800,
  },
];

function Highlights({ items }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
      {items.map((item) => (
        <li key={item} className="font-sans text-sm text-brand-gold">
          {item}
        </li>
      ))}
    </ul>
  );
}

// Desktop: five photographs side by side. The one you point at opens up.
function Panel({ event, isActive, onSelect }) {
  return (
    <li
      className={`relative min-w-0 basis-0 overflow-hidden border-r border-black/60 last:border-r-0 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none ${
        isActive ? "grow-[6]" : "grow-[1]"
      }`}
      onMouseEnter={() => onSelect(event.id)}
    >
      <img
        src={event.image}
        alt={`${event.title}: Memory SL live performance`}
        width={event.width}
        height={event.height}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover transition-[filter,transform] duration-700 motion-reduce:transition-none ${
          isActive
            ? "scale-100 brightness-100"
            : "scale-105 brightness-[0.45] grayscale-[0.4]"
        }`}
      />

      {/* Shade so the text always reads */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-700 ${
          isActive ? "opacity-100" : "opacity-60"
        }`}
      />

      {/* Whole panel is one button, so keyboard and screen readers get it too */}
      <button
        type="button"
        aria-expanded={isActive}
        aria-label={event.title}
        onClick={() => onSelect(event.id)}
        onFocus={() => onSelect(event.id)}
        className="absolute inset-0 z-10 h-full w-full cursor-pointer focus-visible:outline-offset-[-3px]"
      />

      {/* Collapsed: the name, running up the side */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 rotate-180 font-display text-xl font-semibold text-white whitespace-nowrap [writing-mode:vertical-rl] transition-opacity duration-300 ${
          isActive ? "opacity-0" : "opacity-90 delay-300"
        }`}
      >
        {event.title}
      </span>

      {/* Open: fixed width, so the text never re-wraps while the panel moves */}
      <div
        className={`pointer-events-none absolute bottom-0 left-0 z-20 w-[26rem] xl:w-[31rem] p-8 xl:p-10 transition-[opacity,transform] duration-500 motion-reduce:transition-none ${
          isActive
            ? "translate-y-0 opacity-100 delay-300"
            : "translate-y-3 opacity-0"
        }`}
      >
        <span className="mb-4 block h-px w-12 bg-brand-gold" aria-hidden="true" />
        <p className="font-sans text-sm italic text-brand-gold">
          {event.subtitle}
        </p>
        <h3 className="mt-1 font-display text-4xl xl:text-5xl font-bold leading-[1.05] text-white">
          {event.title}
        </h3>
        <p className="mt-4 font-sans text-sm font-light leading-relaxed text-gray-200">
          {event.description}
        </p>
        <div className="mt-5">
          <Highlights items={event.highlights} />
        </div>
      </div>
    </li>
  );
}

// Mobile and tablet: simple stacked cards.
function Card({ event }) {
  return (
    <li>
      <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-950">
        <img
          src={event.image}
          alt={`${event.title}: Memory SL live performance`}
          width={event.width}
          height={event.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="mt-5 border-l border-brand-gold pl-5">
        <p className="font-sans text-sm italic text-brand-gold">
          {event.subtitle}
        </p>
        <h3 className="mt-1 font-display text-3xl font-bold leading-tight text-white">
          {event.title}
        </h3>
        <p className="mt-3 font-sans text-sm font-light leading-relaxed text-gray-300 sm:text-base">
          {event.description}
        </p>
        <div className="mt-4">
          <Highlights items={event.highlights} />
        </div>
      </div>
    </li>
  );
}

export default function Events() {
  const [activeId, setActiveId] = useState(EVENTS[0].id);

  return (
    <section
      id="events"
      className="relative w-full overflow-hidden bg-brand-bg py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[960px] -translate-x-1/2 -translate-y-1/2 ambient-glow-subtle"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <SectionHeader
          eyebrow="What We Do"
          title="Experiences"
          accent="We Create."
          breakAccentOnMobile
          className="mb-12 md:mb-16"
        />

        {/* Desktop */}
        <ul className="hidden h-[34rem] xl:h-[38rem] w-full lg:flex">
          {EVENTS.map((event) => (
            <Panel
              key={event.id}
              event={event}
              isActive={activeId === event.id}
              onSelect={setActiveId}
            />
          ))}
        </ul>

        {/* Mobile & tablet */}
        <ul className="mx-auto max-w-2xl space-y-14 lg:hidden">
          {EVENTS.map((event) => (
            <Card key={event.id} event={event} />
          ))}
        </ul>
      </div>
    </section>
  );
}