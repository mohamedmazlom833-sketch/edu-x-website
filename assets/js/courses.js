/* EDU-X — Course catalog: search, filters, sorting, and My Learning */
(function () {
  'use strict';

  function boot() {
    var E = window.EDUX;
    var UI = window.EDUXUI;
    var icon = UI.icon;
    var esc = UI.escapeHtml;

    var grid = UI.qs('#course-grid');
    var emptyState = UI.qs('#empty-state');
    var resultsCount = UI.qs('#results-count');
    var searchInput = UI.qs('#course-search');
    var levelSelect = UI.qs('#level-filter');
    var sortSelect = UI.qs('#sort-filter');
    var clearBtn = UI.qs('#clear-filters');
    var emptyClearBtn = UI.qs('#empty-clear');
    var chipsWrap = UI.qs('#category-chips');
    var emptyQuery = UI.qs('#empty-query');
    var myLearning = UI.qs('#my-learning');
    var myLearningInner = UI.qs('#my-learning-inner');

    var state = {
      query: '',
      category: 'all',
      level: 'all',
      sort: 'popular'
    };

    /* Optional deep links: courses.html?category=data-ai&level=Beginner&q=python */
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('q');
      var cat = params.get('category');
      var level = params.get('level');
      var sort = params.get('sort');
      if (q) state.query = q;
      if (cat && E.CATEGORIES.some(function (c) { return c.id === cat; })) state.category = cat;
      if (level && E.LEVEL_ORDER.hasOwnProperty(level)) state.level = level;
      if (sort && ['popular', 'rating', 'shortest'].indexOf(sort) !== -1) state.sort = sort;
    } catch (err) { /* URLSearchParams unavailable — keep defaults */ }

    if (searchInput) searchInput.value = state.query;
    if (levelSelect) levelSelect.value = state.level;
    if (sortSelect) sortSelect.value = state.sort;

    /* ---------- Category chips ---------- */
    function countFor(categoryId) {
      if (categoryId === 'all') return E.COURSES.length;
      return E.COURSES.filter(function (c) { return c.category === categoryId; }).length;
    }

    function renderChips() {
      if (!chipsWrap) return;
      chipsWrap.innerHTML = E.CATEGORIES.map(function (cat) {
        var active = state.category === cat.id;
        return '<button type="button" class="filter-chip' + (active ? ' is-active' : '') + '" data-category="' + cat.id + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
          '<span>' + esc(cat.label) + '</span><span class="chip-count">' + countFor(cat.id) + '</span>' +
        '</button>';
      }).join('');
    }

    /* ---------- Filtering & sorting ---------- */
    function getFilteredCourses() {
      var terms = state.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
      var list = E.COURSES.filter(function (course) {
        if (state.category !== 'all' && course.category !== state.category) return false;
        if (state.level !== 'all' && course.level !== state.level) return false;
        for (var i = 0; i < terms.length; i++) {
          if (course.searchText.indexOf(terms[i]) === -1) return false;
        }
        return true;
      });

      list.sort(function (a, b) {
        if (state.sort === 'rating') {
          return (b.rating - a.rating) || (b.reviews - a.reviews);
        }
        if (state.sort === 'shortest') {
          return (a.weeks - b.weeks) || (b.popularity - a.popularity);
        }
        return b.popularity - a.popularity;
      });
      return list;
    }

    function filtersAreActive() {
      return state.query.trim() !== '' || state.category !== 'all' || state.level !== 'all' || state.sort !== 'popular';
    }

    function renderCatalog() {
      var list = getFilteredCourses();
      var active = filtersAreActive();

      if (clearBtn) clearBtn.hidden = !active;
      if (resultsCount) {
        if (!list.length) {
          resultsCount.textContent = 'No courses match your current filters.';
        } else if (active) {
          resultsCount.textContent = 'Showing ' + list.length + ' of ' + E.COURSES.length + ' courses';
        } else {
          resultsCount.textContent = 'Showing all ' + E.COURSES.length + ' courses';
        }
      }

      if (!list.length) {
        grid.innerHTML = '';
        grid.hidden = true;
        if (emptyState) {
          emptyState.hidden = false;
          if (emptyQuery) {
            emptyQuery.textContent = state.query.trim()
              ? 'We couldn’t find a course matching “' + state.query.trim() + '”. Try a language, skill, or tool like “Python”, “React”, or “API”.'
              : 'Try a different category or skill level to see more tracks.';
          }
        }
        return;
      }

      grid.hidden = false;
      if (emptyState) emptyState.hidden = true;
      grid.innerHTML = list.map(function (course, index) {
        return UI.courseCard(course, { index: index });
      }).join('');
      UI.initReveal(grid);
    }

    function resetFilters() {
      state.query = '';
      state.category = 'all';
      state.level = 'all';
      state.sort = 'popular';
      if (searchInput) searchInput.value = '';
      if (levelSelect) levelSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'popular';
      renderChips();
      renderCatalog();
    }

    if (chipsWrap) {
      chipsWrap.addEventListener('click', function (event) {
        var chip = event.target.closest('.filter-chip');
        if (!chip) return;
        state.category = chip.getAttribute('data-category') || 'all';
        renderChips();
        renderCatalog();
        var activeChip = UI.qs('.filter-chip.is-active', chipsWrap);
        if (activeChip) activeChip.focus();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.query = searchInput.value || '';
        renderCatalog();
      });
    }
    if (levelSelect) {
      levelSelect.addEventListener('change', function () {
        state.level = levelSelect.value;
        renderCatalog();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        renderCatalog();
      });
    }
    if (clearBtn) clearBtn.addEventListener('click', resetFilters);
    if (emptyClearBtn) emptyClearBtn.addEventListener('click', resetFilters);

    /* ---------- My Learning ---------- */
    function myCourseMarkup(course) {
      return '<a class="my-course" href="' + UI.courseUrl(course.id) + '">' +
        '<span class="my-course-mark tone-' + esc(course.tone) + '" aria-hidden="true">' + icon(course.icon) + '</span>' +
        '<span class="my-course-info">' +
          '<span class="my-course-cat">' + esc(course.categoryLabel) + '</span>' +
          '<strong>' + esc(course.fullTitle) + '</strong>' +
          '<span>' + esc(course.level) + ' · ' + course.weeks + ' weeks · ' + course.lessonCount + ' lessons</span>' +
        '</span>' +
        '<span class="my-course-status">Enrolled ' + icon('arrow-right') + '</span>' +
      '</a>';
    }

    function renderMyLearning() {
      if (!myLearning || !myLearningInner) return;
      var user = UI.getUser();
      if (!user) {
        myLearning.hidden = true;
        myLearningInner.innerHTML = '';
        return;
      }
      var enrolled = UI.getEnrollments(user.email).map(function (id) { return E.findCourse(id); }).filter(Boolean);
      myLearning.hidden = false;

      var head = '<div class="my-learning-head">' +
        '<div>' +
          '<span class="eyebrow">MY LEARNING</span>' +
          '<h2>Welcome back, ' + esc(UI.firstName(user.name)) + '.</h2>' +
        '</div>' +
        '<p>' + (enrolled.length
          ? 'Pick up a track below or explore something new.'
          : 'Your enrolled courses will appear here, ready whenever you are.') + '</p>' +
      '</div>';

      if (enrolled.length) {
        myLearningInner.innerHTML = head + '<div class="my-learning-grid">' + enrolled.map(myCourseMarkup).join('') + '</div>';
      } else {
        myLearningInner.innerHTML = head +
          '<div class="my-learning-empty">' +
            '<span class="my-learning-empty-icon" aria-hidden="true">' + icon('compass') + '</span>' +
            '<div><strong>Your learning shelf is empty — for now.</strong>' +
            '<p>Find a track that sparks your interest, or take the placement exam for a personal recommendation.</p></div>' +
            '<a class="btn btn--navy btn--sm" href="placement-exam.html">Take the Placement Exam ' + icon('arrow-right') + '</a>' +
          '</div>';
      }
      UI.initReveal(myLearning);
    }

    document.addEventListener('edux:auth-changed', renderMyLearning);
    document.addEventListener('edux:enrollments-changed', renderMyLearning);

    /* ---------- Initial paint ---------- */
    renderChips();
    renderCatalog();
    renderMyLearning();
    if (window.location.hash === '#my-learning' && myLearning && !myLearning.hidden) {
      window.setTimeout(function () { myLearning.scrollIntoView(); }, 60);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
