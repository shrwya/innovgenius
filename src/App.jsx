// App.jsx
import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';
import AccountTypePage from './pages/AccountTypePage';
import PersonalInfoPage from './pages/PersonalInfoPage';
import DocumentsUploadPage from './pages/DocumentsUploadPage';
import VerificationPage from './pages/VerificationPage';
import ConfirmationPage from './pages/ConfirmationPage';

const PAGES = {
  LANDING:       'landing',
  ACCOUNT_TYPE:  'account_type',
  PERSONAL_INFO: 'personal_info',
  DOCUMENTS:     'documents',
  VERIFICATION:  'verification',
  CONFIRMATION:  'confirmation'
};

export default function App() {
  const [page, setPage]               = useState(PAGES.LANDING);
  const [accountType, setAccountType] = useState(null);
  const [trustScore]                  = useState(100);
  const [risk]                        = useState('Low');

  const goto = (p) => setPage(p);

  // Landing
  if (page === PAGES.LANDING) {
    return <LandingPage onStart={() => goto(PAGES.ACCOUNT_TYPE)} />;
  }

  // Account Type
  if (page === PAGES.ACCOUNT_TYPE) {
    return (
      <AccountTypePage
        onBack={() => goto(PAGES.LANDING)}
        onNext={(type) => { setAccountType(type); goto(PAGES.PERSONAL_INFO); }}
      />
    );
  }

  // Personal Info
  if (page === PAGES.PERSONAL_INFO) {
    return (
      <PersonalInfoPage
        accountType={accountType}
        onBack={() => goto(PAGES.ACCOUNT_TYPE)}
        onNext={() => {
          if (trustScore < 40 || risk === 'High') {
            alert('Escalate to Human Handoff');
          } else {
            goto(PAGES.DOCUMENTS);
          }
        }}
      />
    );
  }

  // Documents
  if (page === PAGES.DOCUMENTS) {
    return (
      <DocumentsUploadPage
        onBack={() => goto(PAGES.PERSONAL_INFO)}
        onNext={() => goto(PAGES.VERIFICATION)}
      />
    );
  }

  // Verification
  if (page === PAGES.VERIFICATION) {
    return (
      <VerificationPage
        onBack={() => goto(PAGES.DOCUMENTS)}
        onNext={() => goto(PAGES.CONFIRMATION)}
      />
    );
  }

  // Confirmation — final step
  if (page === PAGES.CONFIRMATION) {
    return (
      <ConfirmationPage
        accountType={accountType}
        onBack={() => goto(PAGES.VERIFICATION)}
      />
    );
  }

  return null;
}