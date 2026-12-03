import { Component } from "react";
import { siteConfig } from "../data/siteConfig";
import LuxuryButton from "./LuxuryButton";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-brand-bg text-white flex flex-col items-center justify-center px-6 text-center">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-brand-gold mb-4">
            Memory SL
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight mb-4">
            Something went wrong.
          </h1>
          <p className="font-sans text-sm text-gray-400 max-w-md mb-8">
            Please refresh the page, or reach out to us directly on WhatsApp for bookings.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <LuxuryButton variant="outline" size="sm" onClick={() => window.location.reload()}>
              Reload Page
            </LuxuryButton>
            <LuxuryButton href={siteConfig.band.bookWhatsapp} variant="outlineGold" size="sm">
              WhatsApp Band
            </LuxuryButton>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
