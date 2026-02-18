// pages/PersonalInfoPage.jsx
import React, { useState, useEffect, useRef } from 'react';
import '../styles/globals.css';
import '../styles/personal-info.css';
import FormField from '../components/FormField';
import FrictionPrompt from '../components/FrictionPrompt';
import ProgressBar from '../components/ProgressBar';
import { validators } from '../utils/validators';
import { FrictionDetector } from '../utils/frictionDetector';
import { scoreStore } from '../utils/scoreStore';

const SIDEBAR_STEPS = [
  { label: 'Account Type', hint: 'Completed', done: true, active: false },
  { label: 'Personal Info', hint: 'In progress', done: false, active: true },
  { label: 'Documents', hint: 'PAN / Aadhaar upload', done: false, active: false },
  { label: 'Verification', hint: 'OTP & selfie', done: false, active: false },
  { label: 'Confirm', hint: 'Review & submit', done: false, active: false }
];

const INITIAL_FORM = {
  fullName: '',
  dob: '',
  address: '',
  pincode: '',
  pan: '',
  phone: '',
  email: ''
};

const FIELD_VALIDATORS = {
  fullName: validators.fullName,
  dob: validators.dob,
  address: validators.address,
  pincode: validators.pincode,
  pan: validators.pan,
  phone: validators.phone,
  email: validators.email
};

export default function PersonalInfoPage({ accountType, onBack, onNext }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [friction, setFriction] = useState(null); // { fieldName, reason }
  const [validFields, setValidFields] = useState({});
  const detectorRef = useRef(null);

  useEffect(() => {
    detectorRef.current = new FrictionDetector((event) => {
      setFriction(event);
      scoreStore.recordFriction(event);
    });
    return () => detectorRef.current?.destroy();
  }, []);

  const handleChange = (field) => (value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    detectorRef.current?.trackChange(field, value);
  };

  const handleValidation = (field, isValid) => {
    setValidFields(prev => ({ ...prev, [field]: isValid }));
    if (isValid) scoreStore.fieldCompleted(field);
    else scoreStore.fieldInvalid(field);
  };

  const handleKeyDown = (field, key) => {
    detectorRef.current?.trackKeydown(field, key);
  };

  const handleBlur = (field) => {
    detectorRef.current?.trackBlur(field);
  };

  const handleFrictionAccept = () => {
    scoreStore.frictionResolved();
    setFriction(null);
    // Could open a guided modal here
    alert(`Let's walk through your ${friction?.fieldName} field step by step. (Guided flow would open here)`);
  };

  const isFormValid = Object.keys(FIELD_VALIDATORS).every(f => validFields[f]);

  return (
    <div className="personal-info page" style={{ position: 'relative' }}>
      {/* Background orb */}
      <div className="orb personal-info__orb-1" />

      {/* Sidebar */}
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
                    : i + 1
                  }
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
          {[
            'End-to-end encrypted',
            'Not shared with third parties',
            'Compliant with DPDP Act 2023',
            'Deletable any time'
          ].map((item, i) => (
            <div key={i} className="sidebar-trust__item">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {item}
            </div>
          ))}
        </div>
      </aside>

      {/* Main */}
      <main className="personal-info__main" style={{ position: 'relative', zIndex: 2 }}>
        {/* Top */}
        <div className="personal-info__top">
          <div className="personal-info__breadcrumb">
            <button onClick={onBack} style={{ background: 'none', color: 'inherit', fontSize: '13px', cursor: 'pointer' }}>
              ← Back
            </button>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
            <span>Step 2 of 5</span>
            <span style={{ marginLeft: 'auto' }}>
              <ProgressBar currentStep={1} />
            </span>
          </div>
          <h1 className="personal-info__title">Personal Information</h1>
          <p className="personal-info__subtitle">
            Tell us about yourself. All fields are required unless marked optional.
          </p>
        </div>

        {/* Form */}
        <form className="personal-info__form" onSubmit={(e) => e.preventDefault()}>

          {/* Section: Basic */}
          <div className="form-section">
            <div className="form-section__title">Basic Details</div>
            <div className="form-row">
              <FormField
                id="fullName"
                label="Full Name"
                placeholder="As per your Aadhaar card"
                value={form.fullName}
                onChange={handleChange('fullName')}
                onValidation={handleValidation}
                validator={validators.fullName}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
                animDelay={0.1}
              />
              <FormField
                id="dob"
                label="Date of Birth"
                type="date"
                value={form.dob}
                onChange={handleChange('dob')}
                onValidation={handleValidation}
                validator={validators.dob}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
                animDelay={0.15}
              />
            </div>
          </div>

          {/* Section: Address */}
          <div className="form-section">
            <div className="form-section__title">Address</div>
            <div className="form-row full">
              <FormField
                id="address"
                label="Full Address"
                placeholder="House/Flat no., Street, Locality, City, State"
                value={form.address}
                onChange={handleChange('address')}
                onValidation={handleValidation}
                validator={validators.address}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
                animDelay={0.2}
              />
            </div>
            <div className="form-row">
              <FormField
                id="pincode"
                label="PIN Code"
                placeholder="6-digit PIN"
                value={form.pincode}
                onChange={handleChange('pincode')}
                onValidation={handleValidation}
                validator={validators.pincode}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
                animDelay={0.25}
              />
            </div>
          </div>

          {/* Section: Identity */}
          <div className="form-section">
            <div className="form-section__title">Identity</div>
            <div className="form-row full">
              <FormField
                id="pan"
                label="PAN / Aadhaar Number"
                placeholder="ABCDE1234F  or  XXXX XXXX XXXX"
                value={form.pan}
                onChange={handleChange('pan')}
                onValidation={handleValidation}
                validator={validators.pan}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
                animDelay={0.3}
              />
            </div>
          </div>

          {/* Section: Contact */}
          <div className="form-section">
            <div className="form-section__title">Contact</div>
            <div className="form-row">
              <FormField
                id="phone"
                label="Phone Number"
                type="tel"
                placeholder="+91 XXXXX-XXXXX"
                value={form.phone}
                onChange={handleChange('phone')}
                onValidation={handleValidation}
                validator={validators.phone}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
                animDelay={0.35}
              />
              <FormField
                id="email"
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange('email')}
                onValidation={handleValidation}
                validator={validators.email}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
                animDelay={0.4}
              />
            </div>
          </div>

          {/* Submit */}
          <div className="personal-info__submit">
            <div className="personal-info__submit-hint">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Secured with 256-bit encryption
            </div>
            <button
              className="btn-primary"
              onClick={onNext}
              disabled={!isFormValid}
              style={{
                opacity: isFormValid ? 1 : 0.4,
                cursor: isFormValid ? 'pointer' : 'not-allowed'
              }}
            >
              Save & Continue
              <svg className="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </form>
      </main>

      {/* Friction prompt */}
      {friction && (
        <FrictionPrompt
          fieldName={friction.fieldName}
          onAccept={handleFrictionAccept}
          onDismiss={() => setFriction(null)}
        />
      )}
    </div>
  );
}