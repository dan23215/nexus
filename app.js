// ===========================
// NEXUS — Shared Utilities
// ===========================

/**
 * Toggle password visibility
 */
function togglePass(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁';
  }
}

/**
 * Show toast notification
 */
function showToast(message, duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), duration);
}

/**
 * Cookie consent banner
 */
(function initCookieBanner() {
  if (document.cookie.includes('nexus_consent=1')) return;

  const banner = document.createElement('div');
  banner.id = 'cookieBanner';
  banner.style.cssText = `
    position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
    background: #0a0a0f; color: white;
    padding: 16px 24px; border-radius: 16px;
    display: flex; align-items: center; gap: 16px;
    font-family: 'DM Sans', sans-serif; font-size: 13px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    max-width: 680px; width: calc(100% - 40px);
    z-index: 9000; animation: fadeInUp .3s ease;
  `;
  banner.innerHTML = `
    <span style="font-size:20px">🍪</span>
    <p style="flex:1; color:rgba(255,255,255,0.75); line-height:1.5; margin:0">
      Usamos cookies essenciais para o funcionamento da plataforma e, com seu consentimento, cookies analíticos para melhorar a experiência.
      <a href="politica-de-privacidade.html#cookies" style="color:#ede9ff; font-weight:600; text-decoration:underline">Saiba mais</a>
    </p>
    <div style="display:flex; gap:8px; flex-shrink:0">
      <button onclick="rejectCookies()" style="padding:8px 14px; border-radius:100px; background:rgba(255,255,255,0.1); color:rgba(255,255,255,0.7); border:none; cursor:pointer; font-size:12px; font-weight:600; font-family:inherit">Recusar</button>
      <button onclick="acceptCookies()" style="padding:8px 18px; border-radius:100px; background:#5b4fff; color:white; border:none; cursor:pointer; font-size:12px; font-weight:700; font-family:inherit">Aceitar</button>
    </div>
  `;
  document.body.appendChild(banner);
})();

function acceptCookies() {
  document.cookie = 'nexus_consent=1; max-age=31536000; path=/; SameSite=Strict';
  document.cookie = 'nexus_analytics=1; max-age=31536000; path=/; SameSite=Strict';
  const b = document.getElementById('cookieBanner');
  if (b) b.remove();
}

function rejectCookies() {
  document.cookie = 'nexus_consent=0; max-age=31536000; path=/; SameSite=Strict';
  const b = document.getElementById('cookieBanner');
  if (b) b.remove();
}
