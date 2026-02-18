// pages/DocumentsUploadPage.jsx
import React, { useState } from 'react';
import '../styles/globals.css';
import '../styles/personal-info.css';
import '../styles/documents-upload.css';
import ProgressBar from '../components/ProgressBar';

const MAX_SIZE_MB = 5;
const ALLOWED_TYPES = ['image/jpeg', 'image/png'];

const SIDEBAR_STEPS = [
  { label: 'Account Type',  hint: 'Completed',      done: true,  active: false },
  { label: 'Personal Info', hint: 'Completed',       done: true,  active: false },
  { label: 'Documents',     hint: 'In progress',     done: false, active: true  },
  { label: 'Verification',  hint: 'OTP & selfie',    done: false, active: false },
  { label: 'Confirm',       hint: 'Review & submit', done: false, active: false }
];

const validateFile = (file) => {
  if (!file) return 'File is required';
  if (!ALLOWED_TYPES.includes(file.type)) return 'Only JPG or PNG images are allowed';
  if (file.size > MAX_SIZE_MB * 1024 * 1024) return 'File size must be under 5MB';
  return null;
};

export default function DocumentsUploadPage({ onBack, onNext }) {
  const [files, setFiles] = useState({ pan: null, aadhaarFront: null, aadhaarBack: null });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (field) => (e) => {
    const file = e.target.files[0];
    const error = validateFile(file);
    setFiles(prev => ({ ...prev, [field]: file }));
    setErrors(prev => ({ ...prev, [field]: error }));
    setSubmitted(false);
  };

  const isFormValid =
    files.pan && files.aadhaarFront && files.aadhaarBack &&
    !errors.pan && !errors.aadhaarFront && !errors.aadhaarBack;

  const handleSubmit = () => {
    setSubmitted(true);
    console.log('Documents ready for upload:', files);
    setTimeout(() => onNext(), 1000);
  };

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

      {/* ── Main content ── */}
      <main className="personal-info__main" style={{ position: 'relative', zIndex: 2 }}>

        <div className="personal-info__top">
          <div className="personal-info__breadcrumb">
            <button onClick={onBack} className="link-btn">← Back</button>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
            <span>Step 3 of 5</span>
            <span style={{ marginLeft: 'auto' }}>
              <ProgressBar currentStep={2} />
            </span>
          </div>
          <h1 className="personal-info__title">Upload Documents</h1>
          <p className="personal-info__subtitle">
            Upload clear images of your documents. JPG or PNG only. Max 5MB each.
          </p>
        </div>

        <div className="personal-info__form">
          <div className="form-section">
            <div className="form-section__title">Identity Documents</div>
            <UploadField
              label="PAN Card"
              onChange={handleFileChange('pan')}
              error={errors.pan}
              file={files.pan}
              animDelay={0.1}
            />
            <UploadField
              label="Aadhaar Card (Front)"
              onChange={handleFileChange('aadhaarFront')}
              error={errors.aadhaarFront}
              file={files.aadhaarFront}
              animDelay={0.2}
            />
            <UploadField
              label="Aadhaar Card (Back)"
              onChange={handleFileChange('aadhaarBack')}
              error={errors.aadhaarBack}
              file={files.aadhaarBack}
              animDelay={0.3}
            />
          </div>

          {submitted && (
            <div className="success-msg">
              ✅ Documents uploaded successfully — proceeding...
            </div>
          )}

          <div className="personal-info__submit">
            <div className="personal-info__submit-hint">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Files are encrypted before upload
            </div>
            <button
              className="btn-primary"
              disabled={!isFormValid}
              onClick={handleSubmit}
              style={{
                opacity: isFormValid ? 1 : 0.4,
                cursor: isFormValid ? 'pointer' : 'not-allowed'
              }}
            >
              Save & Continue →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function UploadField({ label, onChange, error, file, animDelay = 0 }) {
  return (
    <div className="upload-field" style={{ animationDelay: `${animDelay}s` }}>
      <label className="upload-label">{label}</label>
      <input type="file" accept=".jpg,.jpeg,.png" onChange={onChange} />
      {file && !error && (
        <div className="upload-success">
          ✓ {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
        </div>
      )}
      {error && <div className="upload-error">{error}</div>}
    </div>
  );
}