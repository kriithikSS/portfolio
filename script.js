/* ============================================================
   SKILLS DATA — Edit this array to add/remove skills.
   Fields: name, pct (0-100), cat, color ('main'|'green'|'yellow'|'pink')
   ============================================================ */
var SKILLS = [
  { name: 'Python',          pct: 88, cat: 'language',  color: 'main'   },
  { name: 'JavaScript',      pct: 85, cat: 'language',  color: 'main'   },
  { name: 'Java',            pct: 70, cat: 'language',  color: 'main'   },
  { name: 'C++',             pct: 65, cat: 'language',  color: 'main'   },
  { name: 'HTML & CSS',      pct: 90, cat: 'language',  color: 'green'  },
  { name: 'Rust',            pct: 55, cat: 'language',  color: 'yellow' },
  { name: 'React Native',    pct: 82, cat: 'framework', color: 'main'   },
  { name: 'React',           pct: 80, cat: 'framework', color: 'main'   },
  { name: 'Node.js',         pct: 75, cat: 'framework', color: 'green'  },
  { name: 'Express.js',      pct: 72, cat: 'framework', color: 'green'  },
  { name: 'REST APIs',       pct: 78, cat: 'framework', color: 'main'   },
  { name: 'Firebase',        pct: 85, cat: 'cloud',     color: 'yellow' },
  { name: 'AWS RDS',         pct: 72, cat: 'cloud',     color: 'yellow' },
  { name: 'AWS EC2',         pct: 65, cat: 'cloud',     color: 'yellow' },
  { name: 'Vercel',          pct: 80, cat: 'cloud',     color: 'green'  },
  { name: 'GitHub',          pct: 88, cat: 'cloud',     color: 'main'   },
  { name: 'MySQL',           pct: 76, cat: 'database',  color: 'pink'   },
  { name: 'PostgreSQL',      pct: 74, cat: 'database',  color: 'pink'   },
  { name: 'MongoDB',         pct: 70, cat: 'database',  color: 'pink'   },
  { name: 'Firestore',       pct: 82, cat: 'database',  color: 'pink'   },
  { name: 'Git',             pct: 85, cat: 'tools',     color: 'main'   },
  { name: 'Chrome Ext APIs', pct: 78, cat: 'tools',     color: 'main'   },
  { name: 'Expo',            pct: 80, cat: 'tools',     color: 'green'  },
  { name: 'Turbo Engine',    pct: 55, cat: 'tools',     color: 'yellow' },
  { name: 'Salesforce',      pct: 60, cat: 'tools',     color: 'main'   },
];

var CATEGORIES = [
  { key: 'all',       label: 'All',            bg: '#000',    fg: '#fff' },
  { key: 'language',  label: 'Languages',      bg: '#88aaff', fg: '#000' },
  { key: 'framework', label: 'Frameworks',     bg: '#7FCA8F', fg: '#000' },
  { key: 'cloud',     label: 'Cloud & DevOps', bg: '#F5C518', fg: '#000' },
  { key: 'database',  label: 'Databases',      bg: '#F06292', fg: '#000' },
  { key: 'tools',     label: 'Tools',          bg: '#dde6f0', fg: '#000' },
];

var BAR_COLORS = { main: 'var(--main)', green: 'var(--green)', yellow: 'var(--yellow)', pink: 'var(--pink)' };
var activeSkillCat = 'all';

/* ── Skills rendering ── */
function initSkills() {
  renderSkillTabs();
  renderSkillBars('all');
  renderSkillCloud('all');
  fetchGitHub();
  fetchLeetCode();
}

function renderSkillTabs() {
  var wrap = document.getElementById('skill-tabs');
  if (!wrap) return;
  wrap.innerHTML = CATEGORIES.map(function(c) {
    var isActive = c.key === activeSkillCat;
    return '<button class="stab' + (isActive ? ' stab-active' : '') + '" onclick="filterSkills(\'' + c.key + '\')">' + c.label + '</button>';
  }).join('');
}

function filterSkills(cat) {
  activeSkillCat = cat;
  renderSkillTabs();
  renderSkillBars(cat);
  renderSkillCloud(cat);
  setTimeout(animateNeoProgress, 50);
}

function renderSkillBars(cat) {
  var el = document.getElementById('skill-bars');
  if (!el) return;
  var list = (cat === 'all' ? SKILLS : SKILLS.filter(function(s) { return s.cat === cat; }))
    .slice().sort(function(a, b) { return b.pct - a.pct; });
  el.innerHTML = list.map(function(s) {
    var fill = BAR_COLORS[s.color] || 'var(--main)';
    var cm = CATEGORIES.find(function(c) { return c.key === s.cat; }) || CATEGORIES[0];
    return '<div class="sk2-item">' +
      '<div class="sk2-top">' +
        '<span class="sk2-name">' + s.name + '</span>' +
        '<span class="sk2-badge" style="background:' + cm.bg + ';color:' + cm.fg + '">' + cm.label + '</span>' +
        '<span class="sk2-pct">' + s.pct + '%</span>' +
      '</div>' +
      '<div class="neo-progress"><div class="neo-progress-fill" data-pct="' + s.pct + '" style="background:' + fill + ';transform:translateX(-100%)"></div></div>' +
    '</div>';
  }).join('');
  setTimeout(animateNeoProgress, 60);
}

