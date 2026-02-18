// components/ProgressBar.jsx
import React from 'react';

const STEPS = [
  { label: 'Account Type', short: '1' },
  { label: 'Personal Info', short: '2' },
  { label: 'Documents', short: '3' },
  { label: 'Verification', short: '4' },
  { label: 'Confirm', short: '5' }
];

export default function ProgressBar({ currentStep = 0, variant = 'top' }) {
  if (variant === 'preview') {
    // Landing page preview strip
    return (
      <div className="landing__steps">
        {STEPS.map((step, i) => (
          <React.Fragment key={i}>
            <div className="landing__step-item">
              <div className={`landing__step-dot ${i === 0 ? 'active' : ''}`}>
                {step.short}
              </div>
              <span className="landing__step-label">{step.label}</span>
            </div>
            {i < STEPS.length - 1 && <div className="landing__step-connector" />}
          </React.Fragment>
        ))}
      </div>
    );
  }

  // Compact top bar for forms
  return (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      {STEPS.map((step, i) => (
        <React.Fragment key={i}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            opacity: i > currentStep ? 0.35 : 1
          }}>
            <div style={{
              width: '24px', height: '24px', borderRadius: '50%',
              background: i < currentStep ? 'var(--green)' : i === currentStep ? 'var(--electric)' : 'var(--navy-700)',
              border: '1.5px solid',
              borderColor: i < currentStep ? 'var(--green)' : i === currentStep ? 'var(--electric)' : 'rgba(255,255,255,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '11px', fontWeight: 600, color: 'var(--white)'
            }}>
              {i < currentStep ? '✓' : step.short}
            </div>
          </div>
          {i < STEPS.length - 1 && (
            <div style={{
              height: '1.5px', flex: 1,
              background: i < currentStep ? 'var(--green)' : 'rgba(255,255,255,0.08)',
              maxWidth: '32px', opacity: i < currentStep ? 0.5 : 1
            }} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}