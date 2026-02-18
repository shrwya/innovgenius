// components/AccountCard.jsx
import React from 'react';

export default function AccountCard({
  id, icon, name, description, selected, disabled, comingSoon, onClick,
  animDelay = 0
}) {
  return (
    <div
      className={`account-card ${selected ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
      style={{ animationDelay: `${animDelay}s` }}
      onClick={() => !disabled && onClick(id)}
      role="radio"
      aria-checked={selected}
      tabIndex={disabled ? -1 : 0}
      onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && !disabled) onClick(id); }}
    >
      <div className={`account-card__icon account-card__icon--${id}`}>
        {icon}
      </div>
      <div className="account-card__name">{name}</div>
      <div className="account-card__desc">{description}</div>

      {comingSoon && (
        <div className="account-card__coming-soon">Soon</div>
      )}

      {!comingSoon && (
        <div className="account-card__check">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
      )}
    </div>
  );
}