function renderSkillCloud(cat) {
  var el = document.getElementById('skill-cloud');
  if (!el) return;
  var cats = cat === 'all' ? CATEGORIES.slice(1) : CATEGORIES.filter(function(c) { return c.key === cat; });
  el.innerHTML = cats.map(function(c) {
    var items = SKILLS.filter(function(s) { return s.cat === c.key; });
    return '<div class="sk2-group">' +
      '<div class="sk2-group-title" style="background:' + c.bg + ';color:' + c.fg + '">' + c.label + '</div>' +
      '<div class="sk2-tags">' + items.map(function(s) { return '<span class="sk2-tag" title="' + s.pct + '%">' + s.name + '</span>'; }).join('') + '</div>' +
    '</div>';
  }).join('');
}

function animateNeoProgress() {
  document.querySelectorAll('.neo-progress-fill').forEach(function(b) {
    var pct = parseInt(b.getAttribute('data-pct') || '0', 10);
    b.style.transform = 'translateX(-' + (100 - pct) + '%)';
  });
}

/* ══════════════════════════════════════════════
   GITHUB CONTRIBUTION HEATMAP
   API: github-contributions-api.jogruber.de
   ══════════════════════════════════════════════ */
var GH_COLORS = ['#ebedf0','#9be9a8','#40c463','#30a14e','#216e39'];
var GH_USER = 'kriithikSS';

function fetchGitHub() {
  var wrap = document.getElementById('gh-heatmap');
  var chip = document.getElementById('gh-total');
  if (!wrap) return;
  fetch('https://github-contributions-api.jogruber.de/v4/' + GH_USER + '?y=last')
    .then(function(r) { return r.json(); })
    .then(function(data) {
      var total = Object.values(data.total).reduce(function(a,b){ return a+b; }, 0);
      if (chip) chip.textContent = total + ' contributions this year';
      renderGHHeatmap(data.contributions, wrap);
    })
    .catch(function() {
      wrap.innerHTML = '<div class="hm-error">Could not load GitHub data. <a href="https://github.com/' + GH_USER + '" target="_blank">View on GitHub ↗</a></div>';
    });
}

function renderGHHeatmap(contributions, wrap) {
  wrap.innerHTML = '';
  // Pad to start on Sunday
  var padded = [];
  var startDay = new Date(contributions[0].date).getDay();
  for (var p = 0; p < startDay; p++) padded.push(null);
  contributions.forEach(function(c) { padded.push(c); });
  while (padded.length % 7 !== 0) padded.push(null);

  var grid = document.createElement('div');
  grid.className = 'hm-grid';

  // Build weeks (columns of 7)
  for (var i = 0; i < padded.length; i += 7) {
    var col = document.createElement('div');
    col.className = 'hm-col';
    for (var j = i; j < i + 7; j++) {
      var cell = document.createElement('div');
      cell.className = 'hm-cell';
      var day = padded[j];
      if (day) {
        cell.style.background = GH_COLORS[day.level] || GH_COLORS[0];
        cell.setAttribute('title', day.date + ': ' + day.count + ' contribution' + (day.count !== 1 ? 's' : ''));
      } else {
        cell.style.background = 'transparent';
      }
      col.appendChild(cell);
    }
    grid.appendChild(col);
  }
  wrap.appendChild(grid);
}

/* ══════════════════════════════════════════════
   LEETCODE STATS
   API: alfa-leetcode-api.onrender.com
   ══════════════════════════════════════════════ */
var LC_USER = '6K6KrrBkfH';

function fetchLeetCode() {
  var el = document.getElementById('lc-stats');
  if (!el) return;
  fetch('https://alfa-leetcode-api.onrender.com/' + LC_USER + '/solved')
    .then(function(r) { return r.json(); })
    .then(function(d) { renderLCStats(d, el); })
    .catch(function() {
      fetch('https://leetcode-stats-api.herokuapp.com/' + LC_USER.toLowerCase())
        .then(function(r) { return r.json(); })
        .then(function(d) { renderLCStats(d, el); })
        .catch(function() {
          el.innerHTML = '<div class="hm-error">Could not load stats. <a href="https://leetcode.com/' + LC_USER + '" target="_blank">View profile ↗</a></div>';
        });
    });
  // Fetch calendar separately
  fetchLeetCodeCalendar();
}

