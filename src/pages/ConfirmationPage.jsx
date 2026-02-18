// pages/ConfirmationPage.jsx
import React, { useState } from 'react';
import '../styles/globals.css';
import '../styles/personal-info.css';
import '../styles/confirmation.css';
import ProgressBar from '../components/ProgressBar';

const SIDEBAR_STEPS = [
  { label: 'Account Type',  hint: 'Completed',   done: true,  active: false },
  { label: 'Personal Info', hint: 'Completed',   done: true,  active: false },
  { label: 'Documents',     hint: 'Completed',   done: true,  active: false },
  { label: 'Verification',  hint: 'Completed',   done: true,  active: false },
  { label: 'Confirm',       hint: 'Final step',  done: false, active: true  }
];

// Mock data — in a real app this would come from global state / props
const MOCK_SUMMARY = {
  accountType: 'Savings Account',
  personal: {
    'Full Name':      'Albert Einstein',
    'Date of Birth':  '14 March 1879',
    'PAN / Aadhaar':  'ABCDE1234F',
    'Phone':          '+91 98765-43210',
    'Email':          'albert@example.com',
  },
  address: {
    'Address':        '112 Mercer Street, Princeton, NJ',
    'PIN Code':       '400001',
  },
  documents: [
    { label: 'PAN Card',           status: 'Uploaded ✓' },
    { label: 'Aadhaar Front',      status: 'Uploaded ✓' },
    { label: 'Aadhaar Back',       status: 'Uploaded ✓' },
  ],
  verification: {
    'OTP':     'Verified ✓',
    'Selfie':  'Liveness Passed ✓',
  }
};

