// pages/VerificationPage.jsx
import React, { useState, useEffect, useRef } from 'react';
import '../styles/globals.css';
import '../styles/personal-info.css';
import '../styles/verification.css';
import ProgressBar from '../components/ProgressBar';

const SIDEBAR_STEPS = [
  { label: 'Account Type',  hint: 'Completed',      done: true,  active: false },
  { label: 'Personal Info', hint: 'Completed',       done: true,  active: false },
  { label: 'Documents',     hint: 'Completed',       done: true,  active: false },
  { label: 'Verification',  hint: 'In progress',     done: false, active: true  },
  { label: 'Confirm',       hint: 'Review & submit', done: false, active: false }
];

const OTP_LENGTH = 6;
const RESEND_COOLDOWN = 30;

export default function VerificationPage({ onBack, onNext }) {
  // ── OTP state ──
  const [otpSent, setOtpSent]       = useState(false);
  const [otp, setOtp]               = useState(Array(OTP_LENGTH).fill(''));
  const [otpError, setOtpError]     = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [cooldown, setCooldown]     = useState(0);
  const inputRefs                   = useRef([]);

  // ── Selfie state ──
  const [selfieFile, setSelfieFile]   = useState(null);
  const [selfiePreview, setSelfiePreview] = useState(null);
  const [selfieError, setSelfieError] = useState('');
  const [selfieVerified, setSelfieVerified] = useState(false);

  // Cooldown timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  // ── OTP handlers ──
  const handleSendOtp = () => {
    setOtpSent(true);
    setOtpError('');
    setCooldown(RESEND_COOLDOWN);
    setOtp(Array(OTP_LENGTH).fill(''));
    // Mock: auto-fill after 1s for demo
    setTimeout(() => {
      console.log('OTP sent to registered phone/email (mock)');
    }, 1000);
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return; // digits only
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // one digit per box
    setOtp(newOtp);
    setOtpError('');

    // Auto-advance focus
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (pasted.length === OTP_LENGTH) {
      setOtp(pasted.split(''));
      inputRefs.current[OTP_LENGTH - 1]?.focus();
    }
    e.preventDefault();
  };

  const handleVerifyOtp = () => {
    const code = otp.join('');
    if (code.length < OTP_LENGTH) {
      setOtpError('Please enter all 6 digits');
      return;
    }
    // Mock: any 6-digit code is valid for demo
    if (code === '000000') {
      setOtpError('Invalid OTP. Please try again.');
    } else {
      setOtpVerified(true);
      setOtpError('');
    }
  };

  // ── Selfie handlers ──
  const handleSelfieChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setSelfieError('Only JPG or PNG images are allowed');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setSelfieError('File must be under 5MB');
      return;
    }

    setSelfieFile(file);
    setSelfieError('');
    setSelfiePreview(URL.createObjectURL(file));

    // Mock liveness check after 1.5s
    setTimeout(() => setSelfieVerified(true), 1500);
  };

  const removeSelfie = () => {
    setSelfieFile(null);
    setSelfiePreview(null);
    setSelfieVerified(false);
    setSelfieError('');
  };

  const isComplete = otpVerified && selfieVerified;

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

        <div className="sidebar-trust">
          <div className="sidebar-trust__title">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            Your data is safe
          </div>
          {['End-to-end encrypted', 'Not shared with third parties', 'DPDP Act 2023 compliant', 'Deletable any time'].map((item, i) => (
            <div key={i} className="sidebar-trust__item">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {item}
            </div>
          ))}
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="personal-info__main" style={{ position: 'relative', zIndex: 2 }}>

        <div className="personal-info__top">
          <div className="personal-info__breadcrumb">
            <button onClick={onBack} className="link-btn">← Back</button>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
            <span>Step 4 of 5</span>
            <span style={{ marginLeft: 'auto' }}>
              <ProgressBar currentStep={3} />
            </span>
          </div>
          <h1 className="personal-info__title">Verification</h1>
          <p className="personal-info__subtitle">
            Verify your identity with a one-time password and a quick selfie check.
          </p>
        </div>

        <div className="personal-info__form">

          {/* ── Section 1: OTP ── */}
          <div className="form-section">
            <div className="form-section__title">
              Phone / Email OTP
              {otpVerified && <span className="verified-badge">✓ Verified</span>}
            </div>

            {!otpVerified ? (
              <>
                <p className="verif-hint">
                  We'll send a 6-digit code to your registered phone number and email.
                </p>

                {!otpSent ? (
                  <button className="btn-outline" onClick={handleSendOtp}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.58 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 8.09 8.09l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 23.73 18z"/>
                    </svg>
                    Send OTP
                  </button>
                ) : (
                  <div className="otp-section" style={{ animationDelay: '0.1s' }}>
                    <p className="otp-sent-msg">
                      ✉️ OTP sent! Enter the 6-digit code below.
                    </p>

                    <div className="otp-inputs" onPaste={handleOtpPaste}>
                      {otp.map((digit, i) => (
                        <input
                          key={i}
                          ref={el => inputRefs.current[i] = el}
                          className={`otp-box ${otpError ? 'otp-box--error' : ''} ${digit ? 'otp-box--filled' : ''}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={e => handleOtpChange(i, e.target.value)}
                          onKeyDown={e => handleOtpKeyDown(i, e)}
                          autoFocus={i === 0}
                        />
                      ))}
                    </div>

                    {otpError && (
                      <div className="form-field__error" style={{ marginTop: '8px' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--red)">
                          <circle cx="12" cy="12" r="10"/>
                          <path d="M12 8v4m0 4h.01" stroke="white" strokeWidth="2" fill="none"/>
                        </svg>
                        {otpError}
                      </div>
                    )}

                    <div className="otp-actions">
                      <button className="btn-sm-primary" onClick={handleVerifyOtp}>
                        Verify OTP
                      </button>
                      <button
                        className="resend-btn"
                        onClick={handleSendOtp}
                        disabled={cooldown > 0}
                      >
                        {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP'}
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="verif-success-row">
                <div className="verif-success-icon">✓</div>
                <div>
                  <div className="verif-success-title">OTP Verified</div>
                  <div className="verif-success-sub">Your phone/email has been confirmed.</div>
                </div>
              </div>
            )}
          </div>

          {/* ── Section 2: Selfie ── */}
          <div className="form-section">
            <div className="form-section__title">
              Selfie / Liveness Check
              {selfieVerified && <span className="verified-badge">✓ Verified</span>}
            </div>

            {!selfieVerified ? (
              <>
                <p className="verif-hint">
                  Take or upload a clear photo of your face. Make sure you're in good lighting with no sunglasses.
                </p>

                {!selfieFile ? (
                  <div className="selfie-dropzone">
                    <div className="selfie-dropzone__icon">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                        <circle cx="12" cy="13" r="4"/>
                      </svg>
                    </div>
                    <p className="selfie-dropzone__text">Upload a selfie</p>
                    <p className="selfie-dropzone__hint">JPG or PNG · Max 5MB · Face clearly visible</p>
                    <label className="btn-outline selfie-upload-btn">
                      Choose Photo
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png"
                        onChange={handleSelfieChange}
                        style={{ display: 'none' }}
                      />
                    </label>
                    {selfieError && (
                      <div className="upload-error" style={{ marginTop: '12px' }}>{selfieError}</div>
                    )}
                  </div>
                ) : (
                  <div className="selfie-preview-wrap">
                    <img src={selfiePreview} alt="Selfie preview" className="selfie-preview" />
                    <div className="selfie-checking">
                      <div className="selfie-spinner" />
                      Running liveness check...
                    </div>
                    <button className="resend-btn" onClick={removeSelfie}>Remove & re-upload</button>
                  </div>
                )}
              </>
            ) : (
              <div className="verif-success-row">
                <div className="verif-success-icon">✓</div>
                <div>
                  <div className="verif-success-title">Selfie Verified</div>
                  <div className="verif-success-sub">Liveness check passed successfully.</div>
                  {selfiePreview && (
                    <img src={selfiePreview} alt="Approved selfie" className="selfie-thumb" />
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ── Complete banner ── */}
          {isComplete && (
            <div className="success-msg" style={{ animation: 'scaleIn 0.3s ease' }}>
              🎉 Both verifications complete — you're almost done!
            </div>
          )}

          {/* ── Submit ── */}
          <div className="personal-info__submit">
            <div className="personal-info__submit-hint">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Identity data is never stored after verification
            </div>
            <button
              className="btn-primary"
              disabled={!isComplete}
              onClick={onNext}
              style={{
                opacity: isComplete ? 1 : 0.4,
                cursor: isComplete ? 'pointer' : 'not-allowed'
              }}
            >
              Continue to Confirm →
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}