var LC_COLORS = ['#ebedf0','#ffd60a','#ffb700','#ff8800','#ff6500'];

function fetchLeetCodeCalendar() {
  var wrap = document.getElementById('lc-heatmap-wrap');
  var leg  = document.getElementById('lc-legend');
  if (!wrap) return;
  fetch('https://alfa-leetcode-api.onrender.com/' + LC_USER + '/calendar')
    .then(function(r) { return r.json(); })
    .then(function(d) {
      var cal = d.submissionCalendar;
      if (typeof cal === 'string') cal = JSON.parse(cal);
      if (!cal || !Object.keys(cal).length) throw new Error('empty');
      wrap.style.display = 'block';
      if (leg) leg.style.display = 'flex';
      renderLCCalendar(cal, wrap);
    })
    .catch(function() {
      /* silently hide if calendar unavailable */
    });
}

function renderLCCalendar(calObj, wrap) {
  wrap.innerHTML = '';
  
  // Normalize API timestamps (seconds) to YYYY-MM-DD strings
  var dateMap = {};
  for (var key in calObj) {
    var d = new Date(parseInt(key) * 1000);
    var y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
    var dStr = y + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
    dateMap[dStr] = (dateMap[dStr] || 0) + calObj[key];
  }

  var today = new Date();
  var days = [];
  for (var i = 364; i >= 0; i--) {
    var d = new Date(today);
    d.setDate(today.getDate() - i);
    var y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
    var dStr = y + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
    
    var count = dateMap[dStr] || 0;
    var level = count === 0 ? 0 : count <= 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4;
    days.push({ date: dStr, count: count, level: level });
  }
  // Pad to start on Sunday
  var padded = [];
  var startDay = new Date(days[0].date).getDay();
  for (var p = 0; p < startDay; p++) padded.push(null);
  days.forEach(function(d) { padded.push(d); });
  while (padded.length % 7 !== 0) padded.push(null);

  var grid = document.createElement('div');
  grid.className = 'hm-grid';
  for (var i = 0; i < padded.length; i += 7) {
    var col = document.createElement('div');
    col.className = 'hm-col';
    for (var j = i; j < i + 7; j++) {
      var cell = document.createElement('div');
      cell.className = 'hm-cell';
      var day = padded[j];
      if (day) {
        cell.style.background = LC_COLORS[day.level];
        cell.setAttribute('title', day.date + ': ' + day.count + ' submission' + (day.count !== 1 ? 's' : ''));
      } else {
        cell.style.background = 'transparent';
      }
      col.appendChild(cell);
    }
    grid.appendChild(col);
  }
  wrap.appendChild(grid);
}

function renderLCStats(d, el) {
  var total  = d.solvedProblem  || d.totalSolved  || 0;
  var easy   = d.easySolved     || 0;
  var medium = d.mediumSolved   || 0;
  var hard   = d.hardSolved     || 0;
  el.innerHTML =
    '<div class="lc-total"><b>' + total + '</b><small>Problems Solved</small></div>' +
    '<div class="lc-diff-bars">' +
      lcDiffBar('Easy',   easy,   842,  '#00b8a3') +
      lcDiffBar('Medium', medium, 1767, '#ffc01e') +
      lcDiffBar('Hard',   hard,   758,  '#ff375f') +
    '</div>';
  setTimeout(animateNeoProgress, 50);
}

function lcDiffBar(label, count, outOf, color) {
  var pct = Math.min(100, outOf > 0 ? Math.round((count / outOf) * 100) : 0);
  return '<div class="lc-diff-item">' +
    '<div class="lc-diff-label"><span style="color:' + color + ';font-weight:800">' + label + '</span><b>' + count + '</b></div>' +
    '<div class="neo-progress"><div class="neo-progress-fill" data-pct="' + pct + '" style="background:' + color + '"></div></div>' +
  '</div>';
}

/* ── Navigation ── */
function go(page, el) {
  document.querySelectorAll('.ni').forEach(function(n) { n.classList.remove('active'); });
  if (el) el.classList.add('active');
  document.querySelectorAll('.pg').forEach(function(p) { p.classList.remove('active'); });
  var pg = document.getElementById('pg-' + page);
  if (pg) {
    pg.classList.add('active');
    if (page === 'skills') setTimeout(animateNeoProgress, 80);
  }
  return false;
}

/* ── Form ── */
function submitForm(e) {
  e.preventDefault();
  var btn = document.getElementById('fsub');
  btn.textContent = 'Sending…'; btn.disabled = true;
  setTimeout(function() {
    document.getElementById('fok').classList.add('show');
    ['fn','fe','fm'].forEach(function(id) { document.getElementById(id).value = ''; });
    btn.textContent = '✉ Send Message'; btn.disabled = false;
    setTimeout(function() { document.getElementById('fok').classList.remove('show'); }, 4000);
  }, 900);
}
