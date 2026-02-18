// components/FormField.jsx
import React, { useState, useRef } from 'react';

export default function FormField({
  id,
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  onValidation,
  validator,
  optional = false,
  onKeyDown,
  onBlur,
  onFieldChange,     // 🔥 For friction tracking
  animDelay = 0
}) {
  const [touched, setTouched] = useState(false);
  const [validState, setValidState] = useState(null); // null | 'valid' | 'error'
  const [errorMsg, setErrorMsg] = useState('');
  const [suggestion, setSuggestion] = useState(null);

  const inputRef = useRef(null);

  // -----------------------------
  // Validation Logic
  // -----------------------------
  const validate = (val) => {
    if (!validator) return { valid: true };

    const result = validator(val);

    setValidState(result.valid ? 'valid' : 'error');
    setErrorMsg(result.error || '');
    setSuggestion(result.suggestion || null);

    // Inform parent about validation state
    onValidation?.(id, result.valid);

    return result;
  };

  // -----------------------------
  // Change Handler
  // -----------------------------
  const handleChange = (e) => {
    const val = e.target.value;

    onChange(val);

    // 🔹 Inform friction detector
    onFieldChange?.(id, val);

    if (touched) {
      const result = validate(val);

      // 🔹 Count correction if invalid
      if (result && !result.valid) {
        onValidation?.(id, false, 'validation_error');
      }
    }
  };

  // -----------------------------
  // Blur Handler
  // -----------------------------
  const handleBlur = () => {
    setTouched(true);

    const result = validate(value);

    // 🔹 Track correction if invalid on blur
    if (result && !result.valid) {
      onValidation?.(id, false, 'blur_error');
    }

    onBlur?.(id);
  };

  // -----------------------------
  // Suggestion Apply
  // -----------------------------
  const applySuggestion = () => {
    if (!suggestion) return;

    onChange(suggestion);
    setSuggestion(null);
    validate(suggestion);
  };

  // -----------------------------
  // Dynamic Input Classes
  // -----------------------------
  const inputClass = [
    'form-field__input',
    touched && validState === 'error' ? 'error' : '',
    touched && validState === 'valid' ? 'success' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className="form-field"
      style={{ animationDelay: `${animDelay}s` }}
    >
      <label className="form-field__label" htmlFor={id}>
        {label}
        {optional && (
          <span className="form-field__optional">Optional</span>
        )}
      </label>

      <div className="form-field__input-wrap">
        <input
          ref={inputRef}
          id={id}
          type={type}
          className={inputClass}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          onKeyDown={(e) => onKeyDown?.(id, e.key)}
          autoComplete="on"
          style={{
            paddingRight:
              touched && validState ? '42px' : '16px'
          }}
        />

        {/* ✅ Status Icons */}
        {touched && validState === 'valid' && (
          <div className="form-field__icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--green)"
              strokeWidth="2.5"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        )}

        {touched && validState === 'error' && (
          <div className="form-field__icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--red)"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
        )}
      </div>

      {/* ❌ Inline Error */}
      {touched && validState === 'error' && errorMsg && (
        <div className="form-field__error">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <circle cx="12" cy="12" r="10" />
            <path
              d="M12 8v4m0 4h.01"
              stroke="white"
              strokeWidth="2"
              fill="none"
            />
          </svg>
          {errorMsg}
        </div>
      )}

      {/* 💡 Suggestion */}
      {suggestion && (
        <div className="form-field__suggestion">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          Did you mean{' '}
          <button type="button" onClick={applySuggestion}>
            {suggestion}
          </button>
          ?
        </div>
      )}
    </div>
  );
}
