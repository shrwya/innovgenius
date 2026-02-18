// components/TrustBadges.jsx
import React from 'react';

const BADGES = [
  {
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    label: '256-bit SSL Encrypted'
  },
  {
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    label: 'RBI Compliant'
  },
  {
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    ),
    label: 'DPDP Act 2023'
  },
  {
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8v4l3 3"/>
      </svg>
    ),
    label: '~5 min to complete'
  }
];

export default function TrustBadges() {
  return (
    <div className="landing__badges">
      {BADGES.map((badge, i) => (
        <div key={i} className="landing__badge" style={{ animationDelay: `${0.5 + i * 0.08}s` }}>
          {badge.icon}
          <span>{badge.label}</span>
        </div>
      ))}
    </div>
  );
}