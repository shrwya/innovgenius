import React from 'react';
import '../styles/globals.css';
import '../styles/landing.css';
import ProgressBar from '../components/ProgressBar';
import TrustBadges from '../components/TrustBadges';

export default function LandingPage({ onStart }) {
  return (
    <div className="landing page">
      {/* Background */}
      <div className="landing__grid" />
      <div className="orb landing__orb-1" />
      <div className="orb landing__orb-2" />

      {/* Nav */}
      <nav className="landing__nav">
        <div className="landing__logo">
          <div className="landing__logo-mark">N</div>
          <span className="landing__logo-name">NovaPay</span>
        </div>
        <a href="#" className="landing__nav-link">Already have an account? Sign in</a>
      </nav>

      {/* Hero */}
      <main className="landing__hero">
        {/* Eyebrow */}
        <div className="landing__eyebrow animate-fade-up">
          <div className="landing__eyebrow-dot" />
          Open your account in minutes
        </div>

        {/* Headline */}
        <h1 className="landing__headline animate-fade-up delay-1">
          Banking that feels like it was built <em>for you</em>
        </h1>

        {/* Sub */}
        <p className="landing__sub animate-fade-up delay-2">
          Simple, secure, and smart onboarding. Your new account is just a few steps away.
        </p>

        {/* CTA cluster */}
        <div className="landing__cta-cluster">
          <button className="btn-primary" onClick={onStart}>
            Start Application
            <svg className="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
          <div className="landing__time-hint">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            Estimated time: 5 minutes
          </div>
        </div>

        {/* Progress preview */}
        <ProgressBar variant="preview" />

        {/* Trust badges */}
        <TrustBadges />
      </main>

      <footer className="landing__footer">
        © 2024 NovaPay Financial Services Ltd. · Privacy Policy · Terms of Service
      </footer>
    </div>
  );
}
