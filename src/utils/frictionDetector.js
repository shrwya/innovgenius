// utils/frictionDetector.js
// Enhanced friction detection engine for onboarding POC

export class FrictionDetector {
  constructor({
    onFrictionDetected,
    onRescueTriggered,
    idleMs = 30000
  }) {
    this.onFrictionDetected = onFrictionDetected;
    this.onRescueTriggered = onRescueTriggered;

    this.fieldHistory = {};
    this.timers = {};

    this.globalState = {
      correctionCount: 0,
      uploadFailures: 0,
      rescueTriggered: false
    };

    this.idleMs = idleMs;
    this.idleTimer = null;

    this.frictionThreshold = {
      editCount: 4,
      pauseMs: 8000,
      backspaces: 6,
      uploadFailures: 2,
      corrections: 3
    };

    this._startIdleTimer();
  }

  // ===============================
  // FIELD TYPING TRACKING
  // ===============================

  trackKeydown(fieldName, key) {
    if (!this.fieldHistory[fieldName]) {
      this.fieldHistory[fieldName] = {
        editCount: 0,
        backspaceCount: 0,
        lastValue: ''
      };
    }

    const history = this.fieldHistory[fieldName];

    if (key === 'Backspace') {
      history.backspaceCount++;
      if (history.backspaceCount >= this.frictionThreshold.backspaces) {
        this._registerFriction(fieldName, 'backspace_heavy');
      }
    }

    clearTimeout(this.timers[fieldName]);

    if (key !== 'Tab' && key !== 'Enter') {
      this.timers[fieldName] = setTimeout(() => {
        this._registerFriction(fieldName, 'pause');
      }, this.frictionThreshold.pauseMs);
    }

    this._resetIdleTimer();
  }

  trackChange(fieldName, newValue) {
    if (!this.fieldHistory[fieldName]) {
      this.fieldHistory[fieldName] = {
        editCount: 0,
        backspaceCount: 0,
        lastValue: ''
      };
    }

    const history = this.fieldHistory[fieldName];
    const prev = history.lastValue;

    if (prev.length > 0 && Math.abs(newValue.length - prev.length) > 3) {
      history.editCount++;
    }

    history.lastValue = newValue;

    if (history.editCount >= this.frictionThreshold.editCount) {
      this._registerFriction(fieldName, 'repeated_edits');
    }

    this._resetIdleTimer();
  }

  trackBlur(fieldName) {
    clearTimeout(this.timers[fieldName]);
  }

  // ===============================
  // UPLOAD FAILURE TRACKING
  // ===============================

  trackUploadFailure() {
    this.globalState.uploadFailures++;

    if (this.globalState.uploadFailures >= this.frictionThreshold.uploadFailures) {
      this._registerFriction('document_upload', 'upload_failures');
    }
  }

  // ===============================
  // MANUAL CORRECTION TRACKING
  // ===============================

  trackCorrection() {
    this.globalState.correctionCount++;

    if (this.globalState.correctionCount >= this.frictionThreshold.corrections) {
      this._triggerRescue('multiple_corrections');
    }
  }

  // ===============================
  // IDLE DETECTION
  // ===============================

  _startIdleTimer() {
    this.idleTimer = setTimeout(() => {
      this._triggerRescue('long_inactivity');
    }, this.idleMs);
  }

  _resetIdleTimer() {
    clearTimeout(this.idleTimer);
    this._startIdleTimer();
  }

  // ===============================
  // RESCUE LOGIC
  // ===============================

  _registerFriction(fieldName, reason) {
    this.globalState.correctionCount++;

    if (this.onFrictionDetected) {
      this.onFrictionDetected({ fieldName, reason });
    }

    if (
      this.globalState.correctionCount >= this.frictionThreshold.corrections ||
      this.globalState.uploadFailures >= this.frictionThreshold.uploadFailures
    ) {
      this._triggerRescue(reason);
    }
  }

  _triggerRescue(reason) {
    if (this.globalState.rescueTriggered) return;

    this.globalState.rescueTriggered = true;

    if (this.onRescueTriggered) {
      this.onRescueTriggered({
        reason,
        correctionCount: this.globalState.correctionCount,
        uploadFailures: this.globalState.uploadFailures
      });
    }
  }

  // ===============================
  // RESET
  // ===============================

  resetAll() {
    this.fieldHistory = {};
    this.globalState = {
      correctionCount: 0,
      uploadFailures: 0,
      rescueTriggered: false
    };
    Object.values(this.timers).forEach(clearTimeout);
    clearTimeout(this.idleTimer);
    this._startIdleTimer();
  }

  destroy() {
    Object.values(this.timers).forEach(clearTimeout);
    clearTimeout(this.idleTimer);
  }
}
