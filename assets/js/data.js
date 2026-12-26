/* ==========================================================================
   EDU-X — Content model
   All course and placement-exam content lives here so every page renders
   from one source of truth. No build step or server is required.
   ========================================================================== */
(function (global) {
  'use strict';

  /* Inline icon set (24×24, stroke-based) used across every page. */
  var ICONS = {
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    braces: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/><path d="M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1"/>',
    layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    smartphone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    gamepad: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v4M5 12h4"/><circle cx="15.5" cy="11" r=".8" fill="currentColor" stroke="none"/><circle cx="18" cy="13" r=".8" fill="currentColor" stroke="none"/>',
    brain: '<path d="M9.5 3A2.5 2.5 0 0 0 7 5.5v.6A3 3 0 0 0 5 9a3 3 0 0 0 .7 1.9A3 3 0 0 0 5 15a3 3 0 0 0 3 3 2.5 2.5 0 0 0 4 1.5V4.5A2.5 2.5 0 0 0 9.5 3Z"/><path d="M14.5 3A2.5 2.5 0 0 1 17 5.5v.6A3 3 0 0 1 19 9a3 3 0 0 1-.7 1.9A3 3 0 0 1 19 15a3 3 0 0 1-3 3 2.5 2.5 0 0 1-4 1.5"/><path d="M9 8h2M13 12h2M9 15h2"/>',
    sparkles: '<path d="m12 3-1.9 5.1L5 10l5.1 1.9L12 17l1.9-5.1L19 10l-5.1-1.9L12 3Z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    'arrow-left': '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    'arrow-up-right': '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z"/><path d="M8 9h8M8 13h5"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M2 13h20"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    star: '<path d="m12 2.6 2.9 5.9 6.5 1-4.7 4.6 1.1 6.4-5.8-3-5.8 3 1.1-6.4L2.6 9.5l6.5-1L12 2.6Z" fill="currentColor" stroke="none"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    user: '<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1 0-2.9a2 2 0 0 0-3-.1Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2Z"/><path d="M9 12H4s.5-3 2-4c1.6-1.2 5 0 5 0"/><path d="M12 15v5s3-.5 4-2c1.2-1.6 0-5 0-5"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="m8.2 13.1-1.2 8.4L12 19l5 2.5-1.2-8.4"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
    play: '<path d="m8 5 11 7-11 7V5Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    send: '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
    code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    'trending-up': '<path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>'
  };

  function video(title, duration) { return { title: title, type: 'video', duration: duration }; }
  function lab(title, duration) { return { title: title, type: 'lab', duration: duration }; }
  function capstone(title, duration) { return { title: title, type: 'project', duration: duration }; }

  var COURSES = [
    {
      id: 'python',
      title: 'Python',
      fullTitle: 'Python Programming & Automation',
      category: 'data-ai',
      level: 'Beginner',
      weeks: 8,
      glyph: '{ }',
      icon: 'terminal',
      tone: 'python',
      rating: 4.9,
      reviews: 1240,
      learners: '12.5k',
      popularity: 8,
      short: 'Automate workflows, process datasets, and build clean backend APIs.',
      tagline: 'Build production automation scripts, REST APIs, and clean data pipelines from the ground up with real-world engineering feedback.',
      description: 'Python is the fastest path from “I’ve never coded” to “I shipped something useful.” You’ll start with clean syntax and problem-solving, then automate real files, build typed REST APIs with FastAPI, and finish with a deployed analytics capstone you can show to employers.',
      tools: ['Python 3.12', 'FastAPI', 'PostgreSQL', 'Pandas', 'pytest'],
      outcomes: [
        'Write idiomatic Python 3.12 with type hints, modular packages, and pytest suites.',
        'Automate file processing, web scraping, and scheduled workflows.',
        'Build and document typed FastAPI services with authentication.',
        'Model relational data and write efficient SQL queries with PostgreSQL.',
        'Transform messy real-world datasets using Pandas and Polars.',
        'Deploy a tested capstone API with logging, CI, and a live demo.'
      ],
      modules: [
        { title: 'Python Foundations & Control Flow', weeks: 'Weeks 1–2', lessons: [
          video('Variables, Data Structures & Comprehensions', '45 min'),
          video('Functions, Modules & Type Hints', '45 min'),
          lab('Lab: CLI Expense Tracker', '60 min')
        ]},
        { title: 'Automation, Files & Async Scraping', weeks: 'Weeks 3–4', lessons: [
          video('Pathlib, CSV/JSON & Error Handling', '50 min'),
          video('Async I/O, Requests & Rate Limits', '45 min'),
          lab('Lab: Automated Price Monitor Bot', '75 min')
        ]},
        { title: 'REST APIs with FastAPI & SQL', weeks: 'Weeks 5–6', lessons: [
          video('Pydantic Schemas, Routing & Auth', '55 min'),
          video('PostgreSQL Models & Migrations', '50 min'),
          lab('Lab: Production-Ready Task API', '80 min')
        ]},
        { title: 'Data Pipelines & Capstone Deployment', weeks: 'Weeks 7–8', lessons: [
          video('Pandas & Polars Transformations', '55 min'),
          video('Testing, Logging & CI Pipelines', '45 min'),
          capstone('Capstone: Telemetry & Analytics API', '120 min')
        ]}
      ],
      projects: [
        { title: 'Expense Tracker CLI', description: 'A typed command-line app that parses receipts, categorizes spending, and exports monthly reports.', tags: ['CLI', 'Type Hints', 'pytest'] },
        { title: 'Price Monitor Bot', description: 'An async bot that watches product pages, respects rate limits, and alerts you when prices drop.', tags: ['Async I/O', 'Automation', 'APIs'] },
        { title: 'Telemetry & Analytics API', description: 'A production-style FastAPI service that ingests events, stores them in PostgreSQL, and exposes clean insights.', tags: ['FastAPI', 'PostgreSQL', 'Docker'] }
      ],
      mentor: {
        name: 'Dr. Aris Thorne',
        initials: 'AT',
        role: 'Lead Instructor · Backend Systems',
        bio: 'Former principal backend architect with 12+ years building distributed Python systems and developer tooling. Aris has mentored more than 600 career-switchers into their first engineering roles.'
      }
    },
    {
      id: 'javascript',
      title: 'JavaScript',
      fullTitle: 'Modern JavaScript & Async Patterns',
      category: 'web-mobile',
      level: 'Beginner',
      weeks: 6,
      glyph: 'JS',
      icon: 'braces',
      tone: 'javascript',
      rating: 4.8,
      reviews: 980,
      learners: '8.9k',
      popularity: 7,
      short: 'Master async patterns, DOM architecture, and modern ES2026 tooling.',
      tagline: 'Go from language fundamentals to async fluency and ship a live, API-driven dashboard in six focused weeks.',
      description: 'JavaScript powers the interactive web. You’ll move from core language concepts to browser APIs, async patterns, testing, and tooling — then bring it all together in a real-time dashboard that handles every edge state gracefully.',
      tools: ['JavaScript (ES2026)', 'Node.js', 'Vite', 'Vitest', 'REST APIs'],
      outcomes: [
        'Write modern, modular JavaScript with ES2026 syntax and clean abstractions.',
        'Manipulate the DOM and build accessible, event-driven interfaces.',
        'Use Promises, async/await, and AbortController with confidence.',
        'Consume REST APIs and handle loading, empty, and error states gracefully.',
        'Debug with browser DevTools and back critical logic with Vitest tests.',
        'Ship a tested, API-driven dashboard to a live URL.'
      ],
      modules: [
        { title: 'Language Foundations', weeks: 'Weeks 1–2', lessons: [
          video('Values, Scope & Functions', '40 min'),
          video('Arrays, Objects & Destructuring', '45 min'),
          lab('Lab: Habit Tracker Logic', '60 min')
        ]},
        { title: 'The Modern Browser', weeks: 'Weeks 3–4', lessons: [
          video('DOM, Events & Accessibility', '50 min'),
          video('Fetch, Promises & Error States', '50 min'),
          lab('Lab: Weather Dashboard', '70 min')
        ]},
        { title: 'Async JavaScript & Tooling', weeks: 'Week 5', lessons: [
          video('The Event Loop, Async/Await & Cancellation', '55 min'),
          video('Modules, Vite & Debugging', '40 min'),
          lab('Lab: Live Search with Debounce', '55 min')
        ]},
        { title: 'Testing & Capstone', weeks: 'Week 6', lessons: [
          lab('Unit Testing with Vitest', '40 min'),
          capstone('Capstone: Live Market Dashboard', '110 min')
        ]}
      ],
      projects: [
        { title: 'Habit Tracker Logic', description: 'A small but mighty app that tracks streaks, filters entries, and persists state in localStorage.', tags: ['DOM', 'Events', 'localStorage'] },
        { title: 'Weather + Live Search Dashboard', description: 'A responsive dashboard that fetches live data, debounces input, and handles every edge state.', tags: ['Fetch', 'Async', 'Accessibility'] },
        { title: 'Live Market Board', description: 'A tested, real-time dashboard that streams market updates into a fast, accessible UI.', tags: ['Vite', 'Vitest', 'Web APIs'] }
      ],
      mentor: {
        name: 'Maya Okafor',
        initials: 'MO',
        role: 'Senior Frontend Engineer · Instructor',
        bio: 'Product engineer turned educator who has shipped design systems and real-time dashboards for fintech and media teams. Maya specializes in making async JavaScript click through small, deliberate projects.'
      }
    },
    {
      id: 'web-development',
      title: 'Web Development',
      fullTitle: 'Full-Stack Web Development',
      category: 'web-mobile',
      level: 'Intermediate',
      weeks: 12,
      glyph: '</>',
      icon: 'layout',
      tone: 'web',
      rating: 4.9,
      reviews: 1560,
      learners: '11.2k',
      popularity: 7.5,
      short: 'Ship full-stack responsive web apps with TypeScript, React, and SQL.',
      tagline: 'Design, build, and deploy complete web products — from polished interfaces to secure APIs and production infrastructure.',
      description: 'Go from front-end fundamentals to deploying full-stack products. You’ll design component systems in React, build typed APIs with Node.js and PostgreSQL, and ship a production-ready capstone with authentication, testing, and CI.',
      tools: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
      outcomes: [
        'Build responsive interfaces with semantic HTML, modern CSS, and Tailwind CSS.',
        'Architect reusable React components with TypeScript and predictable state.',
        'Design and query relational databases with PostgreSQL and SQL.',
        'Build secure REST APIs with Node.js, validation, and session-based auth.',
        'Write unit and end-to-end tests, then automate checks with GitHub Actions.',
        'Deploy a full-stack capstone with CI/CD, monitoring, and a live demo.'
      ],
      modules: [
        { title: 'Front-End Foundations', weeks: 'Weeks 1–3', lessons: [
          video('Semantic HTML, Modern CSS & Responsive Layouts', '55 min'),
          video('TypeScript Essentials for UI Engineers', '50 min'),
          lab('Lab: Accessible Product Landing Page', '70 min')
        ]},
        { title: 'React & Component Systems', weeks: 'Weeks 4–6', lessons: [
          video('Components, Hooks & State Patterns', '60 min'),
          video('Data Fetching, Forms & Error Boundaries', '55 min'),
          lab('Lab: Issue Tracker Interface', '80 min')
        ]},
        { title: 'APIs, Auth & Databases', weeks: 'Weeks 7–9', lessons: [
          video('Node.js Services & REST Design', '55 min'),
          video('PostgreSQL, Joins & Migrations', '60 min'),
          lab('Lab: Authenticated Notes API', '85 min')
        ]},
        { title: 'Testing, CI/CD & Capstone', weeks: 'Weeks 10–12', lessons: [
          lab('Vitest, Playwright & Test Strategy', '50 min'),
          video('Docker, CI/CD & Observability', '50 min'),
          capstone('Capstone: Full-Stack SaaS Dashboard', '150 min')
        ]}
      ],
      projects: [
        { title: 'Accessible Product Site', description: 'A responsive, keyboard-friendly marketing site scored in the high 90s on Lighthouse.', tags: ['HTML', 'CSS', 'Accessibility'] },
        { title: 'Team Issue Tracker', description: 'A React + TypeScript app with filtering, optimistic updates, and a clean component system.', tags: ['React', 'TypeScript', 'Testing'] },
        { title: 'Full-Stack SaaS Dashboard', description: 'An authenticated product with a typed API, PostgreSQL data model, billing-ready design, and live deployment.', tags: ['Node.js', 'PostgreSQL', 'Docker'] }
      ],
      mentor: {
        name: 'Daniel Reyes',
        initials: 'DR',
        role: 'Staff Full-Stack Engineer · Lead Mentor',
        bio: 'Daniel has spent a decade building product platforms at startups and scale-ups. He teaches architecture the practical way: start with a working feature, then make it secure, testable, and fast.'
      }
    },
    {
      id: 'cpp',
      title: 'C++',
      fullTitle: 'C++ Systems & Performance Engineering',
      category: 'systems-games',
      level: 'Intermediate',
      weeks: 10,
      glyph: 'C++',
      icon: 'cpu',
      tone: 'cpp',
      rating: 4.8,
      reviews: 760,
      learners: '5.9k',
      popularity: 4.5,
      short: 'Engineer high-performance, memory-safe engines and systems software.',
      tagline: 'Learn to think close to the metal with modern C++20, performance tooling, and hands-on systems labs.',
      description: 'Learn to think close to the metal. This track covers modern C++20, memory ownership, data structures, concurrency, and tooling — with labs that benchmark real code and a capstone that brings it all together.',
      tools: ['C++20', 'CMake', 'GDB', 'GoogleTest', 'Sanitizers'],
      outcomes: [
        'Write modern C++20 using RAII, smart pointers, and value semantics.',
        'Reason about memory layout, the stack and heap, and object lifetimes.',
        'Implement core data structures and algorithms with measurable complexity.',
        'Build concurrent programs with threads, mutexes, and atomics.',
        'Profile, debug, and optimize hot paths with GDB, sanitizers, and benchmarks.',
        'Configure multi-file projects cleanly with CMake and GoogleTest.'
      ],
      modules: [
        { title: 'Modern C++ Foundations', weeks: 'Weeks 1–2', lessons: [
          video('Compilation, Types & Value Semantics', '50 min'),
          video('References, Pointers & const Correctness', '50 min'),
          lab('Lab: Command-Line File Analyzer', '65 min')
        ]},
        { title: 'Memory & Object Lifetime', weeks: 'Weeks 3–4', lessons: [
          video('RAII, Smart Pointers & Move Semantics', '55 min'),
          video('Containers, Iterators & Algorithms', '50 min'),
          lab('Lab: Custom Memory Pool', '80 min')
        ]},
        { title: 'Data Structures in Practice', weeks: 'Weeks 5–6', lessons: [
          video('Linked Structures, Trees & Hash Tables', '55 min'),
          video('Complexity Analysis & Benchmarking', '45 min'),
          lab('Lab: LRU Cache from Scratch', '80 min')
        ]},
        { title: 'Concurrency & Systems Capstone', weeks: 'Weeks 7–10', lessons: [
          video('Threads, Mutexes & Condition Variables', '55 min'),
          video('Atomics, Memory Model & Lock-Free Basics', '55 min'),
          lab('CMake, Sanitizers & GoogleTest', '45 min'),
          capstone('Capstone: Multi-Threaded Log Engine', '160 min')
        ]}
      ],
      projects: [
        { title: 'Command-Line File Analyzer', description: 'A fast native utility that scans directories, reports duplicate content, and exports JSON summaries.', tags: ['C++20', 'Filesystem', 'CLI'] },
        { title: 'LRU Cache from Scratch', description: 'A cache with O(1) operations, benchmarked against the standard library and verified with sanitizers.', tags: ['Data Structures', 'Algorithms', 'Benchmarking'] },
        { title: 'Multi-Threaded Log Engine', description: 'A concurrent, lock-aware log processor that ingests large files and writes structured output without data races.', tags: ['Concurrency', 'CMake', 'GoogleTest'] }
      ],
      mentor: {
        name: 'Elena Kowalski',
        initials: 'EK',
        role: 'Principal Systems Engineer · Instructor',
        bio: 'Elena builds low-latency infrastructure and developer tools in modern C++. She is known for whiteboarding memory diagrams until object lifetimes finally feel obvious.'
      }
    },
    {
      id: 'java',
      title: 'Java',
      fullTitle: 'Java & Enterprise Microservices',
      category: 'systems-games',
      level: 'Intermediate',
      weeks: 10,
      glyph: 'Jv',
      icon: 'layers',
      tone: 'java',
      rating: 4.8,
      reviews: 690,
      learners: '5.3k',
      popularity: 3.5,
      short: 'Design scalable microservices and cloud-native enterprise backends.',
      tagline: 'Build resilient, production-grade services with modern Java, Spring Boot, and event-driven architecture.',
      description: 'Build the resilient backends that power modern enterprises. You’ll master modern Java, Spring Boot, relational data, messaging, and containerized deployment while shipping a production-style microservices capstone.',
      tools: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Kafka', 'Docker', 'JUnit 5'],
      outcomes: [
        'Write clean, idiomatic Java 21 with streams, records, and optionals.',
        'Design layered Spring Boot services with validation and exception handling.',
        'Model transactional data with JPA, Hibernate, and PostgreSQL.',
        'Secure APIs with Spring Security, JWT, and role-based access.',
        'Decouple services with events and Apache Kafka.',
        'Containerize, test, and deploy services with JUnit 5, Docker, and Actuator.'
      ],
      modules: [
        { title: 'Java Foundations, Revisited', weeks: 'Weeks 1–2', lessons: [
          video('Types, Objects & SOLID Design', '50 min'),
          video('Collections, Streams & Records', '50 min'),
          lab('Lab: Library Management Core', '70 min')
        ]},
        { title: 'Spring Boot Services', weeks: 'Weeks 3–4', lessons: [
          video('REST Controllers, Validation & Errors', '55 min'),
          video('Dependency Injection & Configuration', '45 min'),
          lab('Lab: Inventory Service', '75 min')
        ]},
        { title: 'Data, Security & Messaging', weeks: 'Weeks 5–7', lessons: [
          video('JPA, Transactions & PostgreSQL', '60 min'),
          video('Spring Security & JWT', '55 min'),
          video('Events & Kafka Consumers', '55 min'),
          lab('Lab: Order Processing Flow', '90 min')
        ]},
        { title: 'Reliability & Capstone', weeks: 'Weeks 8–10', lessons: [
          lab('Testing with JUnit 5 & Testcontainers', '50 min'),
          video('Docker, Actuator & Observability', '45 min'),
          capstone('Capstone: E-Commerce Microservices', '160 min')
        ]}
      ],
      projects: [
        { title: 'Inventory Service', description: 'A validated Spring Boot API with pagination, optimistic locking, and a documented OpenAPI contract.', tags: ['Spring Boot', 'JPA', 'Validation'] },
        { title: 'Order Processing Flow', description: 'An event-driven workflow that publishes orders to Kafka and handles retries without double-charging.', tags: ['Kafka', 'Events', 'Resilience'] },
        { title: 'E-Commerce Microservices', description: 'A containerized system of cooperating services with JWT security, tests, health checks, and metrics.', tags: ['Microservices', 'Docker', 'Observability'] }
      ],
      mentor: {
        name: 'Rajiv Menon',
        initials: 'RM',
        role: 'Principal Java Architect · Instructor',
        bio: 'Rajiv has designed payment and logistics platforms for global enterprises. He teaches Java as a craft: expressive domain models, clear boundaries, and services that fail gracefully under load.'
      }
    },
    {
      id: 'mobile-apps',
      title: 'Mobile Apps',
      fullTitle: 'Cross-Platform Mobile Development',
      category: 'web-mobile',
      level: 'Intermediate',
      weeks: 9,
      glyph: 'APP',
      icon: 'smartphone',
      tone: 'mobile',
      rating: 4.8,
      reviews: 840,
      learners: '7.1k',
      popularity: 5.5,
      short: 'Build fluid iOS and Android apps with native gestures and offline sync.',
      tagline: 'Design and ship polished cross-platform apps with React Native, TypeScript, and offline-first data.',
      description: 'Design and ship apps people love to use. Using React Native and TypeScript, you’ll build fluid cross-platform experiences with native navigation, offline-first data, device APIs, and a polished app-store-ready capstone.',
      tools: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Expo Router'],
      outcomes: [
        'Build cross-platform iOS and Android apps from one TypeScript codebase.',
        'Compose accessible interfaces with React Native and Expo Router.',
        'Animate gestures and transitions that feel native at 60fps.',
        'Design offline-first data flows with SQLite, sync, and optimistic updates.',
        'Use camera, notifications, location, and secure device storage.',
        'Automate builds and prepare a release-ready app bundle.'
      ],
      modules: [
        { title: 'React Native Foundations', weeks: 'Weeks 1–2', lessons: [
          video('Expo, Project Structure & Core Components', '45 min'),
          video('Styling, Layout & Responsive Densities', '45 min'),
          lab('Lab: Recipe Browser', '65 min')
        ]},
        { title: 'Navigation & Motion', weeks: 'Weeks 3–4', lessons: [
          video('Expo Router, Stacks & Deep Links', '50 min'),
          video('Gestures & Reanimated Basics', '55 min'),
          lab('Lab: Finance Tracker UI', '75 min')
        ]},
        { title: 'Data, Sync & Device APIs', weeks: 'Weeks 5–7', lessons: [
          video('Offline-First SQLite & Sync Queues', '55 min'),
          video('Camera, Notifications & Secure Storage', '50 min'),
          lab('Lab: Field Notes App with Sync', '90 min')
        ]},
        { title: 'Quality & Release', weeks: 'Weeks 8–9', lessons: [
          video('Testing & Performance Profiling', '45 min'),
          video('App Icons, Splash Screens & Release Builds', '40 min'),
          capstone('Capstone: Habit Coach Mobile App', '140 min')
        ]}
      ],
      projects: [
        { title: 'Recipe Browser', description: 'A smooth, accessible browsing experience with search, saved recipes, and adaptive layouts for phones and tablets.', tags: ['React Native', 'Expo', 'UI'] },
        { title: 'Field Notes + Sync', description: 'An offline-first notes app with conflict-safe syncing, photo attachments, and secure local storage.', tags: ['SQLite', 'Sync', 'Device APIs'] },
        { title: 'Habit Coach', description: 'A release-ready app with onboarding, reminders, animated progress, and a tested build pipeline.', tags: ['TypeScript', 'Notifications', 'Release'] }
      ],
      mentor: {
        name: 'Sofia Almeida',
        initials: 'SA',
        role: 'Staff Mobile Engineer · Instructor',
        bio: 'Sofia has shipped consumer apps used by millions on both iOS and Android. Her superpower is helping learners turn a rough prototype into an interface that feels genuinely native.'
      }
    },
    {
      id: 'game-development',
      title: 'Game Development',
      fullTitle: 'Game Development with Unity & C#',
      category: 'systems-games',
      level: 'Advanced',
      weeks: 14,
      glyph: '3D',
      icon: 'gamepad',
      tone: 'game',
      rating: 4.9,
      reviews: 620,
      learners: '6.5k',
      popularity: 6.5,
      short: 'Create real-time 3D worlds, physics, shaders, and multiplayer-ready loops.',
      tagline: 'Turn ideas into playable worlds with C#, Unity, shaders, and performance-first game design.',
      description: 'Turn ideas into playable worlds. Over fourteen weeks you’ll master C# scripting, gameplay systems, physics, shaders, and performance — finishing with a polished 3D game you can publish and pitch.',
      tools: ['Unity', 'C#', 'Shader Graph', 'Blender', 'Git LFS'],
      outcomes: [
        'Script gameplay systems in C# with clean, event-driven architecture.',
        'Build character controllers, camera rigs, and responsive combat loops.',
        'Tune physics interactions that feel weighty, fair, and predictable.',
        'Write custom shaders and lighting setups that establish a visual identity.',
        'Profile frame time and memory to hit smooth frame rates.',
        'Ship a polished vertical slice with build pipelines, saves, and menus.'
      ],
      modules: [
        { title: 'C# & Unity Essentials', weeks: 'Weeks 1–3', lessons: [
          video('C# Scripting, Components & Prefabs', '55 min'),
          video('Input, Character Controllers & Cameras', '55 min'),
          lab('Lab: Platformer Prototype', '90 min')
        ]},
        { title: 'Gameplay Systems', weeks: 'Weeks 4–6', lessons: [
          video('State Machines, Events & Ability Systems', '55 min'),
          video('Physics, Collisions & Raycasting', '55 min'),
          lab('Lab: Third-Person Combat Arena', '95 min')
        ]},
        { title: 'Graphics, Audio & Feel', weeks: 'Weeks 7–10', lessons: [
          video('Lighting, Post-Processing & Shader Graph', '60 min'),
          video('Particles, Animation & Game Feel', '55 min'),
          video('Audio Mixing, UI/UX & Save Systems', '50 min'),
          lab('Lab: Atmospheric Boss Encounter', '100 min')
        ]},
        { title: 'Performance & Vertical Slice', weeks: 'Weeks 11–14', lessons: [
          video('Profiling, Batching & Memory Basics', '55 min'),
          video('Build Pipelines & Playtesting', '45 min'),
          capstone('Capstone: Published 3D Game Vertical Slice', '180 min')
        ]}
      ],
      projects: [
        { title: 'Platformer Prototype', description: 'A tight, responsive platformer with coyote time, variable jump height, checkpoints, and a complete loop.', tags: ['Unity', 'C#', 'Controller'] },
        { title: 'Atmospheric Boss Encounter', description: 'A moody combat set-piece combining custom shaders, lighting, particles, camera work, and audio feedback.', tags: ['Shaders', 'Lighting', 'Game Feel'] },
        { title: 'Published 3D Vertical Slice', description: 'A downloadable, profiled game slice with menus, saves, accessibility options, and a developer playthrough.', tags: ['Performance', 'Builds', 'Playtesting'] }
      ],
      mentor: {
        name: 'Jonas Lindqvist',
        initials: 'JL',
        role: 'Lead Gameplay Engineer · Instructor',
        bio: 'Jonas has worked on action titles and indie hits as a gameplay and systems engineer. He believes great games are built on readable code, tight feedback loops, and relentless playtesting.'
      }
    },
    {
      id: 'ai',
      title: 'AI',
      fullTitle: 'AI Engineering & Neural Networks',
      category: 'data-ai',
      level: 'Advanced',
      weeks: 12,
      glyph: 'AI',
      icon: 'brain',
      tone: 'ai',
      rating: 4.9,
      reviews: 1110,
      learners: '9.9k',
      popularity: 7.2,
      short: 'Train neural networks, fine-tune LLMs, and deploy intelligent agents.',
      tagline: 'Build, evaluate, and deploy modern AI systems — from first principles to production-ready agents.',
      description: 'Move beyond prompting. You’ll build, train, and evaluate neural networks with PyTorch, fine-tune transformers, design retrieval-augmented systems, and deploy intelligent agents behind production APIs.',
      tools: ['Python', 'PyTorch', 'Hugging Face', 'LangChain', 'Vector Databases', 'FastAPI'],
      outcomes: [
        'Implement neural networks, backpropagation, and training loops in PyTorch.',
        'Evaluate models with disciplined datasets, metrics, and error analysis.',
        'Fine-tune and serve transformer models for real business tasks.',
        'Build retrieval-augmented generation pipelines with vector databases.',
        'Design tool-using agents with guardrails, tracing, and evaluation.',
        'Deploy monitored inference APIs with batching and cost controls.'
      ],
      modules: [
        { title: 'Mathematical & PyTorch Foundations', weeks: 'Weeks 1–2', lessons: [
          video('Tensors, Gradients & Automatic Differentiation', '55 min'),
          video('Training Loops, Regularization & Optimizers', '55 min'),
          lab('Lab: Image Classifier from Scratch', '80 min')
        ]},
        { title: 'Deep Learning in Practice', weeks: 'Weeks 3–5', lessons: [
          video('CNNs, Residual Connections & Augmentation', '55 min'),
          video('Sequence Models, Attention & Transformers', '60 min'),
          video('Experiment Tracking & Error Analysis', '45 min'),
          lab('Lab: Document Classifier with Evaluation Report', '90 min')
        ]},
        { title: 'LLMs, Retrieval & Agents', weeks: 'Weeks 6–9', lessons: [
          video('Tokenization, Embeddings & Fine-Tuning', '55 min'),
          video('RAG Pipelines & Vector Databases', '55 min'),
          video('Tool-Using Agents, Guardrails & Tracing', '55 min'),
          lab('Lab: Support Copilot with Citations', '110 min')
        ]},
        { title: 'MLOps & Capstone', weeks: 'Weeks 10–12', lessons: [
          video('Serving, Batching & Cost Optimization', '50 min'),
          video('Monitoring, Drift & Evaluation Suites', '45 min'),
          capstone('Capstone: Production RAG Assistant', '180 min')
        ]}
      ],
      projects: [
        { title: 'Image Classifier from Scratch', description: 'A convolutional network trained without shortcuts, with a clear evaluation report and error gallery.', tags: ['PyTorch', 'CNNs', 'Evaluation'] },
        { title: 'Support Copilot with Citations', description: 'A retrieval-augmented assistant that answers from your docs, cites sources, and refuses when evidence is weak.', tags: ['RAG', 'Embeddings', 'Guardrails'] },
        { title: 'Production RAG Assistant', description: 'A deployed, monitored assistant with tracing, evaluation suites, cost dashboards, and an inference API.', tags: ['MLOps', 'FastAPI', 'Observability'] }
      ],
      mentor: {
        name: 'Dr. Amara Osei',
        initials: 'AO',
        role: 'Principal ML Engineer · Instructor',
        bio: 'Amara has taken ML systems from research notebooks to reliable products in health and fintech. She emphasizes evaluation, observability, and honest baselines over hype.'
      }
    }
  ];

  /* Derived fields */
  COURSES.forEach(function (course) {
    course.moduleCount = course.modules.length;
    course.lessonCount = course.modules.reduce(function (total, module) { return total + module.lessons.length; }, 0);
    course.projectCount = course.projects.length;
    course.categoryLabel = course.category === 'web-mobile' ? 'Web & Mobile' : (course.category === 'data-ai' ? 'Data & AI' : 'Systems & Games');
    course.searchText = [
      course.title, course.fullTitle, course.categoryLabel, course.level, course.short, course.tagline
    ].concat(course.tools, course.outcomes).join(' ').toLowerCase();

    var hours = 0;
    course.modules.forEach(function (module) {
      module.lessons.forEach(function (lesson) {
        var match = /(\d+)/.exec(lesson.duration);
        if (match) hours += parseInt(match[1], 10);
      });
    });
    course.hours = Math.round(hours / 60);

    var prior = course.level === 'Beginner'
      ? 'None at all. This course starts from first principles with guided labs, so you can begin with zero coding experience.'
      : 'No prior experience with ' + course.title + ' is required, but you should be comfortable with basic programming ideas like variables, loops, functions, and problem-solving.';
    course.faqs = [
      { question: 'Do I need any coding experience?', answer: prior },
      { question: 'How much time should I plan each week?', answer: 'Most learners set aside 6–8 hours per week for lessons, labs, and project work. Everything is self-paced, so you can move faster or take extra time without falling behind.' },
      { question: 'Is this course fully online?', answer: 'Yes. Lessons, browser-based code labs, mentor sessions, and project reviews all happen online. You only need a laptop and an internet connection.' },
      { question: 'Will I earn a certificate?', answer: 'Yes. Complete the capstone project and pass its grading rubric to earn a verified EDU-X certificate you can share on LinkedIn and add to your résumé.' }
    ];
  });

  var CATEGORIES = [
    { id: 'all', label: 'All Courses' },
    { id: 'web-mobile', label: 'Web & Mobile' },
    { id: 'data-ai', label: 'Data & AI' },
    { id: 'systems-games', label: 'Systems & Games' }
  ];

  var LEVEL_ORDER = { Beginner: 1, Intermediate: 2, Advanced: 3 };

  var EXAM_QUESTIONS = [
    {
      topic: 'FUNDAMENTALS',
      difficulty: 'Beginner Check',
      text: 'What will the following Python code print?',
      code: 'nums = [2, 4, 6]\nprint(sum(nums) // len(nums))',
      options: ['4', '4.0', '12', 'TypeError'],
      correct: 0,
      explanation: 'sum(nums) is 12 and len(nums) is 3. The // operator performs floor division, so 12 // 3 evaluates to the integer 4.'
    },
    {
      topic: 'CONTROL FLOW',
      difficulty: 'Beginner Check',
      text: 'How many times does this JavaScript loop execute?',
      code: 'let count = 0;\nfor (let i = 1; i <= 5; i += 2) {\n  count++;\n}',
      options: ['2 times', '3 times', '5 times', 'Infinite loop'],
      correct: 1,
      explanation: 'i takes the values 1, 3, and 5. After i becomes 7, the condition i <= 5 is false, so the body runs 3 times.'
    },
    {
      topic: 'DATA STRUCTURES',
      difficulty: 'Intermediate Check',
      text: 'Which data structure provides O(1) average-case lookup by key?',
      code: '// Choose the optimal structure for fast key-value retrieval',
      options: ['Singly Linked List', 'Binary Search Tree', 'Hash Map / Dictionary', 'Dynamic Array'],
      correct: 2,
      explanation: 'A hash map hashes the key and jumps directly to its bucket, giving O(1) average-case lookup, insertion, and deletion.'
    },
    {
      topic: 'ASYNC & APIS',
      difficulty: 'Intermediate Check',
      text: 'What does the await keyword do inside an async function?',
      code: 'async function loadUser(id) {\n  const res = await fetch("/api/users/" + id);\n  return res.json();\n}',
      options: [
        'Blocks the entire browser thread until complete',
        'Pauses function execution until the Promise settles',
        'Converts a synchronous loop into a Web Worker',
        'Retries failed HTTP requests automatically'
      ],
      correct: 1,
      explanation: 'await suspends the async function until the Promise resolves or rejects, letting the event loop keep serving other work in the meantime.'
    },
    {
      topic: 'ARCHITECTURE & AI',
      difficulty: 'Advanced Check',
      text: 'Why is gradient clipping commonly used when training deep neural networks?',
      code: 'torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)',
      options: [
        'To reduce dataset file size on disk',
        'To prevent exploding gradients during backpropagation',
        'To convert floating-point weights to strings',
        'To bypass activation functions in hidden layers'
      ],
      correct: 1,
      explanation: 'Gradient clipping caps the norm of gradients before the optimizer step, which prevents exploding gradients and stabilizes training.'
    }
  ];

  var LEVEL_RESULTS = {
    Beginner: {
      range: '0–1 correct',
      headline: 'You’re ready to start with the fundamentals.',
      summary: 'You’re at the beginning of your coding journey — and that’s a great place to be. Start with Python or JavaScript to build core syntax, logic, and confidence through short, guided labs.',
      recommended: 'python',
      also: ['javascript']
    },
    Intermediate: {
      range: '2–3 correct',
      headline: 'You’ve got the core logic down. Time to build.',
      summary: 'You already understand syntax, loops, and how programs fit together. Level up by building full-stack products, mobile apps, or performance-focused C++ and Java systems.',
      recommended: 'web-development',
      also: ['mobile-apps', 'cpp', 'java']
    },
    Advanced: {
      range: '4–5 correct',
      headline: 'You’re ready for deep, production-level work.',
      summary: 'Your grasp of architecture, async behavior, and model training is strong. Challenge yourself with AI engineering or game development and ship a capstone that stands out.',
      recommended: 'ai',
      also: ['game-development']
    }
  };

  function findCourse(id) {
    for (var i = 0; i < COURSES.length; i++) {
      if (COURSES[i].id === id) return COURSES[i];
    }
    return null;
  }

  function formatNumber(value) {
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  global.EDUX = {
    ICONS: ICONS,
    COURSES: COURSES,
    CATEGORIES: CATEGORIES,
    LEVEL_ORDER: LEVEL_ORDER,
    EXAM_QUESTIONS: EXAM_QUESTIONS,
    LEVEL_RESULTS: LEVEL_RESULTS,
    findCourse: findCourse,
    formatNumber: formatNumber
  };
})(window);
