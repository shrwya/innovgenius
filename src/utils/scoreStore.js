// utils/scoreStore.js
// Manages Trust Score and Confidence Score across onboarding

const DEFAULT_STATE = {
  trustScore: 0,
  confidenceScore: 0,
  accountType: null,
  frictionEvents: [],
  validFields: [],
  startedAt: null
};

let _state = { ...DEFAULT_STATE };
let _listeners = [];

export const scoreStore = {
  init() {
    _state = {
      ...DEFAULT_STATE,
      startedAt: Date.now()
    };
    _notify();
  },

  setAccountType(type) {
    _state.accountType = type;
    // Small confidence boost for making a clear selection
    _state.confidenceScore = Math.min(100, _state.confidenceScore + 10);
    _notify();
  },

  fieldCompleted(fieldName) {
    if (!_state.validFields.includes(fieldName)) {
      _state.validFields.push(fieldName);
      _state.trustScore = Math.min(100, _state.trustScore + 8);
      _state.confidenceScore = Math.min(100, _state.confidenceScore + 5);
      _notify();
    }
  },

  fieldInvalid(fieldName) {
    // Minor trust reduction for invalid field
    _state.trustScore = Math.max(0, _state.trustScore - 2);
    _notify();
  },

  recordFriction(event) {
    _state.frictionEvents.push({ ...event, timestamp: Date.now() });
    // Friction reduces confidence score
    _state.confidenceScore = Math.max(0, _state.confidenceScore - 8);
    _notify();
  },

  frictionResolved() {
    // User accepted help — positive signal
    _state.trustScore = Math.min(100, _state.trustScore + 3);
    _state.confidenceScore = Math.min(100, _state.confidenceScore + 5);
    _notify();
  },

  getState() {
    return { ..._state };
  },

  subscribe(listener) {
    _listeners.push(listener);
    return () => {
      _listeners = _listeners.filter(l => l !== listener);
    };
  }
};

function _notify() {
  _listeners.forEach(l => l({ ..._state }));
}