/**
 * monitor.js — Woolworths Breach Monitor logic
 *
 * Checks an email against the HaveIBeenPwned API (HIBP v3) and renders
 * results inline. Falls back to a local simulated check if HIBP is
 * unreachable. All processing happens in the user's browser; nothing
 * is sent to any server other than HIBP.
 *
 * HIBP API docs: https://haveibeenpwned.com/API/v3
 */

/* ── Configuration ──────────────────────────────────────────────── */
const HIBP_BASE  = 'https://haveibeenpwned.com/api/v3';
const USER_AGENT = 'Woolworths-Breach-Check/1.0 (github.com/Steve-M365/woolworths-group-contacts)';
const RATE_LIMIT_WAIT_MS = 2000;
const SIMULATED_DELAY_MS = 900;

/* ── Woolworths-related breach names to highlight ───────────────── */
const WOW_BREACH_KEYWORDS = [
  'woolworths',
  'everyday rewards',
  'everydayrewards',
  'wow',
];

/* ── Official Woolworths resources (shown in all results) ───────── */
const WOOLWORTHS_RESOURCES = [
  {
    label: 'Woolworths Privacy Centre',
    url:   'https://www.woolworthsgroup.com.au/au/en/privacy.html',
    note:  'Official incident FAQ & updates',
  },
  {
    label: 'Everyday Rewards',
    url:   'https://www.everyday.com.au',
    note:  'Enable MFA & review account activity',
  },
  {
    label: 'Woolworths Newsroom',
    url:   'https://www.woolworthsgroup.com.au/au/en/our-newsroom.html',
    note:  'Official statements & press releases',
  },
  {
    label: 'ASX Announcements (WOW)',
    url:   'https://www.asx.com.au/asx/share-price-research/company/WOW',
    note:  'Continuous disclosure filings',
  },
];

/* ── Helpers ────────────────────────────────────────────────────── */

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function showFieldError(input, message) {
  const errEl = document.getElementById(input.id + '-error');
  if (errEl) {
    errEl.textContent = message;
    errEl.classList.add('visible');
  }
  input.classList.add('input-error');
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-describedby', errEl?.id || '');
}

function clearFieldError(input) {
  const errEl = document.getElementById(input.id + '-error');
  if (errEl) {
    errEl.textContent = '';
    errEl.classList.remove('visible');
  }
  input.classList.remove('input-error');
  input.removeAttribute('aria-invalid');
  input.removeAttribute('aria-describedby');
}

function isWoolworthsBreach(name) {
  return WOW_BREACH_KEYWORDS.some(kw => name.toLowerCase().includes(kw));
}

function dataClassTag(cls) {
  return `<span class="data-class-tag">${escapeHtml(cls)}</span>`;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

function formatDate(iso) {
  if (!iso) return 'Unknown';
  try {
    const d = new Date(iso + 'T00:00:00+10:00');
    return d.toLocaleDateString('en-AU', {
      day: 'numeric', month: 'long', year: 'numeric',
    });
  } catch {
    return iso;
  }
}

/* ── HIBP API call ──────────────────────────────────────────────── */

async function checkHIBP(email, apiKey) {
  const url = `${HIBP_BASE}/breachedaccount/${encodeURIComponent(email)}`;
  const headers = {
    'User-Agent': USER_AGENT,
    'Accept': 'application/json',
  };
  if (apiKey && apiKey.trim()) {
    headers['hibp-api-key'] = apiKey.trim();
  }

  const response = await fetch(url, { headers, mode: 'cors' });

  if (response.status === 200) {
    const breaches = await response.json();
    return { status: 200, breaches: Array.isArray(breaches) ? breaches : [] };
  }

  if (response.status === 404) {
    return { status: 404, breaches: null };
  }

  return { status: response.status, breaches: null };
}

/* ── Local simulation fallback ──────────────────────────────────── */

function simulateCheck(email) {
  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    hash = ((hash << 5) - hash) + email.charCodeAt(i);
    hash |= 0;
  }
  const affected = Math.abs(hash) % 3 === 0;

  const demoBreaches = affected ? [
    {
      Name: 'WoolworthsGroup_CustomerDB_2026',
      Domain: 'woolworthsgroup.com.au',
      BreachDate: '2026-12-04',
      AddedDate: '2026-12-04',
      PwnCount: 14000000,
      Description: 'Unauthorised access to customer records disclosed by Woolworths Group on 4 December 2026. Affected data: name, date of birth, address, email, phone number, Everyday Rewards card number.',
      DataClasses: ['Email addresses', 'Names', 'Dates of birth', 'Physical addresses', 'Phone numbers', 'Rewards card numbers'],
      IsVerified: true,
      IsSensitive: true,
      IsRetired: false,
      IsSpamList: false,
      IsFabricated: false,
      IsMalware: false,
      IsSubscriptionFree: false,
      LogoPath: 'https://haveibeenpwned.com/Content/Images/PwnedLogos/Woolworths.png',
    },
  ] : [];

  return { simulated: true, affected, breaches: demoBreaches };
}

