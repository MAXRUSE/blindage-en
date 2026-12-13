// Blindage — minimal cookie banner, no dependencies, compliant with the rules of module 04:
//  - no non-essential script before consent (they are written as type="text/plain")
//  - "Reject all" as easy as "Accept all", closing = rejecting
//  - choice per category, remembered for 6 months with its date (proof), "Manage cookies" link
// Usage: see example.html.
(function () {
  'use strict';
  var KEY = 'cookie-consent';
  var VERSION = 1;                       // increment if you add a category: the banner reappears
  var MAX_AGE_MS = 182 * 24 * 3600 * 1000; // about 6 months
  var CATEGORIES = {                     // adapt: one entry per purpose actually used
    analytics: 'Audience measurement',
    marketing: 'Advertising',
    media: 'Third-party content (videos, maps)'
  };

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      if (c && c.v === VERSION && Date.now() - c.at < MAX_AGE_MS) return c;
    } catch (e) {}
    return null;
  }

  function save(choices) {
    var c = { v: VERSION, at: Date.now(), choices: choices };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    return c;
  }

  // Enables the allowed <script type="text/plain" data-consent="category"> scripts.
  function apply(c) {
    document.querySelectorAll('script[type="text/plain"][data-consent]').forEach(function (old) {
      if (!c.choices[old.dataset.consent]) return;
      var s = document.createElement('script');
      for (var i = 0; i < old.attributes.length; i++) {
        var a = old.attributes[i];
        if (a.name !== 'type' && a.name !== 'data-consent') s.setAttribute(a.name, a.value);
      }
      s.text = old.text;
      old.replaceWith(s);
    });
    document.dispatchEvent(new CustomEvent('cookie-consent', { detail: c.choices }));
  }

  function all(value) {
    var o = {};
    Object.keys(CATEGORIES).forEach(function (k) { o[k] = value; });
    return o;
  }

  function close(box, choices) {
    var c = save(choices);
    box.remove();
    apply(c);
  }

  function show() {
    var old = document.getElementById('cc-box');
    if (old) old.remove();
    var current = (read() || { choices: all(false) }).choices;

    var box = document.createElement('div');
    box.id = 'cc-box';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-labelledby', 'cc-title');
    box.setAttribute('aria-modal', 'false');

    var rows = Object.keys(CATEGORIES).map(function (k) {
      return '<label class="cc-row"><input type="checkbox" name="' + k + '"' +
        (current[k] ? ' checked' : '') + '> ' + CATEGORIES[k] + '</label>';
    }).join('');

    box.innerHTML =
      '<button type="button" class="cc-x" aria-label="Close and reject">×</button>' +
      '<p id="cc-title" class="cc-title">Cookies</p>' +
      '<p>We use cookies to measure audience and improve the site, only if you agree. ' +
      '<a href="/cookie-policy">Learn more</a></p>' +
      '<details><summary>Customize</summary>' + rows +
      '<button type="button" class="cc-btn" data-act="save">Save my choices</button></details>' +
      '<div class="cc-actions">' +
      '<button type="button" class="cc-btn" data-act="deny">Reject all</button>' +
      '<button type="button" class="cc-btn" data-act="accept">Accept all</button></div>';

    box.addEventListener('click', function (e) {
      var t = e.target;
      if (t.classList.contains('cc-x') || t.dataset.act === 'deny') return close(box, all(false));
      if (t.dataset.act === 'accept') return close(box, all(true));
      if (t.dataset.act === 'save') {
        var picked = {};
        box.querySelectorAll('input[type="checkbox"]').forEach(function (i) { picked[i.name] = i.checked; });
        return close(box, picked);
      }
    });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(box, all(false)); });

    document.body.appendChild(box);
    box.querySelector('[data-act="deny"]').focus();
  }

  // "Manage cookies" link: <a href="#" data-cookie-settings>Manage cookies</a>
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (link) { e.preventDefault(); show(); }
  });

  function init() {
    var c = read();
    if (c) apply(c); else show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
