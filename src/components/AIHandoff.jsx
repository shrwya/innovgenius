// components/AIHandoff.jsx
// Full-screen modal triggered when risk is High or user requests help.
// Shows context summary and simulates transferring to a human banker.
import React, { useState } from 'react';

export default function AIHandoff({ context, onDismiss, onConfirm }) {
  const [stage, setStage] = useState('prompt'); // 'prompt' | 'transferring' | 'connected'

  const handleConnect = () => {
    setStage('transferring');
    setTimeout(() => setStage('connected'), 2500);
  };

  return (
    <div className="handoff-overlay">
      <div className="handoff-modal">

        {/* ── Stage: prompt ── */}
        {stage === 'prompt' && (
          <>
            <div className="handoff-icon handoff-icon--alert">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
            </div>
            <h2 className="handoff-title">
              {context?.reason === 'high_risk'
                ? 'We noticed you might need help'
                : context?.reason === 'user_requested'
                ? 'Connect with a Human Banker'
                : 'Compliance Review Required'}
            </h2>
            <p className="handoff-sub">
              {context?.reason === 'high_risk'
                ? "Our system detected some difficulty during your application. A banking specialist can complete this with you in real time — no need to start over."
                : context?.reason === 'user_requested'
                ? "No problem! We'll connect you with a specialist who already has your application context. You won't need to repeat anything."
                : "Your application requires a manual compliance check. A specialist will review your documents and guide you through the next steps."}
            </p>

            {/* Context summary card */}
            <div className="handoff-context">
              <div className="handoff-context__title">What we'll share with the banker</div>
              <div className="handoff-context__row">
                <span>Your progress so far</span>
                <span className="handoff-context__val">
                  {context?.completedSteps?.length || 0} of 5 steps done
                </span>
              </div>
              <div className="handoff-context__row">
                <span>Trust Score</span>
                <span className="handoff-context__val">{context?.trustScore || 0}/100</span>
              </div>
              <div className="handoff-context__row">
                <span>Account Type</span>
                <span className="handoff-context__val">{context?.accountType || 'Not set'}</span>
              </div>
              <div className="handoff-context__row">
                <span>Risk Level</span>
                <span className="handoff-context__val" style={{
                  color: context?.riskLevel === 'High' ? '#ef4444' : context?.riskLevel === 'Medium' ? '#f59e0b' : '#10b981'
                }}>{context?.riskLevel}</span>
              </div>
              {context?.frictionSummary?.length > 0 && (
                <div className="handoff-context__row">
                  <span>Friction areas</span>
                  <span className="handoff-context__val">{context.frictionSummary.slice(0, 2).join(', ')}</span>
                </div>
              )}
              <div className="handoff-context__note">
                🔒 Your personal data is never shared. Only your application status and scores are transferred.
              </div>
            </div>

            {context?.recommendation && (
              <div className="handoff-recommendation">
                <span className="handoff-recommendation__label">AI Recommendation</span>
                <span>{context.recommendation}</span>
              </div>
            )}

            <div className="handoff-actions">
              <button className="btn-ghost" onClick={onDismiss}>Continue myself</button>
              <button className="btn-primary" onClick={handleConnect}>
                Connect to Specialist →
              </button>
            </div>
          </>
        )}

        {/* ── Stage: transferring ── */}
        {stage === 'transferring' && (
          <div className="handoff-transferring">
            <div className="handoff-transfer-anim">
              <div className="handoff-transfer-node handoff-transfer-node--ai">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
                AI
              </div>
              <div className="handoff-transfer-dots">
                <span/><span/><span/>
              </div>
              <div className="handoff-transfer-node handoff-transfer-node--human">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                Banker
              </div>
            </div>
            <p className="handoff-transferring__text">Transferring your context to a specialist...</p>
            <p className="handoff-transferring__sub">Estimated wait: &lt; 2 minutes</p>
          </div>
        )}

        {/* ── Stage: connected ── */}
        {stage === 'connected' && (
          <>
            <div className="handoff-icon handoff-icon--success">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <h2 className="handoff-title">You're connected!</h2>
            <p className="handoff-sub">
              A banking specialist has received your full application context and is ready to assist you. They will reach out on your registered phone/email within 2 minutes.
            </p>
            <div className="handoff-connected-card">
              <div className="handoff-agent">
                <div className="handoff-agent__avatar">R</div>
                <div>
                  <div className="handoff-agent__name">Riya Sharma</div>
                  <div className="handoff-agent__role">Senior Onboarding Specialist</div>
                  <div className="handoff-agent__status">
                    <span className="handoff-agent__dot"/>
                    Online · Avg. response 90 sec
                  </div>
                </div>
              </div>
            </div>
            <div className="handoff-ref">
              Handoff Reference: <strong>HO-{Math.random().toString(36).slice(2,8).toUpperCase()}</strong>
            </div>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
              onClick={onConfirm}>
              Done
            </button>
          </>
        )}
      </div>
    </div>
  );
}