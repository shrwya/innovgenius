// pages/AccountTypePage.jsx
import React, { useState, useEffect } from 'react';
import '../styles/globals.css';
import '../styles/account-type.css';
import AccountCard from '../components/AccountCard';
import ProgressBar from '../components/ProgressBar';
import { scoreStore } from '../utils/scoreStore';

const ACCOUNT_TYPES = [
  {
    id: 'savings',
    name: 'Savings',
    icon: '💰',
    description: 'Earn interest on your balance. Perfect for building an emergency fund or saving towards goals.',
    disabled: false
  },
  {
    id: 'current',
    name: 'Current',
    icon: '🏦',
    description: 'Unlimited transactions with no interest. Ideal for frequent day-to-day banking.',
    disabled: false
  },
  {
    id: 'student',
    name: 'Student',
    icon: '🎓',
    description: 'Zero balance requirement and waived fees for students. Learn to manage money early.',
    disabled: false
  },
  {
    id: 'business',
    name: 'Business',
    icon: '💼',
    description: 'Advanced tools for businesses — payroll, invoicing, and multi-user access.',
    disabled: true,
    comingSoon: true
  }
];

export default function AccountTypePage({ onBack, onNext }) {
  const [selected, setSelected] = useState(null);
  const [scores, setScores] = useState({ trustScore: 0, confidenceScore: 0 });

  useEffect(() => {
    // Initialize scores
    scoreStore.init();
    return scoreStore.subscribe(setScores);
  }, []);

  const handleSelect = (id) => {
    setSelected(id);
    scoreStore.setAccountType(id);
  };

  const handleNext = () => {
    if (selected) onNext(selected);
  };

  return (
    <div className="account-type page">
      {/* Background */}
      <div className="orb account-type__orb-1" />

      {/* Header */}
      <header className="account-type__header">
        <button className="account-type__back" onClick={onBack}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back
        </button>
        <ProgressBar currentStep={0} />
        <span style={{ fontSize: '13px', color: 'var(--slate-400)' }}>Step 1 of 5</span>
      </header>

      {/* Body */}
      <main className="account-type__body">
        <div className="account-type__heading animate-fade-up">
          <h1 className="account-type__title">Which account suits you?</h1>
          <p className="account-type__desc">Choose the type that best fits your financial needs.</p>
        </div>

        {/* Cards */}
        <div className="account-type__grid" role="radiogroup" aria-label="Account type">
          {ACCOUNT_TYPES.map((acct, i) => (
            <AccountCard
              key={acct.id}
              {...acct}
              selected={selected === acct.id}
              onClick={handleSelect}
              animDelay={0.1 + i * 0.08}
            />
          ))}
        </div>

        {/* Score display — shows after selection */}
        {selected && (
          <div className="account-type__score-init">
            <div className="score-pill">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Trust Score
              <span className="score-pill__value">{scores.trustScore}</span>
            </div>
            <div className="score-pill">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
              Confidence
              <span className="score-pill__value">{scores.confidenceScore}</span>
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="account-type__cta">
          <button
            className="btn-primary"
            onClick={handleNext}
            disabled={!selected}
            style={{
              opacity: selected ? 1 : 0.4,
              cursor: selected ? 'pointer' : 'not-allowed'
            }}
          >
            Continue
            <svg className="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </main>
    </div>
  );
}