// Interim Little Miracles public information page.
// A route handler is intentional: it serves static HTML without inheriting the
// marketing site's global advertising pixels, conversion listener or chatbot.
// No forms, analytics, cookies, or third-party resources are added by this route.

const PORTAL_URL = 'https://portal.canadiansurrogacyoptions.com/register/lm';
const PRIVACY_URL = 'https://canadiansurrogacyoptions.com/privacy';

const HTML = `<!doctype html>
<html lang="en-CA">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Little Miracles | Egg donation support</title>
  <meta name="description" content="Explore the next steps with Little Miracles or access your existing secure portal account.">
  <meta name="robots" content="noindex, follow">
  <meta name="theme-color" content="#3D1A6E">
  <style>
    :root {
      color-scheme: light;
      --plum: #3d1a6e;
      --text: #1c0f2e;
      --muted: #4a3560;
      --cream: #fdfaf7;
      --lavender: #e8e0f5;
      --gold: #c9a96e;
      --rose: #f8eee9;
    }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--text); font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; line-height: 1.65; }
    h1, h2 { font-family: Georgia, "Times New Roman", serif; font-weight: 400; line-height: 1.2; }
    h1 { font-size: clamp(2.25rem, 6vw, 4rem); max-width: 14em; margin: 0 auto 1rem; color: var(--plum); }
    h2 { font-size: clamp(1.45rem, 3vw, 1.9rem); margin: .45rem 0 .8rem; color: var(--plum); }
    p { margin: 0 0 1rem; }
    .brand { text-align: center; color: var(--plum); font-family: Georgia, serif; font-size: 1.25rem; letter-spacing: .04em; margin-bottom: 1rem; }
    .brand strong { display: block; font-family: system-ui, sans-serif; text-transform: uppercase; letter-spacing: .24em; font-size: .8rem; font-weight: 650; }
    .hero { text-align: center; padding: clamp(2.5rem, 7vw, 5rem) 1.25rem 2.75rem; background: linear-gradient(145deg, var(--rose), var(--cream) 72%); }
    .intro { max-width: 39rem; margin: 0 auto; color: var(--muted); font-size: 1.05rem; }
    .rule { height: 2px; width: 3rem; background: var(--gold); margin: 1.15rem auto 1.4rem; }
    .wrap { max-width: 65rem; padding: 0 1.25rem 3rem; margin: 0 auto; }
    .cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem; }
    .card { min-width: 0; display: flex; align-items: flex-start; flex-direction: column; padding: clamp(1.3rem, 3.6vw, 2rem); background: #fff; border: 1px solid var(--lavender); border-radius: 1rem; }
    .card p { color: var(--muted); }
    .eyebrow { font-size: .78rem; letter-spacing: .15em; text-transform: uppercase; font-weight: 650; color: var(--muted); margin-bottom: .4rem; }
    .button { display: inline-flex; justify-content: center; align-items: center; border-radius: 2rem; background: var(--plum); color: #fff; padding: .85rem 1.25rem; min-height: 3rem; max-width: 100%; text-align: center; line-height: 1.4; text-decoration: none; font-weight: 650; overflow-wrap: anywhere; }
    .card .button { margin-top: auto; }
    .button:hover { background: #6b3fa0; }
    .button:focus-visible, .privacy:focus-visible { outline: 3px solid var(--plum); outline-offset: 4px; }
    .tip { display: block; font-size: .88rem; color: var(--muted); margin-top: .8rem; }
    .return { margin-top: 1.25rem; padding: clamp(1.3rem, 3vw, 2rem); background: var(--lavender); border-radius: 1rem; }
    .return h2 { margin-top: 0; }
    .return p { color: var(--muted); }
    .notice { text-align: center; margin: 1.8rem auto 0; max-width: 41rem; color: var(--muted); font-size: .95rem; }
    .privacy { color: var(--plum); text-decoration: underline; text-underline-offset: .2em; display: inline-block; margin-top: .4rem; }
    @media (max-width: 660px) {
      .cards { grid-template-columns: minmax(0, 1fr); gap: .9rem; }
      .hero { padding-bottom: 2rem; }
      .button { width: 100%; }
      .wrap { padding-left: 1rem; padding-right: 1rem; }
    }
  </style>
</head>
<body>
  <main>
    <header class="hero">
      <div class="brand" aria-label="Little Miracles">little <strong>Miracles</strong></div>
      <div class="rule" aria-hidden="true"></div>
      <h1>Where hope grows, miracles blossom.</h1>
      <p class="intro">Considering egg donation or exploring donor eggs to grow your family? Little Miracles can help you understand the process and take the next step, with respect for your privacy and choices.</p>
    </header>
    <div class="wrap">
      <div class="cards">
        <section class="card" aria-labelledby="donor-title">
          <p class="eyebrow">For egg donors</p>
          <h2 id="donor-title">I’m interested in becoming an egg donor.</h2>
          <p>Begin with our Little Miracles portal. Applying is not a commitment to donate or a medical clearance. Eligibility and medical screening are reviewed individually.</p>
          <a class="button" href="${PORTAL_URL}" rel="noreferrer">Open donor registration</a>
          <span class="tip">On the next screen, select Egg donor.</span>
        </section>
        <section class="card" aria-labelledby="parent-title">
          <p class="eyebrow">For intended parents</p>
          <h2 id="parent-title">I’m exploring donor eggs.</h2>
          <p>Get started by creating your Little Miracles portal account. The team can help you understand the next steps and donor profile options.</p>
          <a class="button" href="${PORTAL_URL}" rel="noreferrer">Open intended parent registration</a>
          <span class="tip">On the next screen, select Intended parent.</span>
        </section>
      </div>
      <section class="return" aria-labelledby="return-title">
        <h2 id="return-title">Already registered?</h2>
        <p>Open the portal, select Sign in, and use the email address on your existing account. There’s no need to create a second account.</p>
        <a class="button" href="${PORTAL_URL}" rel="noreferrer">Open portal to sign in</a>
      </section>
      <footer class="notice">
        <p>We’re updating our website. The Little Miracles portal remains available. Please don’t send medical records or identification through ordinary email.</p>
        <a class="privacy" href="${PRIVACY_URL}" rel="noreferrer">Canadian Surrogacy Options privacy policy</a>
      </footer>
    </div>
  </main>
</body>
</html>`;

export function GET(): Response {
  return new Response(HTML, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, follow',
    },
  });
}
