'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { trackLead } from '@/lib/track';
import styles from './GuidesStrip.module.css';

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

function loadRecaptcha() {
  if (!SITE_KEY || document.getElementById('recaptcha-script')) return;
  const s = document.createElement('script');
  s.id = 'recaptcha-script';
  s.src = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`;
  s.async = true;
  document.head.appendChild(s);
}

async function getToken(action: string): Promise<string | null> {
  if (!SITE_KEY || !window.grecaptcha) return null;
  try {
    return await window.grecaptcha.execute(SITE_KEY, { action });
  } catch {
    return null;
  }
}

export default function GuidesStrip() {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [pdfUrl, setPdfUrl] = useState('');
  const [error, setError] = useState('');
  const [website, setWebsite] = useState('');

  useEffect(() => {
    loadRecaptcha();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const captchaToken = await getToken('guides_strip');
    try {
      const res = await fetch('/api/ip-cost-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, email, captchaToken, website }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setPdfUrl(data.pdfUrl);
      trackLead({ type: 'Intended Parent', source: 'guides_strip' });
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={styles.strip}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Free resources</p>
        <h2 className={styles.heading}>
          From hope to heartbeat to home.
        </h2>
        <p className={styles.sub}>
          Whether you&rsquo;re building a family or helping one grow, we made these guides
          for you. Free to download, free to share.
        </p>
        <div className={styles.guideCards}>
          <Link href="/intended-parents" className={styles.guideCard}>
            <span className={styles.guideCardLabel}>For Intended Parents</span>
            <span className={styles.guideCardTitle}>IP Program Overview</span>
            <span className={styles.guideCardDesc}>Programs, process, and what to expect from start to finish.</span>
            <span className={styles.guideCardCta}>View the overview &rarr;</span>
          </Link>
          <Link href="/surrogates#readiness-guide" className={styles.guideCard}>
            <span className={styles.guideCardLabel}>For Surrogates</span>
            <span className={styles.guideCardTitle}>Surrogate Readiness Guide</span>
            <span className={styles.guideCardDesc}>Everything you need to know before applying, including eligibility and screening.</span>
            <span className={styles.guideCardCta}>Read the guide &rarr;</span>
          </Link>
        </div>
        <div className={styles.links}>
          <Link href="/intended-parents#refund-policy" className={styles.guideLink}>
            📄 Refund &amp; Protection Policy
          </Link>
        </div>
        <div id="cost-guide" className={styles.emailCapture}>
          <p className={styles.emailLabel}>
            Or get the Canadian Surrogacy Cost Guide sent to your inbox:
          </p>
          {pdfUrl ? (
            <div>
              <p className={styles.formSuccess}>
                Your guide is ready. Download it now, and we&rsquo;ll send a copy to your inbox too.
              </p>
              <a href={pdfUrl} download className={styles.guideLink}>
                Download the Cost Guide &rarr;
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.emailForm} noValidate>
              <input
                type="text"
                name="website"
                value={website}
                onChange={e => setWebsite(e.target.value)}
                style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <input
                className={styles.emailInput}
                type="text"
                placeholder="First name"
                value={firstName}
                onChange={e => setFirstName(e.target.value)}
                required
              />
              <input
                className={styles.emailInput}
                type="email"
                placeholder="Email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <button type="submit" disabled={loading} className={styles.emailBtn}>
                {loading ? 'Sending...' : 'Send Me the Guide'}
              </button>
            </form>
          )}
          {error && <p className={styles.formError}>{error}</p>}
        </div>
      </div>
    </section>
  );
}
