export type FirstTouch = { source: string; medium: string; ai: string; capturedAt: number };
const key = 'tz_materials_first_touch_v1';
const maxAge = 90 * 24 * 60 * 60 * 1000;

export function detectAI(source: string): string | null {
  try {
    const { hostname, pathname } = new URL(source);
    const host = hostname.toLowerCase();
    const matches = (domain: string) => host === domain || host.endsWith('.' + domain);
    if (matches('chatgpt.com') || host === 'chat.openai.com') return 'chatgpt';
    if (matches('perplexity.ai')) return 'perplexity';
    if (matches('claude.ai')) return 'claude';
    if (matches('gemini.google.com')) return 'gemini';
    if (matches('copilot.microsoft.com') || (matches('bing.com') && /^\/(copilot|chat)(\/|$)/i.test(pathname))) return 'copilot';
    if (matches('grok.com')) return 'grok';
    if (matches('you.com')) return 'you';
    if (matches('phind.com')) return 'phind';
  } catch { /* missing/invalid referrer: unmeasurable */ }
  return null;
}

function classify(): FirstTouch {
  const ref = document.referrer;
  const ai = detectAI(ref);
  // Only keep coarse source labels; never store user identifiers, arbitrary query values or full referrer URLs.
  const parameters = new URLSearchParams(location.search);
  const knownSources: Record<string,string> = {chatgpt:'chatgpt', 'chatgpt.com':'chatgpt', perplexity:'perplexity', 'perplexity.ai':'perplexity', claude:'claude', 'claude.ai':'claude', gemini:'gemini', copilot:'copilot', google:'google', bing:'bing', facebook:'facebook', instagram:'instagram', linkedin:'linkedin', newsletter:'email'};
  const campaign = knownSources[(parameters.get('utm_source') || '').toLowerCase()];
  let source = ai || campaign || 'direct_or_unknown';
  let medium = ai ? 'ai_referral' : campaign ? 'tagged_campaign' : 'unknown';
  if (!ai && !campaign && ref) {
    try {
      const host = new URL(ref).hostname;
      if (host === location.hostname) { source = 'direct_or_unknown'; }
      else if (/^(www\.)?google\.[a-z.]+$/.test(host)) { source = 'google'; medium = 'organic_or_unknown'; }
      else if (/(^|\.)bing\.com$/.test(host)) { source = 'bing'; medium = 'organic_or_unknown'; }
      else { source = 'external_referral'; medium = 'referral'; }
    } catch { /* unknown */ }
  }
  return {source, medium, ai: ai || 'not_observed', capturedAt: Date.now()};
}

export function firstTouch(): FirstTouch | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const previous = JSON.parse(raw) as FirstTouch;
      if (Number.isFinite(previous.capturedAt) && Date.now() >= previous.capturedAt && Date.now() - previous.capturedAt < maxAge && typeof previous.source === 'string') return previous;
    }
  } catch { /* storage disabled */ }
  const value = classify();
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* current visit only */ }
  return value;
}

export function attributionParams(): Record<string,string> {
  const first = firstTouch();
  return first ? { first_touch_source: first.source, first_touch_medium: first.medium, first_touch_ai: first.ai, current_ai_referrer: detectAI(document.referrer) || 'not_observed' } : {};
}
