'use client';

// ============================================================
// GA4 — Google Analytics 4 (Enhanced Setup)
// ============================================================
// The base gtag.js script is already loaded in layout.tsx.
// This provider adds enhanced measurement features:
//   - Scroll depth tracking
//   - Outbound click tracking
//   - File download tracking
//   - Page visibility tracking
//
// GA4 Measurement ID: Already set as NEXT_PUBLIC_GA4_MEASUREMENT_ID
// Currently hardcoded in layout.tsx as G-7KYD1RMSV9
// ============================================================

import { useEffect } from 'react';
import { trackAIReferral } from './events';
import { attributionParams } from './attribution';

const GA4_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || '';

export function GA4Provider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!GA4_ID || GA4_ID === 'G-7KYD1RMSV9') {
      // Already loaded via layout.tsx inline script
      // This provider just adds enhanced features
    }

    // Track AI answer-engine referrals once per session (measurable attribution only)
    attributionParams(); // retain the initial visit before a later client navigation
    let tries = 0;
    const referralTimer = window.setInterval(() => {
      if (typeof window.gtag === 'function' || ++tries >= 30) {
        window.clearInterval(referralTimer);
        if (typeof window.gtag === 'function') trackAIReferral();
      }
    }, 100);

    // Track page visibility changes (engagement signal)
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden' && typeof window.gtag === 'function') {
        window.gtag('event', 'page_exit', {
          event_category: 'engagement',
          event_label: document.title,
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => { window.clearInterval(referralTimer); document.removeEventListener('visibilitychange', handleVisibility); };
  }, []);

  return <>{children}</>;
}