export default function ConfirmationPage({ onBack, accountType }) {
  const [agreed, setAgreed]       = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);

  const handleSubmit = () => {
    if (!agreed) return;
    setLoading(true);
    // Mock API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 2000);
  };

  // ── Success screen ──
  if (submitted) {
    return (
      <div className="success-screen page">
        <div className="success-screen__card">
          <div className="success-screen__icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <h1 className="success-screen__title">Application Submitted!</h1>
          <p className="success-screen__sub">
            Your account opening request has been received. We'll review your details and send a confirmation to your registered email within <strong>24–48 hours</strong>.
          </p>
          <div className="success-screen__ref">
            Reference No: <span>NP-{Math.random().toString(36).slice(2,10).toUpperCase()}</span>
          </div>
          <div className="success-screen__steps">
            <div className="success-next-step">
              <div className="success-next-step__num">1</div>
              <div>
                <div className="success-next-step__title">Check your email</div>
                <div className="success-next-step__hint">A confirmation with next steps has been sent.</div>
              </div>
            </div>
            <div className="success-next-step">
              <div className="success-next-step__num">2</div>
              <div>
                <div className="success-next-step__title">Document review</div>
                <div className="success-next-step__hint">Our team verifies your submitted documents.</div>
              </div>
            </div>
            <div className="success-next-step">
              <div className="success-next-step__num">3</div>
              <div>
                <div className="success-next-step__title">Account activated</div>
                <div className="success-next-step__hint">Your NovaPay account goes live within 48 hours.</div>
              </div>
            </div>
          </div>
          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => window.location.reload()}>
            Back to Home
          </button>
        </div>
        {/* Background orbs */}
        <div className="orb" style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(37,99,255,0.4) 0%, transparent 70%)', top: -150, right: -100 }} />
        <div className="orb" style={{ width: 350, height: 350, background: 'radial-gradient(circle, rgba(0,212,180,0.3) 0%, transparent 70%)', bottom: -80, left: -80, animationDelay: '4s' }} />
      </div>
    );
  }

  return (
    <div className="personal-info page">

      {/* ── Sidebar ── */}
      <aside className="personal-info__sidebar">
        <div className="personal-info__logo">
          <div className="personal-info__logo-mark">N</div>
          <span className="personal-info__logo-name">NovaPay</span>
        </div>

        <div className="sidebar-steps">
          {SIDEBAR_STEPS.map((step, i) => (
            <div key={i} className={`sidebar-step ${step.done ? 'done' : ''} ${step.active ? 'active' : ''}`}>
              <div className="sidebar-step__track">
                <div className="sidebar-step__num">
                  {step.done
                    ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    : i + 1}
                </div>
                {i < SIDEBAR_STEPS.length - 1 && <div className="sidebar-step__line" />}
              </div>
              <div className="sidebar-step__info">
                <div className="sidebar-step__label">{step.label}</div>
                <div className="sidebar-step__hint">{step.hint}</div>
              </div>
            </div>
          ))}
        </div>

        {/* All steps complete indicator */}
        <div className="sidebar-complete">
          <div className="sidebar-complete__icon">🎉</div>
          <div className="sidebar-complete__text">All steps complete. Review and submit below.</div>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="personal-info__main" style={{ position: 'relative', zIndex: 2 }}>

        <div className="personal-info__top">
          <div className="personal-info__breadcrumb">
            <button onClick={onBack} className="link-btn">← Back</button>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
            <span>Step 5 of 5</span>
            <span style={{ marginLeft: 'auto' }}>
              <ProgressBar currentStep={4} />
            </span>
          </div>
          <h1 className="personal-info__title">Review & Confirm</h1>
          <p className="personal-info__subtitle">
            Please review all your details carefully before submitting. You can go back to edit any section.
          </p>
        </div>

        <div className="personal-info__form">

          {/* ── Account Type ── */}
          <SummaryCard
            title="Account Type"
            onEdit={onBack}
            animDelay={0.05}
          >
            <div className="summary-account-type">
              <div className="summary-account-badge">
                💰 {MOCK_SUMMARY.accountType}
              </div>
            </div>
          </SummaryCard>

          {/* ── Personal Info ── */}
          <SummaryCard title="Personal Information" onEdit={onBack} animDelay={0.1}>
            <div className="summary-grid">
              {Object.entries(MOCK_SUMMARY.personal).map(([key, val]) => (
                <SummaryRow key={key} label={key} value={val} />
              ))}
            </div>
          </SummaryCard>

          {/* ── Address ── */}
          <SummaryCard title="Address" onEdit={onBack} animDelay={0.15}>
            <div className="summary-grid">
              {Object.entries(MOCK_SUMMARY.address).map(([key, val]) => (
                <SummaryRow key={key} label={key} value={val} />
              ))}
            </div>
          </SummaryCard>

          {/* ── Documents ── */}
          <SummaryCard title="Documents" onEdit={onBack} animDelay={0.2}>
            <div className="summary-doc-list">
              {MOCK_SUMMARY.documents.map((doc, i) => (
                <div key={i} className="summary-doc-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                  </svg>
                  <span className="summary-doc-label">{doc.label}</span>
                  <span className="summary-doc-status">{doc.status}</span>
                </div>
              ))}
            </div>
          </SummaryCard>

          {/* ── Verification ── */}
          <SummaryCard title="Verification" onEdit={onBack} animDelay={0.25}>
            <div className="summary-grid">
              {Object.entries(MOCK_SUMMARY.verification).map(([key, val]) => (
                <SummaryRow key={key} label={key} value={val} isGreen />
              ))}
            </div>
          </SummaryCard>

          {/* ── Terms & conditions checkbox ── */}
          <div className="confirm-terms animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <label className="confirm-terms__label">
              <div
                className={`confirm-terms__box ${agreed ? 'checked' : ''}`}
                onClick={() => setAgreed(a => !a)}
                role="checkbox"
                aria-checked={agreed}
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') setAgreed(a => !a); }}
              >
                {agreed && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                )}
              </div>
              <span>
                I confirm that all the information provided is accurate and true. I agree to NovaPay's{' '}
                <a href="#" className="confirm-terms__link">Terms of Service</a> and{' '}
                <a href="#" className="confirm-terms__link">Privacy Policy</a>.
              </span>
            </label>
          </div>

          {/* ── Submit ── */}
          <div className="personal-info__submit" style={{ animationDelay: '0.35s' }}>
            <div className="personal-info__submit-hint">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Submitted securely over encrypted connection
            </div>
            <button
              className={`btn-primary ${loading ? 'btn-loading' : ''}`}
              disabled={!agreed || loading}
              onClick={handleSubmit}
              style={{
                opacity: agreed ? 1 : 0.4,
                cursor: agreed ? 'pointer' : 'not-allowed',
                minWidth: '200px',
                justifyContent: 'center'
              }}
            >
              {loading ? (
                <>
                  <span className="btn-spinner" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Application
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </>
              )}
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}

// ── Sub-components ──

function SummaryCard({ title, onEdit, children, animDelay = 0 }) {
  return (
    <div className="summary-card animate-fade-up" style={{ animationDelay: `${animDelay}s` }}>
      <div className="summary-card__header">
        <span className="summary-card__title">{title}</span>
        <button className="summary-card__edit" onClick={onEdit}>Edit</button>
      </div>
      <div className="summary-card__body">{children}</div>
    </div>
  );
}

function SummaryRow({ label, value, isGreen }) {
  return (
    <div className="summary-row">
      <span className="summary-row__label">{label}</span>
      <span className={`summary-row__value ${isGreen ? 'summary-row__value--green' : ''}`}>{value}</span>
    </div>
  );
}