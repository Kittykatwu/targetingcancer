// Archery Rx — sign-up form (Web3Forms) with layered spam protection:
//   1. Destination email never appears in the page (Web3Forms access key instead).
//   2. hCaptcha (enforced server-side once enabled in the Web3Forms dashboard).
//   3. Two honeypot fields: if a bot fills either, we show "success" and send nothing.
//   4. Time trap: submissions within 4 seconds of page load are treated as bots.
//   5. One submission per minute per browser tab.
//   6. Length limits and email validation (HTML attributes + checks below).
(function () {
  var form = document.getElementById('signup-form');
  if (!form) return;

  var ENDPOINT = 'https://api.web3forms.com/submit';
  var MIN_FILL_MS = 4000;
  var COOLDOWN_MS = 60000;
  var STORE_KEY = 'arx-last-submit';
  var loadedAt = Date.now();
  var cfg = window.ARX_CONFIG || {};
  var key = String(cfg.web3formsAccessKey || '').trim();
  var statusEl = form.querySelector('[data-status]');
  var btn = form.querySelector('button[type="submit"]');
  var fields = form.querySelector('[data-fields]');

  function setStatus(msg, kind) {
    statusEl.textContent = msg || '';
    statusEl.className = 'form-status' + (kind ? ' is-' + kind : '');
  }
  function safeGet(k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  function showSuccess() {
    form.classList.add('is-sent');
    var h = form.querySelector('.form-success h2, .form-success h3');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
  }

  // Pre-select "I am…" from ?role= (e.g. press page links to ?role=press).
  try {
    var role = new URLSearchParams(window.location.search).get('role');
    var sel = form.elements.role;
    if (role && sel) {
      for (var i = 0; i < sel.options.length; i++) if (sel.options[i].value === role) sel.value = role;
    }
  } catch (e) { /* old browser */ }

  if (!key) {
    if (fields) fields.disabled = true;
    btn.disabled = true;
    var notice = form.querySelector('[data-not-configured]');
    if (notice) notice.hidden = false;
    return;
  }

  form.elements.access_key.value = key;
  var s = document.createElement('script');
  s.src = 'https://web3forms.com/client/script.js';
  s.async = true; s.defer = true;
  document.head.appendChild(s);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    setStatus('');

    // Honeypots and time trap: pretend it worked, send nothing.
    var hpCheck = form.elements.botcheck;
    var hpText = form.elements.website;
    if ((hpCheck && hpCheck.checked) || (hpText && hpText.value)) { showSuccess(); return; }
    if (Date.now() - loadedAt < MIN_FILL_MS) { showSuccess(); return; }

    if (!form.checkValidity()) { form.reportValidity(); return; }
    var email = form.elements.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setStatus('Please enter a valid email address.', 'error'); form.elements.email.focus(); return;
    }

    var last = Number(safeGet(STORE_KEY) || 0);
    if (last && Date.now() - last < COOLDOWN_MS) {
      setStatus('Thanks — we already have your message. Please wait a minute before sending another.', 'error'); return;
    }

    var captcha = form.querySelector('textarea[name="h-captcha-response"]');
    if (captcha && !captcha.value) { setStatus('Please complete the captcha.', 'error'); return; }

    var data = {};
    new FormData(form).forEach(function (v, k) { if (k !== 'website') data[k] = typeof v === 'string' ? v.trim() : v; });
    var roleLabel = form.elements.role && form.elements.role.selectedIndex > 0
      ? form.elements.role.options[form.elements.role.selectedIndex].text : 'General';
    data.subject = 'Archery Rx sign-up — ' + roleLabel;
    data.from_name = 'Archery Rx website';

    btn.disabled = true;
    setStatus('Sending…');
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (r) { return r.json().catch(function () { return { success: false }; }); })
      .then(function (json) {
        if (json && json.success) {
          safeSet(STORE_KEY, String(Date.now()));
          form.reset();
          showSuccess();
        } else {
          var msg = (json && (json.message || (json.body && json.body.message))) || 'Something went wrong.';
          setStatus(msg + ' Please try again in a moment.', 'error');
        }
      })
      .catch(function () { setStatus('Network error — please check your connection and try again.', 'error'); })
      .then(function () {
        btn.disabled = false;
        if (window.hcaptcha && typeof window.hcaptcha.reset === 'function') { try { window.hcaptcha.reset(); } catch (e) { /* ignore */ } }
      });
  });
})();
