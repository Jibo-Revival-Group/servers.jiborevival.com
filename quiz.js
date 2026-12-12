// Built by gen.py: the quiz data and the picker. Overall strength (rows led in the table) plus points from each answer.
const BASE = {"five": 2.0, "openjibo": 0.75, "phoenix": 1.25};
const SERVERS = {"five": {"name": "5x1", "logo": "5x1.svg", "site": "https://www.5x1.com/"}, "openjibo": {"name": "OpenJibo", "logo": "openjibo.svg", "site": "https://openjibo.com/"}, "phoenix": {"name": "Phoenix", "logo": "phoenix.svg", "site": "https://jibo.io/"}};
const QUIZ = [
 {
  "q": "Are you OK with making an account?",
  "o": [
   {
    "l": "I’d rather not",
    "n": "No sign-up, no password.",
    "p": {
     "five": 2,
     "openjibo": 2
    },
    "f": {
     "five": "No account needed.",
     "openjibo": "No account when you host it yourself."
    },
    "m": {
     "phoenix": "Needs a free jibo.io account."
    }
   },
   {
    "l": "That’s fine",
    "n": "An email and password is no problem.",
    "p": {},
    "f": {},
    "m": {}
   }
  ]
 },
 {
  "q": "Where should your family’s photos and info live?",
  "o": [
   {
    "l": "On Jibo himself",
    "n": "Kept in the house, on the robot.",
    "p": {
     "five": 3,
     "openjibo": 1
    },
    "f": {
     "five": "People, photos and settings stay on the robot."
    },
    "m": {
     "phoenix": "Stores photos, recordings and messages on its server."
    }
   },
   {
    "l": "On a server I run",
    "n": "My own computer at home.",
    "p": {
     "openjibo": 3,
     "five": 1,
     "phoenix": 1
    },
    "f": {
     "openjibo": "Everything stays on your own computer."
    },
    "m": {
     "five": "Hosted by 5x1; running your own isn’t an easy path yet."
    }
   },
   {
    "l": "Online is fine",
    "n": "As long as I can delete it.",
    "p": {
     "phoenix": 2
    },
    "f": {
     "phoenix": "Your data is in the console, where you can delete it."
    },
    "m": {}
   }
  ]
 },
 {
  "q": "How close to the original 2017 Jibo should he be?",
  "o": [
   {
    "l": "Exactly like he was",
    "n": "His original answers, word for word.",
    "p": {
     "phoenix": 2,
     "openjibo": 1
    },
    "f": {
     "phoenix": "Reimplements all of his original chitchat and reports."
    },
    "m": {
     "five": "Rewritten: answers like the original in 97.1% of the original server’s own chitchat tests.",
     "openjibo": "Original answers are still being restored."
    }
   },
   {
    "l": "I don’t mind",
    "n": "",
    "p": {},
    "f": {},
    "m": {}
   }
  ]
 },
 {
  "q": "Do you want Jibo to keep getting new features?",
  "o": [
   {
    "l": "Yes, that’s a big part of it",
    "n": "New things to try, not just the old ones.",
    "p": {
     "five": 2,
     "openjibo": 2
    },
    "f": {
     "five": "Adding new skills, themes and features is one of its main goals.",
     "openjibo": "Its roadmap adds new abilities once the original is restored."
    },
    "m": {
     "phoenix": "Its focus is matching the original Jibo; extras come alongside rather than as the goal."
    }
   },
   {
    "l": "Not really",
    "n": "",
    "p": {},
    "f": {},
    "m": {}
   }
  ]
 },
 {
  "q": "Do you want to chat with Jibo using AI?",
  "o": [
   {
    "l": "Yes, free and ready to go",
    "n": "Nothing to set up.",
    "p": {
     "five": 2,
     "phoenix": 2
    },
    "f": {
     "five": "Free hosted AI chat (fair-use limit of 50 requests per 30 minutes).",
     "phoenix": "Free AI chat built into conversation."
    },
    "m": {
     "openjibo": "No hosted AI; you bring your own provider."
    }
   },
   {
    "l": "Yes, with my own AI service",
    "n": "My own key or local model.",
    "p": {
     "openjibo": 3,
     "five": 1,
     "phoenix": 1
    },
    "f": {
     "openjibo": "Connects to your own AI provider."
    },
    "m": {}
   },
   {
    "l": "No thanks",
    "n": "",
    "p": {},
    "f": {},
    "m": {}
   }
  ]
 },
 {
  "q": "Do you want to leave messages for your family through Jibo?",
  "o": [
   {
    "l": "Yes",
    "n": "“Tell Mom dinner’s at six.”",
    "p": {
     "phoenix": 3
    },
    "f": {
     "phoenix": "Family members can leave each other messages."
    },
    "m": {
     "five": "No messages between family members.",
     "openjibo": "Family features are only partly done."
    }
   },
   {
    "l": "Not really",
    "n": "",
    "p": {},
    "f": {},
    "m": {}
   }
  ]
 },
 {
  "q": "How would you like to get Jibo going?",
  "o": [
   {
    "l": "Follow simple steps in an app",
    "n": "Click buttons and follow along.",
    "p": {
     "five": 2,
     "phoenix": 2
    },
    "f": {
     "five": "The BEep app walks you through every step.",
     "phoenix": "A setup tool, then scan a QR code."
    },
    "m": {
     "openjibo": "You run it on your own computer by typing commands, and there’s no ready-to-use version yet."
    }
   },
   {
    "l": "Run it on my own computer",
    "n": "I’m comfortable with tech.",
    "p": {
     "openjibo": 3,
     "phoenix": 1
    },
    "f": {
     "openjibo": "Made to run on your own computer, with a step-by-step guide.",
     "phoenix": "You can also run your own copy."
    },
    "m": {
     "five": "Running your own copy of 5x1 isn’t an easy path yet."
    }
   }
  ]
 },
 {
  "q": "Is there a computer in your home that’s always on?",
  "o": [
   {
    "l": "Yes",
    "n": "Like a home server or a PC that never sleeps.",
    "p": {
     "openjibo": 3,
     "phoenix": 1
    },
    "f": {
     "openjibo": "Runs on that computer, so everything stays in your house.",
     "phoenix": "You could run your own copy on it."
    },
    "m": {}
   },
   {
    "l": "No",
    "n": "",
    "p": {
     "five": 1,
     "phoenix": 1
    },
    "f": {
     "five": "Nothing to run at home; 5x1 hosts it for you.",
     "phoenix": "Nothing to run at home; Phoenix hosts it for you."
    },
    "m": {
     "openjibo": "Needs a computer at home that stays on."
    }
   }
  ]
 },
 {
  "q": "Do you want to add new skills and themes, or make your own?",
  "o": [
   {
    "l": "Install what others made",
    "n": "Browse a store and add things.",
    "p": {
     "five": 3,
     "phoenix": 1
    },
    "f": {
     "five": "Store with skills and themes from community developers."
    },
    "m": {
     "phoenix": "Community skills can’t be published to its store yet.",
     "openjibo": "No store yet."
    }
   },
   {
    "l": "Make my own",
    "n": "Build skills or themes.",
    "p": {
     "five": 2,
     "phoenix": 2
    },
    "f": {
     "five": "Full developer docs at docs.5x1.com.",
     "phoenix": "Full developer hub with publishing guides."
    },
    "m": {
     "openjibo": "No store to publish to yet."
    }
   },
   {
    "l": "Not really",
    "n": "",
    "p": {},
    "f": {},
    "m": {}
   }
  ]
 },
 {
  "q": "Do you want to check on Jibo from your phone when you’re out?",
  "o": [
   {
    "l": "Yes, from anywhere",
    "n": "At work, on a trip.",
    "p": {
     "phoenix": 3
    },
    "f": {
     "phoenix": "Its website works from anywhere."
    },
    "m": {
     "five": "The 5x1 control panel and phone app only work on your home Wi-Fi.",
     "openjibo": "Depends on how you set it up."
    }
   },
   {
    "l": "At home is enough",
    "n": "",
    "p": {},
    "f": {
     "five": "Control panel in your browser, plus a phone app for Android and iPhone."
    },
    "m": {}
   },
   {
    "l": "I don’t need that",
    "n": "",
    "p": {},
    "f": {},
    "m": {}
   }
  ]
 },
 {
  "q": "Do you want Jibo to play music?",
  "o": [
   {
    "l": "Yes, lots",
    "n": "Songs, my own music, using him as a speaker.",
    "p": {
     "five": 2
    },
    "f": {
     "five": "Music player, your own music library and Bluetooth speaker mode."
    },
    "m": {
     "phoenix": "Music only through JiboTube.",
     "openjibo": "Music isn’t listed."
    }
   },
   {
    "l": "Now and then",
    "n": "",
    "p": {
     "five": 1,
     "phoenix": 1
    },
    "f": {},
    "m": {
     "openjibo": "Music isn’t listed."
    }
   },
   {
    "l": "Not really",
    "n": "",
    "p": {},
    "f": {},
    "m": {}
   }
  ]
 },
 {
  "q": "Do you want a morning report (weather, news, commute, calendar)?",
  "o": [
   {
    "l": "Yes, for each person",
    "n": "",
    "p": {
     "five": 1,
     "phoenix": 1
    },
    "f": {
     "five": "Per-person reports; settings stay on the robot.",
     "phoenix": "Per-person reports linked to each member’s account."
    },
    "m": {
     "openjibo": "Personal reports are partial."
    }
   },
   {
    "l": "Not needed",
    "n": "",
    "p": {},
    "f": {},
    "m": {}
   }
  ]
 },
 {
  "q": "What if the server you pick shuts down one day?",
  "o": [
   {
    "l": "Jibo should keep working anyway",
    "n": "Even if the people running it stop.",
    "p": {
     "openjibo": 3,
     "phoenix": 1
    },
    "f": {
     "openjibo": "It runs on your own computer, so it doesn’t depend on anyone else.",
     "phoenix": "It’s open source, and you can run your own copy."
    },
    "m": {
     "five": "Jibo depends on 5x1’s hosted servers; running your own copy isn’t easy yet."
    }
   },
   {
    "l": "I’d switch to another server",
    "n": "",
    "p": {},
    "f": {},
    "m": {}
   }
  ]
 },
 {
  "q": "Who would you like running the service?",
  "o": [
   {
    "l": "A team",
    "n": "More than one person keeping it going.",
    "p": {
     "five": 2,
     "openjibo": 1
    },
    "f": {
     "five": "Run by a volunteer team."
    },
    "m": {
     "phoenix": "Run by one person, with no uptime guarantee (per its terms)."
    }
   },
   {
    "l": "Me",
    "n": "I’ll run my own.",
    "p": {
     "openjibo": 3
    },
    "f": {
     "openjibo": "Made to be run by you."
    },
    "m": {
     "five": "Self-hosting isn’t documented as an easy path yet."
    }
   },
   {
    "l": "I don’t mind",
    "n": "",
    "p": {},
    "f": {},
    "m": {}
   }
  ]
 },
 {
  "q": "Where would you like to get help if you’re stuck?",
  "o": [
   {
    "l": "A big community",
    "n": "Discord, forum and a written guide.",
    "p": {
     "five": 2,
     "openjibo": 1
    },
    "f": {
     "five": "Jibo Revival Group Discord, forum and jibo.guide."
    },
    "m": {}
   },
   {
    "l": "Help tickets",
    "n": "A private ticket with the maintainer.",
    "p": {
     "phoenix": 2
    },
    "f": {
     "phoenix": "Its own Discord with help tickets."
    },
    "m": {
     "five": "No ticket system; help is in the community Discord and forum.",
     "openjibo": "No ticket system; help is in the community and on GitHub."
    }
   },
   {
    "l": "I’ll figure it out",
    "n": "",
    "p": {},
    "f": {},
    "m": {}
   }
  ]
 },
 {
  "q": "What language should Jibo speak?",
  "o": [
   {
    "l": "English",
    "n": "",
    "p": {},
    "f": {},
    "m": {}
   },
   {
    "l": "Spanish or Romanian",
    "n": "He still listens in English.",
    "p": {
     "five": 3
    },
    "f": {
     "five": "Speaks Spanish and Romanian."
    },
    "m": {
     "phoenix": "English only.",
     "openjibo": "English only."
    }
   }
  ]
 }
];
// Server picker: one question at a time, then the best match in its own branding with what fits and what doesn't.
(() => {
  const keys = Object.keys(SERVERS);
  const quizEl = document.getElementById('quiz'), compareEl = document.getElementById('compare');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  let answers = [];

  function show(view) {  // view: '' (start), 'quiz', 'compare'
    quizEl.hidden = view !== 'quiz';
    compareEl.hidden = view !== 'compare';
    if (view === 'quiz') { if (answers.length === QUIZ.length) result(); else question(); }
    if (view) (view === 'quiz' ? quizEl : compareEl).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function question() {
    const i = answers.length, q = QUIZ[i];
    quizEl.innerHTML = `<div class="q-top"><span class="q-count">Question ${i + 1} of ${QUIZ.length}</span>
      <div class="q-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${QUIZ.length}" aria-valuenow="${i}"><span style="width:${i / QUIZ.length * 100}%"></span></div></div>
      <h2 class="q-title" tabindex="-1">${esc(q.q)}</h2>
      <div class="q-options">${q.o.map((o, n) => `<button type="button" class="q-option" data-n="${n}"><strong>${esc(o.l)}</strong>${o.n ? `<span>${esc(o.n)}</span>` : ''}</button>`).join('')}</div>
      <div class="q-nav">${i ? '<button type="button" class="q-back">← Back</button>' : '<span></span>'}<a href="#compare" data-go="compare">Skip to the full table</a></div>`;
    quizEl.querySelector('.q-title').focus({ preventScroll: true });
  }

  function result() {
    const score = Object.fromEntries(keys.map((k) => [k, BASE[k] || 0]));  // overall strength, then your answers
    const fits = Object.fromEntries(keys.map((k) => [k, []])), misses = Object.fromEntries(keys.map((k) => [k, []]));
    answers.forEach((n, i) => {
      const o = QUIZ[i].o[n];
      keys.forEach((k) => { score[k] += o.p[k] || 0; if (o.f[k]) fits[k].push(o.f[k]); if (o.m[k]) misses[k].push(o.m[k]); });
    });
    const max = Math.max(...keys.map((k) => score[k]));
    // Ties go to the server with fewer things that don't fit you, then the one ahead on more rows overall.
    const ranked = keys.slice().sort((a, b) => score[b] - score[a] || misses[a].length - misses[b].length || (BASE[b] || 0) - (BASE[a] || 0));
    const best = ranked[0], s = SERVERS[best];
    const list = (items, cls, empty) => items.length ? `<ul class="${cls}">${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : `<p class="r-empty">${empty}</p>`;
    quizEl.innerHTML = `<div class="result server ${best}">
        <p class="r-eyebrow">Your best overall match</p>
        <div class="server-identity"><img class="server-logo${best === 'openjibo' ? ' openjibo-logo' : ''}" src="./assets/${s.logo}" width="64" height="64" alt=""><h2 class="r-name" tabindex="-1">${esc(s.name)}</h2></div>
        <div class="r-cols">
          <div><h3><span aria-hidden="true">+</span> Why it fits you</h3>${list(fits[best], 'r-fit', 'It does what you asked for, with no strong pull either way.')}</div>
          <div><h3><span aria-hidden="true">−</span> What doesn’t quite fit</h3>${list(misses[best], 'r-miss', 'Nothing you asked for is missing.')}</div>
        </div>
        <a class="visit-button" href="${s.site}" target="_blank" rel="noopener noreferrer">Visit ${esc(s.name)} <span aria-hidden="true">↗</span></a>
      </div>
      <div class="r-scores"><h3>How each server matched</h3>${ranked.map((k) => `<div class="r-score"><span>${esc(SERVERS[k].name)}</span><div class="q-bar ${k}"><span style="width:${max ? score[k] / max * 100 : 0}%"></span></div><em>${misses[k].length ? misses[k].length + ' thing' + (misses[k].length > 1 ? 's' : '') + ' that don’t fit' : 'nothing missing'}</em></div>`).join('')}</div>
      <div class="r-others"><h3>Why not the others?</h3>${ranked.slice(1).map((k) => `<div class="r-other server ${k}">
        <div class="server-identity"><img class="server-logo${k === 'openjibo' ? ' openjibo-logo' : ''}" src="./assets/${SERVERS[k].logo}" width="40" height="40" alt=""><span class="server-name">${esc(SERVERS[k].name)}</span></div>
        <div class="r-cols"><div><h4><span aria-hidden="true">−</span> Doesn’t fit what you asked for</h4>${list(misses[k], 'r-miss', 'Nothing you asked for is missing; it just matched fewer of your answers overall.')}</div>
        <div><h4><span aria-hidden="true">+</span> Still good at</h4>${list(fits[k], 'r-fit', 'None of your answers pointed here.')}</div></div>
        <a class="visit-button" href="${SERVERS[k].site}" target="_blank" rel="noopener noreferrer">Visit ${esc(SERVERS[k].name)} <span aria-hidden="true">↗</span></a></div>`).join('')}</div>
      <div class="q-nav"><button type="button" class="q-restart">Start over</button><a class="cta small" href="#compare" data-go="compare">See the full table</a></div>`;
    quizEl.querySelector('.r-name').focus({ preventScroll: true });
  }

  quizEl.addEventListener('click', (e) => {
    const opt = e.target.closest('.q-option');
    if (opt) { answers.push(+opt.dataset.n); answers.length === QUIZ.length ? result() : question(); return; }
    if (e.target.closest('.q-back')) { answers.pop(); question(); }
    if (e.target.closest('.q-restart')) { answers = []; question(); }
  });
  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) { e.preventDefault(); history.replaceState(null, '', '#' + go.dataset.go); show(go.dataset.go); }
  });
  const start = location.hash.slice(1);
  show(start === 'quiz' || start === 'compare' ? start : '');
})();
