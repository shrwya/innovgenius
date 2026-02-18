// App.jsx — Full onboarding flow with Trust Score HUD + AI Handoff
import React, { useState, useEffect } from 'react';
import LandingPage        from './pages/LandingPage';
import AccountTypePage    from './pages/AccountTypePage';
import PersonalInfoPage   from './pages/PersonalInfoPage';
import DocumentsUploadPage from './pages/DocumentsUploadPage';
import VerificationPage   from './pages/VerificationPage';
import ConfirmationPage   from './pages/ConfirmationPage';
import ScoreHUD           from './components/ScoreHUD';
import AIHandoff          from './components/AIHandoff';
import { scoreStore }     from './utils/scoreStore';
import './styles/score-hud.css';

const PAGES = {
  LANDING:      'landing',
  ACCOUNT_TYPE: 'account_type',
  PERSONAL_INFO:'personal_info',
  DOCUMENTS:    'documents',
  VERIFICATION: 'verification',
  CONFIRMATION: 'confirmation'
};

// Pages where we show the HUD (not on landing)
const HUD_PAGES = [
  PAGES.ACCOUNT_TYPE,
  PAGES.PERSONAL_INFO,
  PAGES.DOCUMENTS,
  PAGES.VERIFICATION,
  PAGES.CONFIRMATION
];

export default function App() {
  const [page, setPage]               = useState(PAGES.LANDING);
  const [accountType, setAccountType] = useState(null);
  const [scores, setScores]           = useState(scoreStore.getState());
  const [showHandoff, setShowHandoff] = useState(false);

  // Subscribe to score store
  useEffect(() => {
    return scoreStore.subscribe((state) => {
      setScores(state);
      // Auto-show handoff modal if risk flips to High
      if (state.handoffTriggered && !showHandoff) {
        setShowHandoff(true);
      }
    });
  }, [showHandoff]);

  const goto = (p) => setPage(p);

  const handleRequestHelp = () => {
    scoreStore.triggerHandoff('user_requested');
    setShowHandoff(true);
  };

  const handleHandoffDismiss = () => {
    scoreStore.dismissHandoff();
    setShowHandoff(false);
  };

  const handleHandoffConfirm = () => {
    scoreStore.dismissHandoff();
    setShowHandoff(false);
    // After human handoff confirmed — stay on current page or go to a waiting screen
  };

  const showHUD = HUD_PAGES.includes(page);

  return (
    <>
      {/* ── Active page ── */}
      {page === PAGES.LANDING && (
        <LandingPage onStart={() => { scoreStore.init(); goto(PAGES.ACCOUNT_TYPE); }} />
      )}

      {page === PAGES.ACCOUNT_TYPE && (
        <AccountTypePage
          onBack={() => goto(PAGES.LANDING)}
          onNext={(type) => {
            setAccountType(type);
            scoreStore.setAccountType(type);
            goto(PAGES.PERSONAL_INFO);
          }}
        />
      )}

      {page === PAGES.PERSONAL_INFO && (
        <PersonalInfoPage
          accountType={accountType}
          onBack={() => goto(PAGES.ACCOUNT_TYPE)}
          onNext={() => {
            scoreStore.stepCompleted('personal_info');
            if (scores.riskLevel === 'High') {
              scoreStore.triggerHandoff('high_risk');
              setShowHandoff(true);
            } else {
              goto(PAGES.DOCUMENTS);
            }
          }}
        />
      )}

      {page === PAGES.DOCUMENTS && (
        <DocumentsUploadPage
          onBack={() => goto(PAGES.PERSONAL_INFO)}
          onNext={() => {
            scoreStore.stepCompleted('documents');
            goto(PAGES.VERIFICATION);
          }}
        />
      )}

      {page === PAGES.VERIFICATION && (
        <VerificationPage
          onBack={() => goto(PAGES.DOCUMENTS)}
          onNext={() => {
            scoreStore.stepCompleted('verification');
            goto(PAGES.CONFIRMATION);
          }}
        />
      )}

      {page === PAGES.CONFIRMATION && (
        <ConfirmationPage
          accountType={accountType}
          onBack={() => goto(PAGES.VERIFICATION)}
        />
      )}

      {/* ── Score HUD — shown on all non-landing pages ── */}
      {showHUD && (
        <ScoreHUD onRequestHelp={handleRequestHelp} />
      )}

      {/* ── AI Handoff modal ── */}
      {showHandoff && (
        <AIHandoff
          context={scores.handoffContext}
          onDismiss={handleHandoffDismiss}
          onConfirm={handleHandoffConfirm}
        />
      )}
    </>
  );
}