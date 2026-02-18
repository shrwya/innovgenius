// utils/scoreStore.js — Enhanced with Trust Score, Confidence Score, Risk Level & Handoff logic

const DEFAULT_STATE = {
  trustScore: 60,        // starts at 60 (neutral baseline)
  confidenceScore: 0,    // builds as user completes steps
  riskLevel: 'Low',      // 'Low' | 'Medium' | 'High'
  accountType: null,
  completedSteps: [],    // e.g. ['account_type', 'personal_info', ...]
  frictionEvents: [],    // { fieldName, reason, timestamp }
  validFields: [],
  startedAt: null,
  handoffTriggered: false,
  handoffContext: null,  // context object passed to human banker
  dropOffRisk: false
};

let _state = { ...DEFAULT_STATE };
let _listeners = [];

// ── Risk calculation ──
function _recalcRisk() {
  const { trustScore, frictionEvents, confidenceScore } = _state;
  const recentFriction = frictionEvents.filter(
    e => Date.now() - e.timestamp < 5 * 60 * 1000 // last 5 mins
  ).length;

  if (trustScore < 35 || recentFriction >= 4) {
    _state.riskLevel = 'High';
    _state.dropOffRisk = true;
  } else if (trustScore < 55 || recentFriction >= 2 || confidenceScore < 25) {
    _state.riskLevel = 'Medium';
    _state.dropOffRisk = recentFriction >= 3;
  } else {
    _state.riskLevel = 'Low';
    _state.dropOffRisk = false;
  }
}

// ── Build handoff context (what gets passed to human banker) ──
function _buildHandoffContext(reason) {
  return {
    reason,
    timestamp: new Date().toISOString(),
    trustScore: _state.trustScore,
    confidenceScore: _state.confidenceScore,
    riskLevel: _state.riskLevel,
    accountType: _state.accountType,
    completedSteps: _state.completedSteps,
    frictionSummary: _state.frictionEvents.map(e => `${e.fieldName} (${e.reason})`),
    recommendation: reason === 'high_risk'
      ? 'User shows high drop-off risk. Assign to senior onboarding specialist.'
      : reason === 'user_requested'
      ? 'User explicitly requested human assistance.'
      : 'Compliance check failed — manual KYC review required.'
  };
}

export const scoreStore = {
  init() {
    _state = { ...DEFAULT_STATE, startedAt: Date.now() };
    _notify();
  },

  setAccountType(type) {
    _state.accountType = type;
    _state.confidenceScore = Math.min(100, _state.confidenceScore + 12);
    _state.trustScore = Math.min(100, _state.trustScore + 5);
    _recalcRisk();
    _notify();
  },

  stepCompleted(stepName) {
    if (!_state.completedSteps.includes(stepName)) {
      _state.completedSteps.push(stepName);
      _state.confidenceScore = Math.min(100, _state.confidenceScore + 18);
      _state.trustScore = Math.min(100, _state.trustScore + 10);
      _recalcRisk();
      _notify();
    }
  },

  fieldCompleted(fieldName) {
    if (!_state.validFields.includes(fieldName)) {
      _state.validFields.push(fieldName);
      _state.trustScore = Math.min(100, _state.trustScore + 4);
      _state.confidenceScore = Math.min(100, _state.confidenceScore + 3);
      _recalcRisk();
      _notify();
    }
  },

  fieldInvalid(fieldName) {
    _state.trustScore = Math.max(0, _state.trustScore - 3);
    _recalcRisk();
    _notify();
  },

  recordFriction(event) {
    _state.frictionEvents.push({ ...event, timestamp: Date.now() });
    _state.confidenceScore = Math.max(0, _state.confidenceScore - 10);
    _state.trustScore = Math.max(0, _state.trustScore - 5);
    _recalcRisk();

    // Auto-trigger handoff if risk becomes High
    if (_state.riskLevel === 'High' && !_state.handoffTriggered) {
      _state.handoffTriggered = true;
      _state.handoffContext = _buildHandoffContext('high_risk');
    }
    _notify();
  },

  frictionResolved() {
    _state.trustScore = Math.min(100, _state.trustScore + 5);
    _state.confidenceScore = Math.min(100, _state.confidenceScore + 8);
    _recalcRisk();
    _notify();
  },

  triggerHandoff(reason = 'user_requested') {
    _state.handoffTriggered = true;
    _state.handoffContext = _buildHandoffContext(reason);
    _notify();
  },

  dismissHandoff() {
    _state.handoffTriggered = false;
    _notify();
  },

  getState() { return { ..._state }; },

  subscribe(listener) {
    _listeners.push(listener);
    return () => { _listeners = _listeners.filter(l => l !== listener); };
  }
};

function _notify() {
  _listeners.forEach(l => l({ ..._state }));
}