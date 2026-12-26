/* ==========================================================================
   EDU-X — Shared UI layer
   Header, footer, icons, course cards, auth modal, demo accounts,
   enrollment state, toasts, accordions, and reveal animations.
   ========================================================================== */
(function (window, document) {
  'use strict';

  var E = window.EDUX;
  var ICONS = E.ICONS;

  /* ---------- Tiny helpers ---------- */
  function qs(selector, root) { return (root || document).querySelector(selector); }
  function qsa(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

  function icon(name, className) {
    var body = ICONS[name] || ICONS.info;
    return '<svg class="icon' + (className ? ' ' + className : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function courseUrl(id) {
    return 'course.html?course=' + encodeURIComponent(id);
  }

  function initialsFromName(name) {
    var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'EX';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  function firstName(name) {
    return String(name || '').trim().split(/\s+/)[0] || 'Learner';
  }

  /* ---------- Storage (graceful fallback when localStorage is blocked) ---------- */
  var memoryStore = {};
  var KEYS = {
    user: 'edux.user.v1',
    profile: 'edux.profile.v1.',
    enroll: 'edux.enrollments.v1.'
  };

  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : null; }
  }
  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) { memoryStore[key] = value; }
  }
  function storageRemove(key) {
    try { window.localStorage.removeItem(key); } catch (err) { delete memoryStore[key]; }
  }
  function readJSON(key, fallback) {
    try {
      var raw = storageGet(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) { return fallback; }
  }
  function writeJSON(key, value) {
    storageSet(key, JSON.stringify(value));
  }

  function getUser() {
    var user = readJSON(KEYS.user, null);
    if (user && typeof user.email === 'string' && typeof user.name === 'string') return user;
    return null;
  }
  function setUser(user) {
    if (user) writeJSON(KEYS.user, { name: user.name, email: user.email });
    else storageRemove(KEYS.user);
  }

  function getEnrollments(email) {
    var key = String(email || '').toLowerCase();
    var list = readJSON(KEYS.enroll + key, []);
    if (!Array.isArray(list)) return [];
    return list.filter(function (id) { return !!E.findCourse(id); });
  }
  function isEnrolled(courseId) {
    var user = getUser();
    return !!user && getEnrollments(user.email).indexOf(courseId) !== -1;
  }
  function enrollCourse(courseId) {
    var user = getUser();
    if (!user || !E.findCourse(courseId)) return false;
    var list = getEnrollments(user.email);
    if (list.indexOf(courseId) === -1) {
      list.push(courseId);
      writeJSON(KEYS.enroll + user.email.toLowerCase(), list);
      document.dispatchEvent(new CustomEvent('edux:enrollments-changed', { detail: { courseId: courseId } }));
    }
    return true;
  }

  /* ---------- Navigation & shell ---------- */
  var NAV_ITEMS = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'courses', label: 'Courses', href: 'courses.html' },
    { id: 'exam', label: 'Placement Exam', href: 'placement-exam.html' },
    { id: 'about', label: 'About', href: 'about.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' }
  ];

  var currentPage = '';
  function isActive(id) {
    if (id === 'courses' && currentPage === 'course') return true;
    return id === currentPage;
  }

  function brandMarkup(extraClass) {
    return '<a class="brand' + (extraClass ? ' ' + extraClass : '') + '" href="index.html" aria-label="EDU-X — Home">' +
      '<span class="brand-mark"><img src="assets/img/logo-mark.png" alt="" width="40" height="40"></span>' +
      '<span class="brand-text">EDU-X</span>' +
      '</a>';
  }

  function desktopAuthMarkup() {
    var user = getUser();
    if (!user) {
      return '<button type="button" class="btn btn--ghost btn--sm" data-open-auth="login">Log In</button>' +
        '<button type="button" class="btn btn--navy btn--sm" data-open-auth="signup">Sign Up ' + icon('arrow-right') + '</button>';
    }
    return '<div class="account">' +
      '<button type="button" class="account-btn" data-account-toggle aria-expanded="false" aria-controls="account-menu">' +
        '<span class="avatar" aria-hidden="true">' + escapeHtml(initialsFromName(user.name)) + '</span>' +
        '<span class="account-name">' + escapeHtml(firstName(user.name)) + '</span>' +
        icon('chevron-down', 'account-chevron') +
      '</button>' +
      '<div class="account-menu" id="account-menu" hidden>' +
        '<div class="account-menu-head">' +
          '<span class="avatar avatar--lg" aria-hidden="true">' + escapeHtml(initialsFromName(user.name)) + '</span>' +
          '<div><strong>' + escapeHtml(user.name) + '</strong><span>' + escapeHtml(user.email) + '</span></div>' +
        '</div>' +
        '<a class="account-menu-link" href="courses.html#my-learning">' + icon('book') + ' My Learning</a>' +
        '<button type="button" class="account-menu-link" data-action="logout">' + icon('log-out') + ' Sign Out</button>' +
      '</div>' +
    '</div>';
  }

  function mobileAuthMarkup() {
    var user = getUser();
    if (!user) {
      return '<div class="mobile-auth-actions">' +
        '<button type="button" class="btn btn--outline btn--block" data-open-auth="login">Log In</button>' +
        '<button type="button" class="btn btn--cyan btn--block" data-open-auth="signup">Sign Up Free</button>' +
      '</div>';
    }
    return '<div class="mobile-account">' +
      '<div class="mobile-account-head">' +
        '<span class="avatar" aria-hidden="true">' + escapeHtml(initialsFromName(user.name)) + '</span>' +
        '<div><strong>' + escapeHtml(user.name) + '</strong><span>' + escapeHtml(user.email) + '</span></div>' +
      '</div>' +
      '<a class="btn btn--outline btn--block" href="courses.html#my-learning">' + icon('book') + ' My Learning</a>' +
      '<button type="button" class="btn btn--ghost btn--block" data-action="logout">' + icon('log-out') + ' Sign Out</button>' +
    '</div>';
  }

  function renderHeader() {
    var mount = qs('#site-header');
    if (!mount) return;
    var links = NAV_ITEMS.map(function (item) {
      var active = isActive(item.id);
      return '<a class="nav-link' + (active ? ' is-active' : '') + '" href="' + item.href + '"' + (active ? ' aria-current="page"' : '') + '>' + item.label + '</a>';
    }).join('');
    var mobileLinks = NAV_ITEMS.map(function (item) {
      var active = isActive(item.id);
      return '<a class="mobile-link' + (active ? ' is-active' : '') + '" href="' + item.href + '"' + (active ? ' aria-current="page"' : '') + '>' + item.label + icon('arrow-up-right') + '</a>';
    }).join('');

    mount.outerHTML =
      '<header class="site-header" id="site-header">' +
        '<div class="container header-inner">' +
          brandMarkup() +
          '<nav class="primary-nav" aria-label="Primary navigation">' + links + '</nav>' +
          '<div class="header-actions" id="header-actions">' + desktopAuthMarkup() + '</div>' +
          '<button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="mobile-menu">' +
            '<span class="sr-only">Open menu</span>' + icon('menu') +
          '</button>' +
        '</div>' +
        '<div class="mobile-menu" id="mobile-menu" hidden>' +
          '<nav class="mobile-nav" aria-label="Mobile navigation">' + mobileLinks + '</nav>' +
          '<div class="mobile-auth" id="mobile-auth">' + mobileAuthMarkup() + '</div>' +
        '</div>' +
      '</header>';
  }

  function renderFooter() {
    var mount = qs('#site-footer');
    if (!mount) return;
    mount.outerHTML =
      '<footer class="site-footer" id="site-footer">' +
        '<div class="container footer-grid">' +
          '<div class="footer-brand">' +
            '<a class="footer-logo" href="index.html" aria-label="EDU-X — Home">' +
              '<img src="assets/img/logo.png" alt="EDU-X logo" width="150" height="150" decoding="async">' +
            '</a>' +
            '<p>Empowering the next generation of software engineers with hands-on, mentor-led coding education.</p>' +
            '<div class="footer-tags"><span>Project-based</span><span>Mentor-led</span><span>Career-ready</span></div>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h3>Explore</h3>' +
            '<a href="index.html">Home</a>' +
            '<a href="courses.html">All Courses</a>' +
            '<a href="placement-exam.html">Placement Exam</a>' +
            '<a href="courses.html#my-learning">My Learning</a>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h3>Company</h3>' +
            '<a href="about.html">About EDU-X</a>' +
            '<a href="contact.html">Contact</a>' +
            '<a href="contact.html#faqs">FAQs</a>' +
            '<a href="about.html#approach">Our Approach</a>' +
          '</div>' +
          '<div class="footer-col footer-contact">' +
            '<h3>Get in touch</h3>' +
            '<a href="mailto:admissions@edu-x.academy">' + icon('mail') + ' admissions@edu-x.academy</a>' +
            '<p>' + icon('pin') + ' San Francisco · Remote Worldwide</p>' +
            '<p>' + icon('clock') + ' Mon–Fri · 9am–6pm PT</p>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<div class="container footer-bottom-inner">' +
            '<p>© 2026 EDU-X Academy. All rights reserved.</p>' +
            '<p class="footer-mono">BUILT FOR FUTURE ENGINEERS</p>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  function refreshAuthUI() {
    var headerActions = qs('#header-actions');
    if (headerActions) headerActions.innerHTML = desktopAuthMarkup();
    var mobileAuth = qs('#mobile-auth');
    if (mobileAuth) mobileAuth.innerHTML = mobileAuthMarkup();
  }

  function closeAccountMenu() {
    qsa('.account-menu').forEach(function (menu) { menu.hidden = true; });
    qsa('[data-account-toggle]').forEach(function (btn) { btn.setAttribute('aria-expanded', 'false'); });
  }

  function closeMobileMenu() {
    var toggle = qs('#nav-toggle');
    var menu = qs('#mobile-menu');
    var header = qs('.site-header');
    if (!toggle || !menu) return;
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<span class="sr-only">Open menu</span>' + icon('menu');
    if (header) header.classList.remove('menu-open');
  }

  function toggleMobileMenu() {
    var toggle = qs('#nav-toggle');
    var menu = qs('#mobile-menu');
    var header = qs('.site-header');
    if (!toggle || !menu) return;
    var willOpen = menu.hidden;
    if (willOpen) {
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      toggle.innerHTML = '<span class="sr-only">Close menu</span>' + icon('close');
      if (header) header.classList.add('menu-open');
    } else {
      closeMobileMenu();
    }
  }

  /* ---------- Toasts ---------- */
  function toast(message, tone) {
    var region = qs('#toast-region');
    if (!region) return;
    var el = document.createElement('div');
    el.className = 'toast toast--' + (tone || 'success');
    el.setAttribute('role', 'status');
    var iconName = tone === 'info' ? 'info' : 'check-circle';
    el.innerHTML = icon(iconName) + '<span>' + escapeHtml(message) + '</span>';
    region.appendChild(el);
    window.setTimeout(function () {
      el.classList.add('is-leaving');
      window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 260);
    }, 4200);
  }

  /* ---------- Course cards (shared) ---------- */
  function courseCover(course, modifier) {
    return '<div class="course-cover tone-' + escapeHtml(course.tone) + (modifier ? ' course-cover--' + modifier : '') + '" aria-hidden="true">' +
      '<span class="course-cover-grid"></span>' +
      '<span class="course-mark">' + icon(course.icon) + '</span>' +
      '<span class="course-cover-cat">' + escapeHtml(course.categoryLabel) + '</span>' +
      '<span class="course-glyph">' + escapeHtml(course.glyph) + '</span>' +
    '</div>';
  }

  function courseCard(course, options) {
    options = options || {};
    var delay = typeof options.index === 'number' ? ' style="--reveal-delay:' + Math.min(options.index, 7) * 55 + 'ms"' : '';
    return '<a class="course-card reveal' + (options.compact ? ' course-card--compact' : '') + '" href="' + courseUrl(course.id) + '"' + delay + '>' +
      courseCover(course) +
      '<div class="course-body">' +
        '<div class="course-meta">' +
          '<span class="badge badge--' + course.level.toLowerCase() + '">' + escapeHtml(course.level) + '</span>' +
          '<span class="course-duration">' + icon('clock') + course.weeks + ' weeks</span>' +
        '</div>' +
        '<h3 class="course-title">' + escapeHtml(course.title) + '</h3>' +
        '<p class="course-desc">' + escapeHtml(course.short) + '</p>' +
        '<div class="course-foot">' +
          '<span class="course-rating" aria-label="Rated ' + course.rating + ' out of 5 from ' + course.reviews + ' reviews">' + icon('star') + '<strong>' + course.rating.toFixed(1) + '</strong><span>(' + E.formatNumber(course.reviews) + ')</span></span>' +
          '<span class="course-link">View Course ' + icon('arrow-right') + '</span>' +
        '</div>' +
      '</div>' +
    '</a>';
  }

  /* ---------- Accordions (event delegation, works for dynamic content) ---------- */
  function setAccordionState(trigger, expanded) {
    var panelId = trigger.getAttribute('aria-controls');
    var panel = panelId ? document.getElementById(panelId) : null;
    var item = trigger.closest('.accordion-item');
    trigger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    if (panel) panel.hidden = !expanded;
    if (item) item.classList.toggle('is-open', expanded);
  }

  function handleAccordionClick(trigger) {
    var expanded = trigger.getAttribute('aria-expanded') === 'true';
    var group = trigger.closest('[data-accordion-single]');
    if (group && !expanded) {
      qsa('.accordion-trigger', group).forEach(function (other) {
        if (other !== trigger) setAccordionState(other, false);
      });
    }
    setAccordionState(trigger, !expanded);
  }

  /* ---------- Reveal on scroll / load ---------- */
  var revealObserver = null;
  var revealFallbackTimer = null;

  function showAllReveals() {
    qsa('.reveal').forEach(function (node) { node.classList.add('is-visible'); });
  }

  function initReveal(root) {
    var scope = root || document;
    var nodes = qsa('.reveal:not(.is-visible)', scope);
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      nodes.forEach(function (node) { node.classList.add('is-visible'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
    }
    nodes.forEach(function (node) { revealObserver.observe(node); });

    /* Safety net: never leave content hidden if the observer is interrupted
       (printing, full-page capture, anchor jumps, unusual embeds). */
    window.clearTimeout(revealFallbackTimer);
    revealFallbackTimer = window.setTimeout(showAllReveals, 1300);
  }

  /* ---------- Auth modal ---------- */
  var modalState = { lastFocus: null, pendingCourse: null, mode: 'login' };

  function findFocusable(root) {
    return qsa('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])', root).filter(function (el) {
      return !el.hidden && el.offsetParent !== null;
    });
  }

  function closeModal(skipRestore) {
    var root = qs('#modal-root');
    if (!root || !root.firstChild) return;
    root.innerHTML = '';
    document.body.classList.remove('modal-open');
    var lastFocus = modalState.lastFocus;
    modalState.lastFocus = null;
    modalState.pendingCourse = null;
    if (!skipRestore && lastFocus && typeof lastFocus.focus === 'function') {
      window.setTimeout(function () { lastFocus.focus(); }, 0);
    }
  }

  function openAuthModal(mode, options) {
    options = options || {};
    closeMobileMenu();
    closeAccountMenu();
    var root = qs('#modal-root');
    if (!root) return;

    modalState.lastFocus = document.activeElement;
    modalState.pendingCourse = options.pendingCourse || null;
    modalState.mode = mode === 'signup' ? 'signup' : 'login';

    var pendingCourse = modalState.pendingCourse ? E.findCourse(modalState.pendingCourse) : null;
    var pendingNotice = pendingCourse
      ? '<div class="auth-context">' + icon('sparkles') + '<p>Create a free account to enroll in <strong>' + escapeHtml(pendingCourse.fullTitle) + '</strong>.</p></div>'
      : '';

    root.innerHTML =
      '<div class="modal-overlay" data-modal-overlay>' +
        '<div class="modal auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title" tabindex="-1">' +
          '<button type="button" class="icon-btn modal-close" data-action="close-modal" aria-label="Close dialog">' + icon('close') + '</button>' +
          '<aside class="auth-aside">' +
            '<div class="auth-aside-glow" aria-hidden="true"></div>' +
            '<a class="brand brand--light" href="index.html" aria-label="EDU-X — Home">' +
              '<span class="brand-mark brand-mark--light"><img src="assets/img/logo-mark.png" alt="" width="40" height="40"></span>' +
              '<span class="brand-text">EDU-X</span>' +
            '</a>' +
            '<div class="auth-aside-copy">' +
              '<span class="eyebrow eyebrow--light">LEARNER ACCOUNT</span>' +
              '<h2>Learn it. Build it.<br><span class="text-gradient">Show it.</span></h2>' +
              '<p>One account keeps your courses, projects, and progress in one place.</p>' +
              '<ul class="auth-perks">' +
                '<li>' + icon('check-circle') + ' Track enrolled courses in My Learning</li>' +
                '<li>' + icon('check-circle') + ' Save your placement exam recommendation</li>' +
                '<li>' + icon('check-circle') + ' Learn on any device, at your own pace</li>' +
              '</ul>' +
            '</div>' +
            '<p class="auth-aside-foot">' + icon('shield') + ' Built for future engineers</p>' +
          '</aside>' +
          '<div class="auth-main">' +
            '<div class="auth-tabs" role="group" aria-label="Account mode">' +
              '<button type="button" class="auth-tab" data-auth-tab="login">Log In</button>' +
              '<button type="button" class="auth-tab" data-auth-tab="signup">Sign Up</button>' +
            '</div>' +
            '<div class="auth-heading">' +
              '<h2 id="auth-title">Welcome back</h2>' +
              '<p id="auth-subtitle">Log in to pick up where you left off.</p>' +
            '</div>' +
            pendingNotice +
            '<form id="auth-form" class="form" novalidate>' +
              '<div class="field" data-field="name">' +
                '<label for="auth-name">Full name</label>' +
                '<input id="auth-name" name="name" type="text" autocomplete="name" placeholder="Alex Morgan" aria-describedby="auth-name-error">' +
                '<p class="field-error" id="auth-name-error" role="alert" hidden></p>' +
              '</div>' +
              '<div class="field">' +
                '<label for="auth-email">Email address</label>' +
                '<input id="auth-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" aria-describedby="auth-email-error">' +
                '<p class="field-error" id="auth-email-error" role="alert" hidden></p>' +
              '</div>' +
              '<div class="field">' +
                '<label for="auth-password">Password</label>' +
                '<input id="auth-password" name="password" type="password" autocomplete="current-password" placeholder="At least 8 characters" aria-describedby="auth-password-hint auth-password-error">' +
                '<p class="field-hint" id="auth-password-hint">At least 8 characters.</p>' +
                '<p class="field-error" id="auth-password-error" role="alert" hidden></p>' +
              '</div>' +
              '<button type="submit" class="btn btn--cyan btn--block btn--lg" id="auth-submit"><span id="auth-submit-label">Log In</span>' + icon('arrow-right') + '</button>' +
            '</form>' +
            '<p class="auth-switch"><span id="auth-switch-text">New to EDU-X?</span> <button type="button" class="link-btn" data-auth-switch="signup">Create an account</button></p>' +
            '<p class="auth-demo">' + icon('info') + '<span>Demo mode: accounts and enrollments are saved only in this browser. No password is stored or sent anywhere.</span></p>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.classList.add('modal-open');
    bindAuthModal();
    window.requestAnimationFrame(function () {
      var first = qs('#auth-name', root);
      if (modalState.mode === 'login') first = qs('#auth-email', root);
      if (first) first.focus();
    });
  }

  function setAuthMode(mode) {
    modalState.mode = mode === 'signup' ? 'signup' : 'login';
    var root = qs('#modal-root');
    if (!root) return;
    var isSignup = modalState.mode === 'signup';

    qsa('[data-auth-tab]', root).forEach(function (tab) {
      var active = tab.getAttribute('data-auth-tab') === modalState.mode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    var nameField = qs('[data-field="name"]', root);
    var nameInput = qs('#auth-name', root);
    if (nameField) nameField.hidden = !isSignup;
    if (nameInput) nameInput.required = isSignup;

    var title = qs('#auth-title', root);
    var subtitle = qs('#auth-subtitle', root);
    var submitLabel = qs('#auth-submit-label', root);
    var password = qs('#auth-password', root);
    var hint = qs('#auth-password-hint', root);
    var switchText = qs('#auth-switch-text', root);
    var switchBtn = qs('[data-auth-switch]', root);

    if (title) title.textContent = isSignup ? 'Create your free account' : 'Welcome back';
    if (subtitle) subtitle.textContent = isSignup ? 'Start learning in under a minute. No credit card needed.' : 'Log in to pick up where you left off.';
    if (submitLabel) submitLabel.textContent = isSignup ? 'Create Account' : 'Log In';
    if (password) {
      password.autocomplete = isSignup ? 'new-password' : 'current-password';
      password.placeholder = isSignup ? 'Create a password (8+ characters)' : 'Enter your password';
    }
    if (hint) hint.textContent = isSignup ? 'Use at least 8 characters.' : 'Any password works in this browser demo.';
    if (switchText) switchText.textContent = isSignup ? 'Already have an account?' : 'New to EDU-X?';
    if (switchBtn) {
      switchBtn.textContent = isSignup ? 'Log in instead' : 'Create an account';
      switchBtn.setAttribute('data-auth-switch', isSignup ? 'login' : 'signup');
    }
    clearAuthErrors();
    var focusTarget = isSignup ? qs('#auth-name', root) : qs('#auth-email', root);
    if (focusTarget) focusTarget.focus();
  }

  function clearAuthErrors() {
    var root = qs('#modal-root');
    if (!root) return;
    qsa('.field', root).forEach(function (field) { field.classList.remove('has-error'); });
    qsa('.field-error', root).forEach(function (error) { error.hidden = true; error.textContent = ''; });
    qsa('input', root).forEach(function (input) { input.removeAttribute('aria-invalid'); });
  }

  function setFieldError(input, message) {
    if (!input) return;
    var field = input.closest('.field');
    var error = field ? qs('.field-error', field) : null;
    if (field) field.classList.add('has-error');
    input.setAttribute('aria-invalid', 'true');
    if (error) { error.textContent = message; error.hidden = false; }
  }

  function deriveNameFromEmail(email) {
    var prefix = String(email).split('@')[0] || '';
    var words = prefix.replace(/[._\-]+/g, ' ').replace(/\d+/g, ' ').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return 'Learner';
    return words.slice(0, 2).map(function (word) { return word.charAt(0).toUpperCase() + word.slice(1); }).join(' ');
  }

  function finishAuth(user, isNewAccount) {
    var pending = modalState.pendingCourse;
    setUser(user);
    document.dispatchEvent(new CustomEvent('edux:auth-changed', { detail: { user: user } }));
    closeModal(true);
    refreshAuthUI();
    closeMobileMenu();
    toast((isNewAccount ? 'Welcome to EDU-X, ' : 'Welcome back, ') + firstName(user.name) + '!');
    if (pending) {
      var course = E.findCourse(pending);
      if (course && !isEnrolled(pending)) {
        completePendingEnrollment(course);
      }
    }
  }

  function completePendingEnrollment(course) {
    enrollCourse(course.id);
    toast('You’re enrolled in ' + course.fullTitle + '. Find it in My Learning.');
    document.dispatchEvent(new CustomEvent('edux:enrolled', { detail: { courseId: course.id } }));
  }

  function bindAuthModal() {
    var root = qs('#modal-root');
    if (!root) return;
    var form = qs('#auth-form', root);
    var nameInput = qs('#auth-name', root);
    var emailInput = qs('#auth-email', root);
    var passwordInput = qs('#auth-password', root);

    qsa('[data-auth-tab]', root).forEach(function (tab) {
      tab.addEventListener('click', function () { setAuthMode(tab.getAttribute('data-auth-tab')); });
    });
    var switchBtn = qs('[data-auth-switch]', root);
    if (switchBtn) {
      switchBtn.addEventListener('click', function () { setAuthMode(switchBtn.getAttribute('data-auth-switch')); });
    }
    [nameInput, emailInput, passwordInput].forEach(function (input) {
      if (!input) return;
      input.addEventListener('input', function () {
        var field = input.closest('.field');
        if (!field) return;
        field.classList.remove('has-error');
        input.removeAttribute('aria-invalid');
        var error = qs('.field-error', field);
        if (error) { error.hidden = true; error.textContent = ''; }
      });
    });

    setAuthMode(modalState.mode);

    if (!form) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearAuthErrors();
      var isSignup = modalState.mode === 'signup';
      var valid = true;
      var firstInvalid = null;

      if (isSignup) {
        var nameValue = (nameInput.value || '').trim();
        if (nameValue.length < 2) {
          setFieldError(nameInput, 'Please enter your full name.');
          valid = false; firstInvalid = firstInvalid || nameInput;
        }
      }

      var emailValue = (emailInput.value || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue)) {
        setFieldError(emailInput, 'Enter a valid email address, like you@example.com.');
        valid = false; firstInvalid = firstInvalid || emailInput;
      }

      var passwordValue = passwordInput.value || '';
      if (isSignup && passwordValue.length < 8) {
        setFieldError(passwordInput, 'Use at least 8 characters for your password.');
        valid = false; firstInvalid = firstInvalid || passwordInput;
      } else if (!isSignup && passwordValue.length < 1) {
        setFieldError(passwordInput, 'Enter your password.');
        valid = false; firstInvalid = firstInvalid || passwordInput;
      }

      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var storedProfile = readJSON(KEYS.profile + emailValue, null);
      var account;
      if (isSignup) {
        account = { name: (nameInput.value || '').trim(), email: emailValue };
        writeJSON(KEYS.profile + emailValue, account);
      } else if (storedProfile && storedProfile.name) {
        account = storedProfile;
      } else {
        account = { name: deriveNameFromEmail(emailValue), email: emailValue };
        writeJSON(KEYS.profile + emailValue, account);
      }
      finishAuth(account, isSignup);
    });
  }

  function logout() {
    setUser(null);
    document.dispatchEvent(new CustomEvent('edux:auth-changed', { detail: { user: null } }));
    closeAccountMenu();
    closeMobileMenu();
    refreshAuthUI();
    toast('You’ve been signed out. See you soon!', 'info');
  }

  /* ---------- Global event wiring ---------- */
  function handleDocumentClick(event) {
    var target = event.target;

    var authTrigger = target.closest('[data-open-auth]');
    if (authTrigger) {
      event.preventDefault();
      openAuthModal(authTrigger.getAttribute('data-open-auth'), { pendingCourse: authTrigger.getAttribute('data-pending-course') || null });
      return;
    }

    var accountToggle = target.closest('[data-account-toggle]');
    if (accountToggle) {
      var menu = qs('#account-menu');
      var willOpen = menu && menu.hidden;
      closeAccountMenu();
      if (menu && willOpen) {
        menu.hidden = false;
        accountToggle.setAttribute('aria-expanded', 'true');
      }
      return;
    }

    var actionEl = target.closest('[data-action]');
    if (actionEl) {
      var action = actionEl.getAttribute('data-action');
      if (action === 'close-modal') { closeModal(); return; }
      if (action === 'logout') { logout(); return; }
    }

    var modalOverlay = target.closest('[data-modal-overlay]');
    if (modalOverlay && target === modalOverlay) { closeModal(); return; }

    var enrollBtn = target.closest('[data-enroll]');
    if (enrollBtn) {
      event.preventDefault();
      var courseId = enrollBtn.getAttribute('data-enroll');
      var course = E.findCourse(courseId);
      if (!course) return;
      var user = getUser();
      if (!user) {
        openAuthModal('signup', { pendingCourse: courseId });
        return;
      }
      if (isEnrolled(courseId)) {
        window.location.href = 'courses.html#my-learning';
        return;
      }
      completePendingEnrollment(course);
      return;
    }

    var accordionTrigger = target.closest('.accordion-trigger');
    if (accordionTrigger) {
      handleAccordionClick(accordionTrigger);
      return;
    }

    var navToggle = target.closest('#nav-toggle');
    if (navToggle) {
      toggleMobileMenu();
      return;
    }

    if (target.closest('.mobile-menu a')) {
      closeMobileMenu();
    }

    if (!target.closest('.site-header')) {
      closeMobileMenu();
    }

    if (!target.closest('.account')) {
      closeAccountMenu();
    }
  }

  function handleKeydown(event) {
    var root = qs('#modal-root');
    if (root && root.firstChild) {
      if (event.key === 'Escape') { event.preventDefault(); closeModal(); return; }
      if (event.key === 'Tab') {
        var dialog = qs('.modal', root);
        var focusable = findFocusable(dialog);
        if (!focusable.length) { event.preventDefault(); return; }
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
        return;
      }
      return;
    }

    if (event.key === 'Escape') {
      closeAccountMenu();
      closeMobileMenu();
    }
  }

  function handleScroll() {
    var header = qs('.site-header');
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  /* ---------- Public API + boot ---------- */
  window.EDUXUI = {
    icon: icon,
    escapeHtml: escapeHtml,
    qs: qs,
    qsa: qsa,
    courseUrl: courseUrl,
    courseCover: courseCover,
    courseCard: courseCard,
    toast: toast,
    getUser: getUser,
    getEnrollments: getEnrollments,
    isEnrolled: isEnrolled,
    enrollCourse: enrollCourse,
    openAuthModal: openAuthModal,
    closeModal: closeModal,
    refreshAuthUI: refreshAuthUI,
    initReveal: initReveal,
    initialsFromName: initialsFromName,
    firstName: firstName
  };

  function boot() {
    document.documentElement.classList.add('js');
    currentPage = document.body.getAttribute('data-page') || '';
    renderHeader();
    renderFooter();
    refreshAuthUI();
    handleScroll();

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeydown);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 960) closeMobileMenu();
    });

    initReveal(document);
    document.dispatchEvent(new CustomEvent('edux:shell-ready'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window, document);
