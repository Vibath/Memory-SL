import { lazy, Suspense, useEffect } from "react";
import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import { initSmoothScroll } from "./lib/smoothScroll";

import ErrorBoundary from "./components/ErrorBoundary";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";

const loadMembers = () => import("./components/Members");
const loadEvents = () => import("./components/Events");
const loadWeddingPackages = () => import("./components/WeddingPackages");
const loadProjects = () => import("./components/Projects");
const loadSoundgear = () => import("./components/Soundgear");
const loadClients = () => import("./components/Clients");
const loadContact = () => import("./components/Contact");
const loadBackToTop = () => import("./components/BackToTop");

const Members = lazy(loadMembers);
const Events = lazy(loadEvents);
const WeddingPackages = lazy(loadWeddingPackages);
const Projects = lazy(loadProjects);
const Soundgear = lazy(loadSoundgear);
const Clients = lazy(loadClients);
const Contact = lazy(loadContact);
const BackToTop = lazy(loadBackToTop);

function SectionFallback({ id, heightClass = "min-h-[600px]" }) {
  return <div id={id} className={`${heightClass} bg-brand-bg`} aria-hidden="true" />;
}

export default function App() {
  // Initialize Lenis smooth inertia scrolling (auto-disabled for prefers-reduced-motion)
  useEffect(() => initSmoothScroll(), []);

  // Prefetch below-the-fold chunks during browser idle time so anchor navigation is instant
  useEffect(() => {
    const prefetch = () => {
      loadMembers();
      loadEvents();
      loadWeddingPackages();
      loadProjects();
      loadSoundgear();
      loadClients();
      loadContact();
      loadBackToTop();
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(prefetch, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(prefetch, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation} strict>
          <div className="bg-brand-bg min-h-screen overflow-x-clip text-white selection:bg-brand-gold selection:text-black">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded focus:bg-brand-gold focus:text-black focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest"
            >
              Skip to main content
            </a>

            <Navbar />

            <main id="main-content">
              <Hero />
              <About />

              <Suspense fallback={<SectionFallback id="members" heightClass="min-h-[760px]" />}>
                <Members />
              </Suspense>

              <Suspense fallback={<SectionFallback id="events" heightClass="min-h-[640px]" />}>
                <Events />
              </Suspense>

              <Suspense fallback={<SectionFallback id="wedding-packages" heightClass="min-h-[420px]" />}>
                <WeddingPackages />
              </Suspense>

              <Suspense fallback={<SectionFallback id="projects" heightClass="min-h-[820px]" />}>
                <Projects />
              </Suspense>

              <Suspense fallback={<SectionFallback id="soundgear" heightClass="min-h-[680px]" />}>
                <Soundgear />
              </Suspense>

              <Suspense fallback={<SectionFallback id="clients" heightClass="min-h-[340px]" />}>
                <Clients />
              </Suspense>
            </main>

            <Suspense fallback={<SectionFallback id="contact" heightClass="min-h-[620px]" />}>
              <Contact />
            </Suspense>

            <Suspense fallback={null}>
              <BackToTop />
            </Suspense>
          </div>
        </LazyMotion>
      </MotionConfig>
    </ErrorBoundary>
  );
}
