// components/FrictionPrompt.jsx
import React from 'react';

export default function FrictionPrompt({ fieldName, onAccept, onDismiss }) {
  const fieldLabels = {
    pan: 'PAN/Aadhaar',
    phone: 'phone number',
    email: 'email address',
    dob: 'date of birth',
    address: 'address',
    default: 'this field'
  };

  const label = fieldLabels[fieldName] || fieldLabels.default;

  return (
    <div className="friction-prompt" role="alert" aria-live="polite">
      <div className="friction-prompt__icon">⚡</div>
      <div className="friction-prompt__title">Need help?</div>
      <div className="friction-prompt__text">
        Looks like you're having some trouble with your {label}. 
        I can walk you through what's needed step by step.
      </div>
      <div className="friction-prompt__actions">
        <button className="btn-ghost" onClick={onDismiss}>I'm fine</button>
        <button className="btn-sm-primary" onClick={onAccept}>Guide me →</button>
      </div>
    </div>
  );
}