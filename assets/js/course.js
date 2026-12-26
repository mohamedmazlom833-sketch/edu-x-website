/* EDU-X — Dynamic course detail page (course.html?course=<id>) */
(function () {
  'use strict';

  function boot() {
    var E = window.EDUX;
    var UI = window.EDUXUI;
    var icon = UI.icon;
    var esc = UI.escapeHtml;
    var root = UI.qs('#course-detail');
    if (!root) return;
    var mobileBar = UI.qs('#mobile-enroll');

    var slug = '';
    try { slug = new URLSearchParams(window.location.search).get('course') || ''; } catch (err) { slug = ''; }
    var course = slug ? E.findCourse(slug) : null;

    if (!course) {
      renderNotFound();
      return;
    }

    document.title = course.fullTitle + ' — EDU-X';
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', course.tagline + ' ' + course.weeks + '-week ' + course.level.toLowerCase() + ' programming course at EDU-X.');

    root.innerHTML = renderHero(course) + renderBody(course) + renderRelated(course);
    if (mobileBar) {
      mobileBar.hidden = false;
      mobileBar.innerHTML = '<div class="mobile-enroll-info">' +
          '<span>' + course.weeks + ' weeks · ' + esc(course.level) + '</span>' +
          '<strong>' + esc(course.title) + '</strong>' +
        '</div>' +
        '<button type="button" class="btn btn--cyan" data-enroll="' + esc(course.id) + '" data-enroll-variant="bar">' + enrollLabel(false, 'bar') + '</button>';
    }

    UI.initReveal(document);
    refreshEnrollButtons();

    document.addEventListener('edux:auth-changed', refreshEnrollButtons);
    document.addEventListener('edux:enrollments-changed', refreshEnrollButtons);
    document.addEventListener('edux:enrolled', refreshEnrollButtons);

    if (window.location.hash) {
      window.setTimeout(function () {
        var target = document.getElementById(window.location.hash.slice(1));
        if (target) target.scrollIntoView();
      }, 80);
    }

    /* ---------- Markup builders ---------- */
    function renderNotFound() {
      document.title = 'Course Not Found — EDU-X';
      if (mobileBar) mobileBar.hidden = true;
      root.innerHTML =
        '<section class="not-found">' +
          '<div class="container not-found-inner">' +
            '<span class="not-found-icon" aria-hidden="true">' + icon('compass') + '</span>' +
            '<span class="eyebrow">COURSE NOT FOUND</span>' +
            '<h1>We couldn’t find that course.</h1>' +
            '<p>The link may be out of date, or the track may have moved. Explore all eight career tracks and find your next build.</p>' +
            '<div class="not-found-actions">' +
              '<a class="btn btn--cyan btn--lg" href="courses.html">Browse All Courses ' + icon('arrow-right') + '</a>' +
              '<a class="btn btn--outline btn--lg" href="index.html">Back to Home</a>' +
            '</div>' +
          '</div>' +
        '</section>';
    }

    function enrollLabel(enrolled, variant) {
      if (enrolled) {
        return icon('check-circle') + '<span>' + (variant === 'bar' ? 'Go to My Learning' : 'Enrolled · Go to My Learning') + '</span>';
      }
      return '<span>Enroll Now</span>' + icon('arrow-right');
    }

    function renderHero(c) {
      var facts = [
        { icon: 'calendar', strong: c.weeks + ' weeks', small: 'Self-paced' },
        { icon: 'play', strong: c.lessonCount + ' lessons', small: 'Video + labs' },
        { icon: 'layers', strong: c.projectCount + ' projects', small: 'Portfolio-ready' },
        { icon: 'award', strong: 'Certificate', small: 'Verified' }
      ].map(function (fact) {
        return '<li class="hero-fact">' +
          '<span class="hero-fact-icon" aria-hidden="true">' + icon(fact.icon) + '</span>' +
          '<span><strong>' + esc(fact.strong) + '</strong><small>' + esc(fact.small) + '</small></span>' +
        '</li>';
      }).join('');

      return '<section class="course-hero">' +
        '<div class="container">' +
          '<nav class="breadcrumbs breadcrumbs--light" aria-label="Breadcrumb">' +
            '<a href="index.html">Home</a><span aria-hidden="true">/</span>' +
            '<a href="courses.html">Courses</a><span aria-hidden="true">/</span>' +
            '<span aria-current="page">' + esc(c.title) + '</span>' +
          '</nav>' +
          '<div class="course-hero-grid">' +
            '<div class="course-hero-copy">' +
              '<div class="course-hero-badges">' +
                '<span class="badge badge--' + c.level.toLowerCase() + '">' + esc(c.level) + '</span>' +
                '<span class="hero-chip">' + icon('clock') + c.weeks + ' weeks</span>' +
                '<span class="hero-chip">' + icon('star') + '<strong>' + c.rating.toFixed(1) + '</strong> (' + E.formatNumber(c.reviews) + ' reviews)</span>' +
              '</div>' +
              '<h1 class="course-hero-title">' + esc(c.fullTitle) + '</h1>' +
              '<p class="course-hero-lead">' + esc(c.tagline) + '</p>' +
              '<div class="course-hero-actions">' +
                '<button type="button" class="btn btn--cyan btn--lg" data-enroll="' + esc(c.id) + '" data-enroll-variant="hero">' + enrollLabel(false, 'hero') + '</button>' +
                '<a class="btn btn--outline-light btn--lg" href="#curriculum">' + icon('book') + ' View Curriculum</a>' +
              '</div>' +
              '<ul class="course-hero-facts">' + facts + '</ul>' +
            '</div>' +
            '<div class="course-hero-art">' +
              UI.courseCover(c, 'detail') +
              '<div class="hero-art-chip hero-art-chip--a">' +
                '<span class="hero-art-chip-icon" aria-hidden="true">' + icon('award') + '</span>' +
                '<span><strong>Verified certificate</strong><small>Capstone-graded</small></span>' +
              '</div>' +
              '<div class="hero-art-chip hero-art-chip--b">' +
                '<span class="hero-art-chip-icon" aria-hidden="true">' + icon('users') + '</span>' +
                '<span><strong>1-on-1 mentor reviews</strong><small>Every single week</small></span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
    }

    function renderOutcomes(c) {
      return '<section class="detail-block content-card reveal" aria-labelledby="outcomes-title">' +
        '<div class="detail-block-head">' +
          '<span class="eyebrow">WHAT YOU’LL LEARN</span>' +
          '<h2 id="outcomes-title">Skills you’ll walk away with</h2>' +
          '<p>By the end of this track, you’ll be able to:</p>' +
        '</div>' +
        '<ul class="outcomes-grid">' +
          c.outcomes.map(function (outcome) {
            return '<li>' + icon('check-circle') + '<span>' + esc(outcome) + '</span></li>';
          }).join('') +
        '</ul>' +
      '</section>';
    }

    function lessonIcon(type) {
      if (type === 'lab') return 'terminal';
      if (type === 'project') return 'rocket';
      return 'play';
    }

    function renderCurriculum(c) {
      var modules = c.modules.map(function (module, index) {
        var panelId = 'module-panel-' + index;
        var open = index === 0;
        var lessons = module.lessons.map(function (lesson) {
          var kindLabel = lesson.type === 'lab' ? 'Lab' : (lesson.type === 'project' ? 'Capstone' : 'Lesson');
          return '<li class="lesson">' +
            '<span class="lesson-icon lesson-icon--' + lesson.type + '" aria-hidden="true">' + icon(lessonIcon(lesson.type)) + '</span>' +
            '<span class="lesson-title">' + esc(lesson.title) + '</span>' +
            '<span class="lesson-kind">' + kindLabel + '</span>' +
            '<span class="lesson-duration">' + esc(lesson.duration) + '</span>' +
          '</li>';
        }).join('');

        return '<div class="accordion-item' + (open ? ' is-open' : '') + '">' +
          '<h3 class="accordion-heading">' +
            '<button type="button" class="accordion-trigger" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="' + panelId + '">' +
              '<span class="module-number" aria-hidden="true">' + String(index + 1).padStart(2, '0') + '</span>' +
              '<span class="module-summary">' +
                '<span class="module-title">' + esc(module.title) + '</span>' +
                '<span class="module-sub">' + module.lessons.length + ' lessons · ' + esc(module.weeks) + '</span>' +
              '</span>' +
              '<span class="module-weeks">' + esc(module.weeks) + '</span>' +
              '<span class="accordion-chevron" aria-hidden="true">' + icon('chevron-down') + '</span>' +
            '</button>' +
          '</h3>' +
          '<div class="accordion-panel" id="' + panelId + '"' + (open ? '' : ' hidden') + '>' +
            '<ul class="lesson-list">' + lessons + '</ul>' +
          '</div>' +
        '</div>';
      }).join('');

      return '<section class="detail-block reveal" id="curriculum" aria-labelledby="curriculum-title">' +
        '<div class="detail-block-head detail-block-head--row">' +
          '<div>' +
            '<span class="eyebrow">CURRICULUM</span>' +
            '<h2 id="curriculum-title">Inside the ' + c.weeks + '-week track</h2>' +
            '<p>' + c.moduleCount + ' modules · ' + c.lessonCount + ' guided lessons · roughly ' + c.hours + ' hours of learning</p>' +
          '</div>' +
          '<span class="soft-pill">' + icon('clock') + ' Learn at your own pace</span>' +
        '</div>' +
        '<div class="accordion curriculum-accordion">' + modules + '</div>' +
      '</section>';
    }

    function renderProjects(c) {
      var projects = c.projects.map(function (project, index) {
        return '<article class="project-card">' +
          '<div class="project-card-top">' +
            '<span class="project-number" aria-hidden="true">' + String(index + 1).padStart(2, '0') + '</span>' +
            '<span class="project-icon" aria-hidden="true">' + icon(index === c.projects.length - 1 ? 'rocket' : 'code') + '</span>' +
          '</div>' +
          '<h3>' + esc(project.title) + '</h3>' +
          '<p>' + esc(project.description) + '</p>' +
          '<div class="tag-row">' + project.tags.map(function (tag) { return '<span class="tag">' + esc(tag) + '</span>'; }).join('') + '</div>' +
        '</article>';
      }).join('');

      return '<section class="detail-block reveal" aria-labelledby="projects-title">' +
        '<div class="detail-block-head">' +
          '<span class="eyebrow">BUILD YOUR PORTFOLIO</span>' +
          '<h2 id="projects-title">Projects you’ll actually ship</h2>' +
          '<p>Every module ends with applied practice. These are the pieces you’ll walk away with.</p>' +
        '</div>' +
        '<div class="projects-grid">' + projects + '</div>' +
      '</section>';
    }

    function renderMentor(c) {
      return '<section class="mentor-card reveal" aria-labelledby="mentor-title">' +
        '<div class="mentor-avatar" aria-hidden="true">' + esc(c.mentor.initials) + '</div>' +
        '<div class="mentor-copy">' +
          '<span class="eyebrow">YOUR MENTOR</span>' +
          '<h2 id="mentor-title">' + esc(c.mentor.name) + '</h2>' +
          '<p class="mentor-role">' + esc(c.mentor.role) + '</p>' +
          '<p class="mentor-bio">' + esc(c.mentor.bio) + '</p>' +
        '</div>' +
        '<div class="mentor-badge">' + icon('message') + '<span>Weekly code reviews</span></div>' +
      '</section>';
    }

    function renderFaqs(c) {
      var items = c.faqs.map(function (faq, index) {
        var panelId = 'faq-panel-' + index;
        return '<div class="accordion-item">' +
          '<h3 class="accordion-heading">' +
            '<button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="' + panelId + '">' +
              '<span class="faq-question">' + esc(faq.question) + '</span>' +
              '<span class="accordion-chevron" aria-hidden="true">' + icon('chevron-down') + '</span>' +
            '</button>' +
          '</h3>' +
          '<div class="accordion-panel" id="' + panelId + '" hidden>' +
            '<p class="faq-answer">' + esc(faq.answer) + '</p>' +
          '</div>' +
        '</div>';
      }).join('');

      return '<section class="detail-block reveal" id="course-faqs" aria-labelledby="faq-title">' +
        '<div class="detail-block-head">' +
          '<span class="eyebrow">COURSE FAQS</span>' +
          '<h2 id="faq-title">Questions, answered</h2>' +
        '</div>' +
        '<div class="accordion accordion--faq" data-accordion-single>' + items + '</div>' +
      '</section>';
    }

    function renderAside(c) {
      var includes = [
        c.moduleCount + ' modules with ' + c.lessonCount + ' guided lessons',
        c.projectCount + ' portfolio-ready projects',
        'Weekly 1-on-1 mentor code reviews',
        'Browser-based labs — no local setup',
        'Verified certificate of completion',
        'Lifetime access to course updates'
      ].map(function (item) { return '<li>' + icon('check') + '<span>' + esc(item) + '</span></li>'; }).join('');

      var mailSubject = encodeURIComponent('Question about ' + c.fullTitle);
      return '<aside class="course-aside" aria-label="Enrollment">' +
        '<div class="enroll-card">' +
          '<div class="enroll-card-top">' +
            '<span class="enroll-status">' + icon('bolt') + ' ENROLLMENT OPEN</span>' +
            '<span class="enroll-format">' + icon('globe') + ' 100% online</span>' +
          '</div>' +
          '<h2>Start building with ' + esc(c.title) + '</h2>' +
          '<p class="enroll-desc">Join ' + esc(c.learners) + '+ learners building real projects with mentor feedback at every step.</p>' +
          '<ul class="enroll-list">' + includes + '</ul>' +
          '<button type="button" class="btn btn--cyan btn--block btn--lg" data-enroll="' + esc(c.id) + '" data-enroll-variant="aside">' + enrollLabel(false, 'aside') + '</button>' +
          '<a class="btn btn--outline btn--block" href="placement-exam.html">' + icon('compass') + ' Take the free placement exam</a>' +
          '<p class="enroll-note" id="enroll-note">' + icon('shield') + '<span>Self-paced · Learn from any device</span></p>' +
          '<p class="enroll-contact">Questions? <a href="mailto:admissions@edu-x.academy?subject=' + mailSubject + '">Talk to admissions</a></p>' +
        '</div>' +
      '</aside>';
    }

    function renderBody(c) {
      return '<section class="section course-body-section">' +
        '<div class="container course-layout">' +
          '<div class="course-main">' +
            renderOutcomes(c) +
            renderCurriculum(c) +
            renderProjects(c) +
            renderMentor(c) +
            renderFaqs(c) +
          '</div>' +
          renderAside(c) +
        '</div>' +
      '</section>';
    }

    function renderRelated(c) {
      var others = E.COURSES.filter(function (item) { return item.id !== c.id; });
      var sameCategory = others.filter(function (item) { return item.category === c.category; }).sort(function (a, b) { return b.popularity - a.popularity; });
      var rest = others.filter(function (item) { return item.category !== c.category; }).sort(function (a, b) { return b.popularity - a.popularity; });
      var related = sameCategory.concat(rest).slice(0, 3);

      return '<section class="section related-section" aria-labelledby="related-title">' +
        '<div class="container">' +
          '<div class="section-head section-head--row">' +
            '<div>' +
              '<span class="eyebrow">KEEP EXPLORING</span>' +
              '<h2 id="related-title">You might also like</h2>' +
            '</div>' +
            '<a class="link-arrow" href="courses.html">View all courses ' + icon('arrow-right') + '</a>' +
          '</div>' +
          '<div class="course-grid course-grid--3">' +
            related.map(function (item, index) { return UI.courseCard(item, { index: index, compact: true }); }).join('') +
          '</div>' +
        '</div>' +
      '</section>';
    }

    /* ---------- Enrollment button state ---------- */
    function refreshEnrollButtons() {
      var enrolled = UI.isEnrolled(course.id);
      UI.qsa('[data-enroll="' + course.id + '"]').forEach(function (btn) {
        var variant = btn.getAttribute('data-enroll-variant') || 'aside';
        btn.classList.toggle('is-enrolled', enrolled);
        btn.innerHTML = enrollLabel(enrolled, variant);
        btn.setAttribute('aria-label', enrolled
          ? 'You are enrolled in ' + course.fullTitle + '. Go to My Learning.'
          : 'Enroll now in ' + course.fullTitle);
      });

      var note = UI.qs('#enroll-note');
      if (note) {
        note.classList.toggle('is-enrolled', enrolled);
        note.innerHTML = enrolled
          ? icon('check-circle') + '<span>You’re enrolled — open this track any time in My Learning.</span>'
          : icon('shield') + '<span>Self-paced · Learn from any device</span>';
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
