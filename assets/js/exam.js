/* EDU-X — Skill placement exam (5 questions → recommended starting level) */
(function () {
  'use strict';

  function boot() {
    var E = window.EDUX;
    var UI = window.EDUXUI;
    var icon = UI.icon;
    var esc = UI.escapeHtml;
    var app = UI.qs('#exam-app');
    if (!app) return;

    var questions = E.EXAM_QUESTIONS;
    var total = questions.length;
    var state = {
      index: 0,
      answers: new Array(total).fill(null)
    };

    function scoreAnswers() {
      var score = 0;
      questions.forEach(function (q, i) { if (state.answers[i] === q.correct) score++; });
      return score;
    }

    function levelForScore(score) {
      if (score >= 4) return 'Advanced';
      if (score >= 2) return 'Intermediate';
      return 'Beginner';
    }

    function highlightCode(code) {
      return code.split('\n').map(function (line) {
        var trimmed = line.trim();
        if (trimmed.indexOf('//') === 0 || trimmed.charAt(0) === '#') {
          return '<span class="tok-c">' + esc(line) + '</span>';
        }
        return line.split(/("[^"]*")/g).map(function (part) {
          if (part.length >= 2 && part.charAt(0) === '"' && part.charAt(part.length - 1) === '"') {
            return '<span class="tok-s">' + esc(part) + '</span>';
          }
          return esc(part);
        }).join('');
      }).join('\n');
    }

    function scrollToApp() {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      app.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }

    /* ---------- Question view ---------- */
    function renderQuiz(focusHeading) {
      var index = state.index;
      var q = questions[index];
      var selected = state.answers[index];
      var pct = Math.round(((index + 1) / total) * 100);
      var isLast = index === total - 1;

      var steps = questions.map(function (item, i) {
        var cls = i < index ? 'is-done' : (i === index ? 'is-current' : '');
        var inner = i < index ? icon('check') : String(i + 1);
        return '<span class="step-dot ' + cls + '" aria-hidden="true">' + inner + '</span>';
      }).join('');

      var options = q.options.map(function (opt, i) {
        var checked = selected === i;
        return '<label class="exam-option' + (checked ? ' is-selected' : '') + '">' +
          '<input type="radio" name="exam-option" value="' + i + '"' + (checked ? ' checked' : '') + '>' +
          '<span class="option-key" aria-hidden="true">' + String.fromCharCode(65 + i) + '</span>' +
          '<span class="option-text">' + esc(opt) + '</span>' +
          '<span class="option-indicator" aria-hidden="true">' + icon('check') + '</span>' +
        '</label>';
      }).join('');

      app.innerHTML =
        '<div class="exam-progress-card reveal">' +
          '<div class="exam-progress-top">' +
            '<span class="eyebrow">QUESTION ' + (index + 1) + ' OF ' + total + '</span>' +
            '<span class="exam-progress-pct" id="progress-pct">' + pct + '% complete</span>' +
          '</div>' +
          '<div class="progress-track" id="progress-bar" role="progressbar" aria-label="Exam progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '">' +
            '<div class="progress-fill" style="width:' + pct + '%"></div>' +
          '</div>' +
          '<div class="exam-steps">' + steps + '</div>' +
        '</div>' +
        '<article class="exam-card reveal" aria-labelledby="question-text">' +
          '<div class="exam-card-top">' +
            '<span class="badge badge--topic">' + esc(q.topic) + '</span>' +
            '<span class="exam-difficulty">' + icon('target') + esc(q.difficulty) + '</span>' +
          '</div>' +
          '<h2 class="exam-question" id="question-text" tabindex="-1">' + esc(q.text) + '</h2>' +
          '<pre class="code-block" tabindex="0" aria-label="Code snippet"><code>' + highlightCode(q.code) + '</code></pre>' +
          '<fieldset class="exam-options">' +
            '<legend class="sr-only">Choose one answer</legend>' +
            options +
          '</fieldset>' +
          '<div class="exam-nav">' +
            '<button type="button" class="btn btn--outline" id="prev-btn"' + (index === 0 ? ' disabled' : '') + '>' + icon('arrow-left') + ' Previous</button>' +
            '<p class="exam-hint" id="exam-hint">' + (selected === null ? 'Choose the best answer to continue.' : 'Answer saved. Continue when you’re ready.') + '</p>' +
            '<button type="button" class="btn btn--cyan" id="next-btn"' + (selected === null ? ' disabled' : '') + '>' +
              '<span>' + (isLast ? 'See My Result' : 'Next Question') + '</span>' + icon('arrow-right') +
            '</button>' +
          '</div>' +
        '</article>';

      var nextBtn = UI.qs('#next-btn', app);
      var prevBtn = UI.qs('#prev-btn', app);
      var hint = UI.qs('#exam-hint', app);

      UI.qsa('input[name="exam-option"]', app).forEach(function (radio) {
        radio.addEventListener('change', function () {
          if (!radio.checked) return;
          state.answers[index] = parseInt(radio.value, 10);
          UI.qsa('.exam-option', app).forEach(function (label) {
            var input = UI.qs('input', label);
            label.classList.toggle('is-selected', input.checked);
          });
          nextBtn.disabled = false;
          hint.textContent = isLast ? 'Answer saved. Reveal your recommended level when you’re ready.' : 'Answer saved. Continue when you’re ready.';
        });
      });

      prevBtn.addEventListener('click', function () {
        if (state.index > 0) {
          state.index--;
          renderQuiz(true);
          scrollToApp();
        }
      });

      nextBtn.addEventListener('click', function () {
        if (state.answers[index] === null) return;
        if (!isLast) {
          state.index++;
          renderQuiz(true);
          scrollToApp();
        } else {
          renderResult();
        }
      });

      UI.initReveal(app);
      if (focusHeading) {
        var heading = UI.qs('#question-text', app);
        if (heading) heading.focus({ preventScroll: true });
      }
    }

    /* ---------- Result view ---------- */
    function renderResult() {
      var score = scoreAnswers();
      var level = levelForScore(score);
      var result = E.LEVEL_RESULTS[level];
      var rec = E.findCourse(result.recommended);
      var angle = Math.round((score / total) * 360);
      var pct = Math.round((score / total) * 100);

      var also = result.also.map(function (id) {
        var course = E.findCourse(id);
        if (!course) return '';
        return '<a class="also-link" href="' + UI.courseUrl(course.id) + '">' + esc(course.title) + icon('arrow-up-right') + '</a>';
      }).join('');

      var reviews = questions.map(function (q, i) {
        var picked = state.answers[i];
        var ok = picked === q.correct;
        var panelId = 'review-panel-' + i;
        return '<div class="accordion-item review-item ' + (ok ? 'is-correct' : 'is-wrong') + '">' +
          '<h3 class="accordion-heading">' +
            '<button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="' + panelId + '">' +
              '<span class="review-status-icon" aria-hidden="true">' + icon(ok ? 'check' : 'close') + '</span>' +
              '<span class="review-summary">' +
                '<span class="review-q">Question ' + (i + 1) + ' · ' + esc(q.topic) + '</span>' +
                '<span class="review-sub">' + (ok ? 'Correct — nicely done.' : 'Not quite — expand to see why.') + '</span>' +
              '</span>' +
              '<span class="review-pill ' + (ok ? 'is-correct' : 'is-wrong') + '">' + (ok ? 'Correct' : 'Review') + '</span>' +
              '<span class="accordion-chevron" aria-hidden="true">' + icon('chevron-down') + '</span>' +
            '</button>' +
          '</h3>' +
          '<div class="accordion-panel" id="' + panelId + '" hidden>' +
            '<div class="review-panel-body">' +
              '<p class="review-question">' + esc(q.text) + '</p>' +
              '<pre class="code-block" tabindex="0"><code>' + highlightCode(q.code) + '</code></pre>' +
              '<dl class="review-answers">' +
                '<div><dt>Your answer</dt><dd class="' + (ok ? 'is-correct' : 'is-wrong') + '">' + (picked === null ? 'No answer selected' : esc(q.options[picked])) + '</dd></div>' +
                '<div><dt>Correct answer</dt><dd class="is-correct">' + esc(q.options[q.correct]) + '</dd></div>' +
              '</dl>' +
              '<p class="review-explanation"><strong>Why:</strong> ' + esc(q.explanation) + '</p>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');

      app.innerHTML =
        '<section class="result-card" aria-labelledby="result-title">' +
          '<div class="result-top">' +
            '<span class="result-badge">' + icon('award') + ' ASSESSMENT COMPLETE</span>' +
            '<span class="result-score-chip">' + icon('target') + ' ' + pct + '% overall</span>' +
          '</div>' +
          '<div class="result-main">' +
            '<div class="result-copy">' +
              '<span class="eyebrow eyebrow--light">YOUR STARTING LEVEL</span>' +
              '<h2 class="result-level" id="result-title" tabindex="-1">' + level + '</h2>' +
              '<p class="result-headline">' + esc(result.headline) + '</p>' +
              '<p class="result-summary">' + esc(result.summary) + '</p>' +
              '<div class="result-actions">' +
                '<button type="button" class="btn btn--outline-light" id="retake-btn">' + icon('refresh') + ' Retake Exam</button>' +
                '<a class="btn btn--white" href="courses.html">Browse All Courses ' + icon('arrow-right') + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="score-ring" style="--score-angle:' + angle + 'deg" role="img" aria-label="' + score + ' out of ' + total + ' answers correct">' +
              '<div class="score-ring-inner">' +
                '<strong>' + score + '<span>/' + total + '</span></strong>' +
                '<small>correct</small>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="result-recommend">' +
            '<span class="eyebrow">YOUR BEST STARTING POINT</span>' +
            '<div class="result-course">' +
              '<span class="result-course-mark tone-' + esc(rec.tone) + '" aria-hidden="true">' + icon(rec.icon) + '<em>' + esc(rec.glyph) + '</em></span>' +
              '<div class="result-course-info">' +
                '<span class="result-course-cat">' + esc(rec.categoryLabel) + ' · ' + esc(rec.level) + '</span>' +
                '<h3>' + esc(rec.fullTitle) + '</h3>' +
                '<p>' + rec.weeks + ' weeks · ' + rec.lessonCount + ' lessons · ' + rec.projectCount + ' portfolio projects</p>' +
              '</div>' +
              '<a class="btn btn--cyan" href="' + UI.courseUrl(rec.id) + '">Start Track ' + icon('arrow-right') + '</a>' +
            '</div>' +
            '<div class="result-also">' +
              '<span class="result-also-label">Also a great fit:</span>' + also +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="result-review" aria-labelledby="review-title">' +
          '<div class="section-head section-head--sm reveal">' +
            '<span class="eyebrow">ANSWER REVIEW</span>' +
            '<h2 id="review-title">See what you nailed — and what to revisit</h2>' +
            '<p>Open any question to check the correct answer and a short explanation.</p>' +
          '</div>' +
          '<div class="accordion accordion--faq reveal" data-accordion-single>' + reviews + '</div>' +
        '</section>';

      var retakeBtn = UI.qs('#retake-btn', app);
      retakeBtn.addEventListener('click', function () {
        state.index = 0;
        state.answers = new Array(total).fill(null);
        renderQuiz(true);
        scrollToApp();
      });

      UI.initReveal(app);
      var resultTitle = UI.qs('#result-title', app);
      if (resultTitle) resultTitle.focus({ preventScroll: true });
      scrollToApp();
    }

    renderQuiz(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
