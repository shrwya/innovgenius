// components/ScoreHUD.jsx
// Floating heads-up display showing Trust Score, Confidence Score,
// Risk Level and a Help button on every onboarding page.
import React, { useState } from 'react';
import { scoreStore } from '../utils/scoreStore';

function RingGauge({ value, color, size = 52 }) {
  const radius = 20;
  const circ   = 2 * Math.PI * radius;
  const offset = circ - (value / 100) * circ;

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" style={{ transform: 'rotate(-90deg)' }}>
      <circle cx="24" cy="24" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
      <circle
        cx="24" cy="24" r={radius}
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.6s ease' }}
      />
    </svg>
  );
}

const RISK_COLOR   = { Low: '#10b981', Medium: '#f59e0b', High: '#ef4444' };
const TRUST_COLOR  = (v) => v >= 60 ? '#2563ff' : v >= 40 ? '#f59e0b' : '#ef4444';
const CONF_COLOR   = (v) => v >= 60 ? '#00d4b4' : v >= 35 ? '#f59e0b' : '#8896b0';

export default function ScoreHUD({ onRequestHelp }) {
  const [expanded, setExpanded] = useState(false);
  const [state, setState] = React.useState(scoreStore.getState());

  React.useEffect(() => {
    return scoreStore.subscribe(setState);
  }, []);

  const { trustScore, confidenceScore, riskLevel, dropOffRisk, completedSteps } = state;

  return (
    <div className={`score-hud ${expanded ? 'score-hud--open' : ''}`}>

      {/* Collapsed pill */}
      {!expanded && (
        <button className="score-hud__pill" onClick={() => setExpanded(true)}>
          <span className="score-hud__pill-dot" style={{ background: RISK_COLOR[riskLevel] }} />
          <span className="score-hud__pill-label">Trust</span>
          <span className="score-hud__pill-val" style={{ color: TRUST_COLOR(trustScore) }}>{trustScore}</span>
          <span className="score-hud__pill-sep">·</span>
          <span className="score-hud__pill-label">Confidence</span>
          <span className="score-hud__pill-val" style={{ color: CONF_COLOR(confidenceScore) }}>{confidenceScore}</span>
          {dropOffRisk && <span className="score-hud__alert-dot" />}
        </button>
      )}

      {/* Expanded panel */}
      {expanded && (
        <div className="score-hud__panel">
          <div className="score-hud__panel-header">
            <span className="score-hud__panel-title">Onboarding Status</span>
            <button className="score-hud__close" onClick={() => setExpanded(false)}>✕</button>
          </div>

          {/* Gauges row */}
          <div className="score-hud__gauges">
            <div className="score-hud__gauge">
              <div className="score-hud__gauge-ring">
                <RingGauge value={trustScore} color={TRUST_COLOR(trustScore)} />
                <span className="score-hud__gauge-num" style={{ color: TRUST_COLOR(trustScore) }}>{trustScore}</span>
              </div>
              <span className="score-hud__gauge-label">Trust Score</span>
            </div>
            <div className="score-hud__gauge">
              <div className="score-hud__gauge-ring">
                <RingGauge value={confidenceScore} color={CONF_COLOR(confidenceScore)} />
                <span className="score-hud__gauge-num" style={{ color: CONF_COLOR(confidenceScore) }}>{confidenceScore}</span>
              </div>
              <span className="score-hud__gauge-label">Confidence</span>
            </div>
          </div>

          {/* Risk level */}
          <div className="score-hud__risk">
            <span className="score-hud__risk-label">Risk Level</span>
            <span className="score-hud__risk-badge" style={{
              background: `${RISK_COLOR[riskLevel]}18`,
              border: `1px solid ${RISK_COLOR[riskLevel]}44`,
              color: RISK_COLOR[riskLevel]
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: '50%',
                background: RISK_COLOR[riskLevel], display: 'inline-block', marginRight: 6
              }}/>
              {riskLevel} Risk
            </span>
          </div>

          {/* Steps progress */}
          <div className="score-hud__steps">
            <span className="score-hud__steps-label">Steps completed</span>
            <span className="score-hud__steps-val">{completedSteps.length} / 5</span>
          </div>
          <div className="score-hud__bar-track">
            <div className="score-hud__bar-fill" style={{ width: `${(completedSteps.length / 5) * 100}%` }} />
          </div>

          {/* Drop-off warning */}
          {dropOffRisk && (
            <div className="score-hud__warning">
              ⚡ Drop-off risk detected. Consider requesting help.
            </div>
          )}

          {/* Help button */}
          <button className="score-hud__help-btn" onClick={() => { onRequestHelp(); setExpanded(false); }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            Talk to a Human Banker
          </button>
        </div>
      )}
    </div>
  );
}