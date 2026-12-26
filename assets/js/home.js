/* EDU-X — Home page enhancements */
(function () {
  'use strict';

  function boot() {
    var E = window.EDUX;
    var UI = window.EDUXUI;
    var grid = UI.qs('#featured-grid');
    if (grid) {
      var featuredIds = ['python', 'web-development', 'ai', 'game-development'];
      var featured = featuredIds.map(function (id) { return E.findCourse(id); }).filter(Boolean);
      grid.innerHTML = featured.map(function (course, index) {
        return UI.courseCard(course, { index: index });
      }).join('');
      UI.initReveal(grid);
    }

    /* Swap the final call-to-action once a learner is signed in. */
    var ctaMount = UI.qs('#home-final-action');
    function refreshFinalCta() {
      if (!ctaMount) return;
      if (UI.getUser()) {
        ctaMount.innerHTML = '<a class="btn btn--cyan btn--lg" href="courses.html#my-learning">' + UI.icon('book') + ' Go to My Learning</a>';
      } else {
        ctaMount.innerHTML = '<button type="button" class="btn btn--cyan btn--lg" data-open-auth="signup">Sign Up Free ' + UI.icon('arrow-right') + '</button>';
      }
    }
    refreshFinalCta();
    document.addEventListener('edux:auth-changed', refreshFinalCta);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