/* ── Rendering ──────────────────────────────────────────────────── */

function renderResults(email, breaches, simulated = false) {
  const panel = document.getElementById('results-panel');
  const summaryEl = document.getElementById('result-summary');
  const detailsEl  = document.getElementById('result-details');
  const resourcesEl = document.getElementById('result-resources');
  const nextEl     = document.getElementById('result-next-steps');
  const privacyEl  = document.getElementById('privacy-notice');

  panel.classList.add('visible', 'fade-in');

  const hasWoolworthsBreaches = breaches.some(b => isWoolworthsBreach(b.Name));
  const hasAnyBreaches = breaches.length > 0;

  if (simulated) {
    renderSimulatedBanner(summaryEl);
  } else if (!hasAnyBreaches) {
    renderSafe(email, summaryEl, nextEl, resourcesEl);
  } else if (hasWoolworthsBreaches) {
    renderAffected(email, breaches, summaryEl, detailsEl, nextEl, resourcesEl);
  } else {
    renderMixed(email, breaches, summaryEl, detailsEl, nextEl, resourcesEl);
  }

  renderResources(resourcesEl);
  renderPrivacyNotice(privacyEl);

  panel.setAttribute('tabindex', '-1');
  panel.focus({ preventScroll: true });
  panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ── Render helpers ─────────────────────────────────────────────── */

function renderSimulatedBanner(container) {
  container.innerHTML = `
    <div class="result-section" style="border-left: 4px solid var(--color-warning);">
      <span class="status-badge status-badge--warn">⚠️ Simulated Result</span>
      <p style="margin-top:.75rem; font-size:.9rem; color:var(--color-text-primary);">
        HaveIBeenPwned could not be reached, so this is a <strong>simulated demo result</strong>.
        For a real check, try again later or enter a HIBP API key.
      </p>
      <p style="margin-top:.5rem; font-size:.85rem; color:var(--color-text-muted);">
        The simulated check does not reflect your actual breach status.
      </p>
    </div>`;
}

function renderSafe(email, summaryEl, nextEl, resourcesEl) {
  summaryEl.innerHTML = `
    <div class="result-section fade-in" style="border-left: 4px solid var(--color-success);">
      <span class="status-badge status-badge--safe">✅ Not Found</span>
      <p style="margin-top:.75rem; font-size:.9rem; color:var(--color-success);">
        <strong>${escapeHtml(email)}</strong> does not appear in any known breach in HaveIBeenPwned.
      </p>
      <p style="margin-top:.5rem; font-size:.82rem; color:var(--color-text-muted);">
        This is a good sign — but stay vigilant. Monitor your accounts for unusual activity,
        enable MFA everywhere, and keep software updated.
      </p>
    </div>`;

  nextEl.innerHTML = `
    <div class="card">
      <h3 class="card__title">🛡️ Recommended next steps</h3>
      <ol class="step-list">
        <li>Enable multi-factor authentication (MFA) on all accounts that support it.</li>
        <li>Use a unique password for every important account (password manager recommended).</li>
        <li>Monitor for suspicious messages — Woolworths will only contact you via official channels.</li>
        <li>Consider enabling notifications on HaveIBeenPwned for this email: <a href="https://haveibeenpwned.com/NotifyMe" target="_blank" rel="noopener" style="color:var(--color-accent);">haveibeenpwned.com/NotifyMe</a></li>
        <li>Forward suspicious messages to <code style="background:var(--color-bg-elevated);padding:.15rem .5rem;border-radius:var(--radius-sm);border:1px solid var(--color-border);">hoax@woolworths.com.au</code></li>
      </ol>
    </div>`;
}

function renderAffected(email, breaches, summaryEl, detailsEl, nextEl, resourcesEl) {
  const wowBreaches = breaches.filter(b => isWoolworthsBreach(b.Name));
  const otherBreaches = breaches.filter(b => !isWoolworthsBreach(b.Name));

  let html = `<div class="result-section fade-in" style="border-left: 4px solid var(--color-danger);">`;
  html += `<span class="status-badge status-badge--danger">🚨 Breaches Found</span>`;
  html += `<p style="margin-top:.75rem; font-size:.9rem; color:var(--color-danger-text);">
    <strong>${escapeHtml(email)}</strong> appears in <strong>${breaches.length}</strong> known breach${breaches.length > 1 ? 'es' : ''}.</p>`;

  if (wowBreaches.length > 0) {
    html += `<p style="margin-top:.4rem;font-size:.85rem;color:var(--color-text-primary);">
      ⚠️ <strong>${wowBreaches.length} Woolworths-related breach${wowBreaches.length > 1 ? 'es' : ''} detected.</strong></p>`;
  }
  html += `</div>`;
  summaryEl.innerHTML = html;

  let tableRows = breaches.map(b => {
    const dc = Array.isArray(b.DataClasses) ? b.DataClasses : [];
    const date = formatDate(b.BreachDate);
    const wowTag = isWoolworthsBreach(b.Name)
      ? ` <span style="color:var(--color-text-primary);font-size:.75rem;">[Woolworths-related]</span>`
      : '';
    return `<tr>
      <td><strong>${escapeHtml(b.Name)}</strong>${wowTag}<br>
           <span style="font-size:.75rem;color:var(--color-text-muted);">${escapeHtml(b.Domain || '')}</span></td>
      <td style="white-space:nowrap;">${date}</td>
      <td>${dc.map(dataClassTag).join(' ')}</td>
    </tr>`;
  }).join('');

  detailsEl.innerHTML = `
    <div class="result-section fade-in">
      <h3>Breach details</h3>
      <div style="overflow-x:auto;">
        <table class="breach-table">
          <thead>
            <tr>
              <th>Breach</th>
              <th>Date</th>
              <th>Data exposed</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
      </div>
      ${wowBreaches.length > 0 ? `
        <p style="margin-top:.75rem;font-size:.82rem;color:var(--color-text-primary);">
          The Woolworths-related breach${wowBreaches.length > 1 ? 'es' : ''} above likely relates to the
          December 2026 cyber incident. Visit the <a href="https://www.woolworthsgroup.com.au/au/en/privacy.html"
          target="_blank" rel="noopener" style="color:var(--color-accent);">Woolworths Privacy Centre</a> for confirmed details.
        </p>` : ''}
    </div>`;

  nextEl.innerHTML = `
    <div class="card">
      <h3 class="card__title">🚨 Immediate next steps</h3>
      <ol class="step-list">
        <li>Change passwords for affected accounts and any account reusing that password.</li>
        <li>Enable MFA on all accounts, especially email, banking, and Everyday Rewards.</li>
        <li>Monitor accounts for unusual transactions and activity.</li>
        <li>Consider a credit ban with <a href="https://www.equifax.com.au" target="_blank" rel="noopener" style="color:var(--color-accent);">Equifax</a>,
            <a href="https://www.experian.com.au" target="_blank" rel="noopener" style="color:var(--color-accent);">Experian</a>, or
            <a href="https://www.illion.com.au" target="_blank" rel="noopener" style="color:var(--color-accent);">Illion</a>.</li>
        <li>Contact <a href="https://www.idcare.org" target="_blank" rel="noopener" style="color:var(--color-accent);">IDCARE</a> (1800 595 160)
            if your information is misused.</li>
        <li>Report misuse to <a href="https://www.cyber.gov.au" target="_blank" rel="noopener" style="color:var(--color-accent);">ReportCyber</a>.</li>
        <li>Send a breach-notification request to <code style="background:var(--color-bg-elevated);padding:.15rem .5rem;border-radius:var(--radius-sm);border:1px solid var(--color-border);">privacy@woolworths.com.au</code>.</li>
        <li>Forward suspicious messages to <code style="background:var(--color-bg-elevated);padding:.15rem .5rem;border-radius:var(--radius-sm);border:1px solid var(--color-border);">hoax@woolworths.com.au</code>.</li>
      </ol>
    </div>`;
}

function renderMixed(email, breaches, summaryEl, detailsEl, nextEl, resourcesEl) {
  renderAffected(email, breaches, summaryEl, detailsEl, nextEl, resourcesEl);
}

function renderResources(container) {
  if (!container) return;
  const links = WOOLWORTHS_RESOURCES.map(r => `
    <a href="${escapeHtml(r.url)}"
       target="_blank"
       rel="noopener noreferrer"
       class="resource-link"
       aria-label="${escapeHtml(r.label)} — opens in a new tab">
      <span class="resource-link__icon">🔗</span>
      <div class="resource-link__text">
        <span class="resource-link__title">${escapeHtml(r.label)}</span>
        <span class="resource-link__note">${escapeHtml(r.note)}</span>
      </div>
    </a>`).join('');
  container.innerHTML = `
    <div class="card">
      <h3 class="card__title">🏢 Official Woolworths resources</h3>
      ${links}
    </div>`;
}

function renderPrivacyNotice(container) {
  if (!container) return;
  container.innerHTML = `
    <div class="privacy-notice">
      <span style="flex-shrink:0;margin-top:.05rem;">🔒</span>
      <p>
        <strong>Privacy:</strong> Your email is sent directly to
        <a href="https://haveibeenpwned.com" target="_blank" rel="noopener" style="color:var(--color-accent);">HaveIBeenPwned</a>
        from your browser via a direct HTTPS request. It is <strong>not</strong> logged,
        stored, or transmitted by this site. No cookies or tracking are used.
        See the <a href="https://haveibeenpwned.com/Privacy" target="_blank" rel="noopener" style="color:var(--color-accent);">HIBP privacy policy</a>.
      </p>
    </div>`;
}

/* ── Error state rendering ──────────────────────────────────────── */

function renderRateLimited() {
  const panel = document.getElementById('results-panel');
  const summaryEl = document.getElementById('result-summary');
  panel.classList.add('visible', 'fade-in');
  summaryEl.innerHTML = `
    <div class="result-section" style="border-left: 4px solid var(--color-warning);">
      <span class="status-badge status-badge--warn">⏳ Rate Limited</span>
      <p style="margin-top:.75rem; font-size:.9rem; color:var(--color-text-primary);">
        HaveIBeenPwned is rate-limiting requests. Please wait a moment and try again.
      </p>
      <p style="margin-top:.4rem; font-size:.82rem; color:var(--color-text-muted);">
        HIBP limits anonymous requests. Adding an API key removes rate limits.
      </p>
      <button class="btn btn--secondary no-print" style="margin-top:.75rem;"
              onclick="setTimeout(()=>doCheck(), 2000);">
        ⏱ Try again in 2 seconds
      </button>
    </div>`;
}

function renderUnavailable() {
  const panel = document.getElementById('results-panel');
  const summaryEl = document.getElementById('result-summary');
  panel.classList.add('visible', 'fade-in');
  summaryEl.innerHTML = `
    <div class="result-section" style="border-left: 4px solid var(--color-warning);">
      <span class="status-badge status-badge--warn">⚠️ Service Unavailable</span>
      <p style="margin-top:.75rem; font-size:.9rem; color:var(--color-text-primary);">
        HaveIBeenPwned returned an unexpected response. Showing a <strong>simulated result</strong> below.
      </p>
    </div>`;
}

function renderFetchError() {
  const panel = document.getElementById('results-panel');
  const summaryEl = document.getElementById('result-summary');
  panel.classList.add('visible', 'fade-in');
  summaryEl.innerHTML = `
    <div class="result-section" style="border-left: 4px solid var(--color-warning);">
      <span class="status-badge status-badge--warn">⚠️ Unable to Check Right Now</span>
      <p style="margin-top:.75rem; font-size:.9rem; color:var(--color-text-primary);">
        Could not reach HaveIBeenPwned. This may be a network issue, an ad blocker,
        or the service may be temporarily offline.
      </p>
      <p style="margin-top:.4rem; font-size:.82rem; color:var(--color-text-muted);">
        Showing a simulated result below for demonstration purposes.
        For a real check, try again on a different network or with a HIBP API key.
      </p>
    </div>`;
}

/* ── Main check orchestrator ────────────────────────────────────── */

async function doCheck() {
  const emailInput = document.getElementById('email-input');
  const apiKeyInput = document.getElementById('api-key-input');
  const checkBtn = document.getElementById('check-btn');
  const btnText = document.getElementById('check-btn-text');
  const btnSpinner = document.getElementById('check-btn-spinner');

  const email = (emailInput?.value || '').trim();
  const apiKey = apiKeyInput?.value || '';

  clearFieldError(emailInput);

  if (!email) {
    showFieldError(emailInput, 'Please enter your email address.');
    emailInput.focus();
    return;
  }
  if (!isValidEmail(email)) {
    showFieldError(emailInput, 'Please enter a valid email address (e.g. name@example.com).');
    emailInput.focus();
    return;
  }

  checkBtn.disabled = true;
  if (btnText) btnText.textContent = 'Checking…';
  if (btnSpinner) btnSpinner.style.display = 'inline-block';

  const panel = document.getElementById('results-panel');
  panel.classList.remove('visible');

  try {
    const result = await checkHIBP(email, apiKey);

    switch (result.status) {
      case 200:
        renderResults(email, result.breaches, false);
        break;
      case 404:
        renderResults(email, [], false);
        break;
      case 403:
        renderFetchError();
        break;
      case 429:
        renderRateLimited();
        break;
      case 503:
        renderUnavailable();
        break;
      default:
        renderUnavailable();
        break;
    }
  } catch (err) {
    console.warn('[BreachMonitor] HIBP fetch failed:', err.message);
    const sim = simulateCheck(email);
    renderResults(email, sim.breaches, sim.simulated);
  } finally {
    checkBtn.disabled = false;
    if (btnText) btnText.textContent = 'Check';
    if (btnSpinner) btnSpinner.style.display = 'none';
  }
}

/* ── Keyboard shortcut ──────────────────────────────────────────── */
function setupKeyboardShortcut() {
  const emailInput = document.getElementById('email-input');
  if (!emailInput) return;
  emailInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      doCheck();
    }
  });
}

/* ── API key visibility toggle ──────────────────────────────────── */
function setupApiKeyToggle() {
  const toggle = document.getElementById('api-key-toggle');
  const input = document.getElementById('api-key-input');
  if (!toggle || !input) return;
  toggle.addEventListener('click', () => {
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    toggle.textContent = isPassword ? '🙈 Hide' : '👁 Show';
  });
}

/* ── Theme toggle ──────────────────────────────────────────────── */
function setupThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  const saved = localStorage.getItem('breach-monitor-theme');
  if (saved === 'light') {
    document.documentElement.classList.add('light-mode');
    toggle.textContent = '☀️';
  }

  toggle.addEventListener('click', () => {
    const isLight = document.documentElement.classList.toggle('light-mode');
    localStorage.setItem('breach-monitor-theme', isLight ? 'light' : 'dark');
    toggle.textContent = isLight ? '☀️' : '🌙';
  });
}

/* ── Init ───────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const checkBtn = document.getElementById('check-btn');
  if (checkBtn) {
    checkBtn.addEventListener('click', doCheck);
  }
  setupKeyboardShortcut();
  setupApiKeyToggle();
  setupThemeToggle();
});

/* Export for inline onclick handlers in HTML */
window.doCheck = doCheck;
