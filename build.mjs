// CuriousChemists website builder.  Run:  node build.mjs   -> writes the finished site to docs/
import fs from 'node:fs';
import path from 'node:path';

/* ---------- THINGS YOU WILL EDIT ---------- */
const SITE_URL = (process.env.SITE_URL || 'https://laopizhi.github.io/curiouschemists').replace(/\/$/, ''); // the final web address
const HIDE_FROM_SEARCH = true; // change to false for the final version so Google can list the site
const EMAIL = 'curious.chemistss@gmail.com';
const PHONE = '+1 (949) 880-6898';
const FORM = 'https://forms.gle/pPUYJycwGepGmpQ56';
const STATS = [['3,000+', 'student attendances'], ['150+', 'sessions'], ['9', 'sites visited']];

// photo: a file name in src/assets/team, or leave it out to show initials
const LEADS = [
  { name: 'Amy Yao', role: 'Founder', photo: 'amy' },
  { name: 'Chris Tang', role: 'Co-Founder', photo: 'chris' },
  { name: 'Owen G', role: 'Vice President', photo: 'owen-wide' },
  { name: 'Ivy L', role: 'Vice President', photo: 'ivy' },
];
const MEDIA = [{ name: 'Ann Gong', photo: 'ann' }];
const LOGISTICS = [{ name: 'Alice Guo', photo: 'alice' }];
const CURRICULUM = [{ name: 'Amy G' }, { name: 'Celia X', photo: 'celia' }, { name: 'Dorothy C', photo: 'dorothy' }];
const ACTIVITY = [
  { name: 'Eric H', photo: 'eric' }, { name: 'Oscar L', photo: 'oscar' }, { name: 'Joline T', photo: 'joline' },
  { name: 'Ashley M', photo: 'ashley' }, { name: 'Elizabeth L', photo: 'elizabeth' }, { name: 'Zoe L', photo: 'zoe' },
  { name: 'Charlotte Y' },
  { name: 'George A' }, { name: 'Blake M' }, { name: 'Cherry B' }, { name: 'Sissi W' }, { name: 'Dora Z' }, { name: 'Soren F' },
  { name: 'Harry L' }, { name: 'Alex Z' }, { name: 'Kevin S' }, { name: 'Jason L' }, { name: 'Teresa L' }, { name: 'Johnny T' },
];
const EXPERIMENTS = [
  { id: 'elephant-toothpaste', name: 'Elephant Toothpaste', idea: 'Exothermic reactions', text: 'Hydrogen peroxide (H<sub>2</sub>O<sub>2</sub>) rapidly decomposes and gives off heat, creating a massive foam eruption that looks like toothpaste for an elephant.' },
  { id: 'lava-lamp', name: 'Lava Lamp', idea: 'Density and immiscibility', text: 'Students make their own lava lamp from simple household ingredients, then watch the colorful “lava” blobs rise and fall.' },
  { id: 'volcano', wide: true, name: 'Volcano Eruption', idea: 'Acid-base reactions', text: 'The classic, made with baking soda and vinegar. The “lava” fizzes and flows as the acid and base react.' },
  { id: 'catapult', name: 'Catapult Competition', idea: 'Force and energy', text: 'Students build a simple catapult from craft sticks and rubber bands, then launch small objects to see whose design goes furthest.' },
];
// The rest of the curriculum. To add a picture: put a square-ish image in src/assets/experiments
// and add photo: 'file-name.jpg' to that line. Without one, the spot stays blank.
const MORE = [
  { id: 'reactions', name: 'Chemical reactions', items: [
    { id: 'vitamin-c-clock', name: 'Vitamin C Clock', idea: 'Reaction speed', text: 'Mix two liquids and wait. Vitamin C holds the reaction back until it runs out, then the cup suddenly turns dark blue.' },
    { id: 'titration-mystery', name: 'Titration Mystery', idea: 'Acids, bases and pH', text: 'Students add baking soda solution to vinegar drop by drop, using red cabbage juice as an indicator that changes color.' },
    { id: 'invisible-ink', name: 'Invisible Ink', idea: 'Heat reactions', text: 'Write a secret message in lemon juice, let it dry until it disappears, then bring it back with the heat of a hair dryer.' },
    { id: 'chemistry-that-glows', name: 'Chemistry That Glows', idea: 'Chemiluminescence', text: 'We dim the lights and demonstrate how luminol gives off a blue glow, the same reaction investigators use to find traces of blood.' },
    { id: 'lemon-battery', name: 'Lemon Battery', idea: 'Electrochemistry', text: 'A nail, a copper penny and a lemon make a simple battery. The mission is to light a small LED.' },
  ] },
  { id: 'materials', name: 'Water and materials', items: [
    { id: 'slime', name: 'Slime Making', idea: 'Polymers and cross-linking', text: 'An activator links the long chains in glue together, turning a runny liquid into stretchy slime.' },
    { id: 'diy-needoh', name: 'DIY Needoh', idea: 'Soft materials', text: 'Students fill a balloon with flour or cornstarch to make their own squishy toy, and see how soft materials change shape under pressure.' },
    { id: 'fake-snow', name: 'Fake Snow', idea: 'Osmosis', text: 'Add water to a superabsorbent powder and watch it swell into fluffy “snow.” Then add salt and see what happens.' },
    { id: 'ice-cream', name: 'Ice Cream in a Bag', idea: 'Freezing point depression', text: 'Salt makes ice cold enough to freeze cream. Students shake a bag for about ten minutes until it firms into ice cream.' },
    { id: 'bubble-contest', name: 'Bubble Blowing Contest', idea: 'Surface tension', text: 'Students blow through a soapy cloth stretched over a cup. The longest bubble chain wins.' },
    { id: 'walking-water', name: 'Walking Water', idea: 'Capillary action', text: 'Colored water climbs through strips of paper towel and travels from one cup to the next, moving up against gravity.' },
    { id: 'rainbow-water', name: 'Rainbow Sugar Water', idea: 'Density', text: 'Each color holds a different amount of sugar. Poured slowly, the layers stack into a rainbow in one glass.' },
    { id: 'cloud-in-a-bottle', name: 'Cloud in a Bottle', idea: 'Condensation', text: 'Twist a plastic bottle to squeeze the air inside, let go, and a cloud appears as the air cools.' },
  ] },
  { id: 'forces', name: 'Forces and engineering', items: [
    { id: 'balloon-car', name: 'Balloon Car Competition', idea: 'Thrust and energy', text: 'Teams build a car from cardboard, bottle caps and a balloon. The one that rolls furthest wins.' },
    { id: 'stomp-rockets', name: 'Stomp Rockets', idea: 'Air pressure', text: 'Students make a paper rocket, stomp to launch it, then change one feature and test it again.' },
    { id: 'vortex-cannon', name: 'Vortex Cannon', idea: 'Moving air', text: 'A cup and a balloon become a cannon that fires doughnut-shaped rings of air at a paper target.' },
    { id: 'parachute', name: 'Parachute Drop', idea: 'Gravity and air resistance', text: 'Pairs build a tissue paper parachute for a minifigure and try to land it inside a container that keeps getting smaller.' },
    { id: 'spaghetti-tower', name: 'Spaghetti Tower', idea: 'Strong shapes', text: 'Using only spaghetti and marshmallows, teams build a tower that stands by itself and learn why triangles make it stronger.' },
    { id: 'string-telephone', name: 'String Telephone', idea: 'Sound waves', text: 'Two cups and a string carry a secret word across the room. Students compare a tight, loose and pinched string.' },
    { id: 'bird-feeder', name: 'Bird Feeder', idea: 'Engineering design', text: 'Students plan, build and improve a bird feeder made from a plastic bottle, following the steps real engineers use.' },
  ] },
  { id: 'life-and-ai', name: 'Life science and AI', items: [
    { id: 'strawberry-dna', name: 'Strawberry DNA', idea: 'DNA extraction', text: 'Smash a strawberry, filter it, add cold rubbing alcohol, and lift out white strings of real DNA.' },
    { id: 'dna-candy', name: 'DNA Candy Model', idea: 'The double helix', text: 'Gummy bears and Twizzlers become a twisted ladder, with each color standing for one of DNA’s four bases.' },
    { id: 'yeast-balloon', name: 'Yeast Balloon', idea: 'Fermentation', text: 'Yeast eats sugar and gives off carbon dioxide, which blows up a balloon on top of the bottle.' },
    { id: 'ai-literacy', name: 'AI Literacy Games', idea: 'How AI learns', text: 'Two drawing games show how a bad example can mislead AI, and why a detailed prompt works better than a vague one.' },
  ] },
];
const TOTAL = EXPERIMENTS.length + MORE.reduce((n, g) => n + g.items.length, 0);
/* ------------------------------------------ */

const MENU = [
  { label: 'About', items: [['about', 'Our Story', 'How it began and what we value'], ['team', 'Our Team', 'The students who run it']] },
  { label: 'Programs', items: [['sessions', 'How Sessions Work', 'What happens in the classroom'], ['experiments', 'Experiments', 'Everything we bring to class'], ['impact', 'Our Impact', 'Where we’ve been so far']] },
  { label: 'Get Involved', items: [['volunteer', 'Volunteer', 'Teach, design or organize'], ['schools', 'For Schools', 'Bring us to your students'], ['contact', 'Contact', 'Email, phone and location']] },
];

let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function foam(cls = '') { // the bubbly edge, borrowed from elephant toothpaste
  seed = 11; let c = '';
  for (let x = -20; x < 1640; x += 20 + rnd() * 20) { const r = 26 + rnd() * 24; c += `<circle cx="${x | 0}" cy="${(84 - rnd() * 16) | 0}" r="${r | 0}"/>`; }
  for (let i = 0; i < 26; i++) c += `<circle cx="${(rnd() * 1600) | 0}" cy="${(12 + rnd() * 34) | 0}" r="${(3 + rnd() * 6) | 0}"/>`;
  return `<svg class="foam ${cls}" viewBox="0 0 1600 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect y="76" width="1600" height="16"/>${c}</svg>`;
}
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

function layout(p) {
  const root = p.is404 ? SITE_URL + '/' : p.slug ? '../' : './';
  const url = SITE_URL + '/' + (p.slug ? p.slug + '/' : '');
  const L = s => root + (s ? s + '/' : '');
  const group = MENU.find(g => g.items.some(i => i[0] === p.slug));
  const nav = MENU.map((g, i) => `<li class="group"><button type="button" aria-expanded="false" aria-controls="m${i}"${g === group ? ' class="on"' : ''}>${g.label}<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg></button>
      <ul id="m${i}">${g.items.map(([s, t, d]) => `<li><a href="${L(s)}"${s === p.slug ? ' aria-current="page"' : ''}><b>${t}</b><span>${d}</span></a></li>`).join('')}</ul></li>`).join('\n    ');
  const ld = { '@context': 'https://schema.org', '@type': 'Organization', name: 'CuriousChemists', url: SITE_URL + '/', logo: SITE_URL + '/assets/img/logo.png', email: EMAIL, telephone: PHONE, description: 'Student-led organization bringing free, hands-on science experiments to elementary schools.', address: { '@type': 'PostalAddress', addressLocality: 'Irvine', addressRegion: 'CA', addressCountry: 'US' } };
  const head = p.slug || p.is404 ? `<header class="band ${p.color}"><div class="wrap">
  ${group ? `<nav class="sub" aria-label="${group.label}"><span>${group.label}</span>${group.items.map(([s, t]) => `<a href="${L(s)}"${s === p.slug ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>` : ''}
  <h1>${p.h1}</h1><p class="lede">${p.lede}</p></div>${foam()}</header>` : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
${HIDE_FROM_SEARCH || p.is404 ? '<meta name="robots" content="noindex">' : ''}
${p.is404 ? '' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="CuriousChemists">
<meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE_URL}/assets/img/share.jpg">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#1800ac">
<link rel="icon" type="image/png" href="${root}assets/img/logo.png">
<link rel="preload" href="${root}assets/fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/style.css">
${p.slug || p.is404 ? '' : `<script type="application/ld+json">${JSON.stringify(ld)}</script>`}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="top"><div class="wrap">
  <a class="brand" href="${root}"><img src="${root}assets/img/logo.png" width="44" height="44" alt="">CuriousChemists</a>
  <button class="burger" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav id="menu" aria-label="Main"><ul class="menu">
    <li><a class="plain" href="${root}"${!p.slug && !p.is404 ? ' aria-current="page"' : ''}>Home</a></li>
    ${nav}
  </ul></nav>
</div></div>
<main id="main">
${head}
${p.body(root, L)}
</main>
<footer>${foam('flip')}<div class="wrap foot">
  <div><a class="brand" href="${root}"><img src="${root}assets/img/logo.png" width="44" height="44" alt="">CuriousChemists</a><p>Free, hands-on science for elementary students. Based in Irvine, California.</p>
  <p><a href="mailto:${EMAIL}">${EMAIL}</a><br><a href="tel:+19498806898">${PHONE}</a></p></div>
  ${MENU.map(g => `<nav aria-label="${g.label} links"><h2>${g.label}</h2><ul>${g.items.map(([s, t]) => `<li><a href="${L(s)}">${t}</a></li>`).join('')}</ul></nav>`).join('')}
</div></footer>
<script src="${root}assets/site.js" defer></script>
</body></html>`;
}

const img = (r, n, w, h, alt, extra = 'loading="lazy"') => `<img src="${r}assets/img/${n}.webp" width="${w}" height="${h}" alt="${alt}" ${extra}>`;
const person = r => m => `<li><div class="face">${m.photo ? `<img src="${r}assets/team/${m.photo}.webp" width="560" height="560" alt="${m.name}" loading="lazy">` : `<span aria-hidden="true">${m.name.split(' ').map(x => x[0]).join('')}</span>`}</div><h3>${m.name}</h3>${m.role ? `<p>${m.role}</p>` : ''}</li>`;
const next = (href, t, d) => `<section class="wrap"><a class="next" href="${href}"><span>${d}</span><b>${t}</b></a></section>`;
const stats = `<dl class="stats">${STATS.map(([n, l]) => `<div><dt>${l}</dt><dd>${n}</dd></div>`).join('')}</dl>`;

const PAGES = [
{ slug: '', title: 'CuriousChemists | Free Hands-On Science for Schools in Irvine, CA', desc: 'CuriousChemists is a student-led group from Irvine, California that brings free, hands-on science experiments to elementary schools.',
  body: (r, L) => `<section class="hero"><div class="say"><h1>Sparking curiosity for every kid.</h1>
  <p>We’re high school students who bring free, hands-on science experiments to elementary schools.</p>
  <p class="btns"><a class="btn" href="${L('volunteer')}">Volunteer with us</a><a class="btn line" href="${L('schools')}">Bring us to your school</a></p></div>
  <div class="pic">${img(r, 'slime', 1100, 1467, 'Students’ hands scooping up bright blue crystals from a tray', 'fetchpriority="high"')}</div>${foam()}</section>
<section class="wrap">${stats}</section>
<section class="wrap doors" aria-label="Explore the site">
  <a class="door wide" href="${L('experiments')}">${img(r, 'toothpaste', 1000, 1334, 'Foam erupting from a bottle into a yellow tray')}<span><b>Experiments</b>Watch foam, lava and catapults in action</span></a>
  <a class="door" href="${L('about')}">${img(r, 'carpet', 1400, 1049, 'A volunteer presenting to students seated on a rainbow carpet')}<span><b>Our Story</b>From one classroom visit to 150+ sessions</span></a>
  <a class="door" href="${L('team')}">${img(r, 'icecream', 1700, 956, 'Two volunteers presenting a lesson on making ice cream')}<span><b>Our Team</b>Meet the students behind it</span></a>
  <a class="door wide" href="${L('sessions')}">${img(r, 'volcano', 1700, 956, 'Volunteers teaching a volcanic eruption lesson to a class')}<span><b>How Sessions Work</b>What a visit looks like, start to finish</span></a>
</section>` },

{ slug: 'about', color: 'green', title: 'Our Story | CuriousChemists', desc: 'How CuriousChemists grew from a single classroom visit into a student-led STEM outreach program, and the values behind it.',
  h1: 'Built by students, for students', lede: 'Our mission is to inspire young students with fun, hands-on STEM activities, and to build digital literacy by working in basic AI concepts.',
  body: (r, L) => `<section class="wrap split">${img(r, 'carpet', 1400, 1049, 'A volunteer presenting elephant toothpaste to students on a rainbow carpet')}
  <div><h2>How CuriousChemists began</h2><p>CuriousChemists started with a simple observation: too many elementary students never get to experience the excitement of real science. Textbook learning is valuable, but watching a foam volcano erupt? That’s a memory that sticks.</p>
  <p>Founded by a high school junior, the program grew from a single classroom visit into a structured STEM outreach initiative spanning multiple schools and sessions.</p></div></section>
<section class="quote"><blockquote class="wrap">“The goal isn’t just to teach, it’s to show every student that they belong in science.”</blockquote></section>
<section class="wrap"><h2>What we value</h2><dl class="values">
  <div><dt>Curiosity</dt><dd>We love asking questions, answering questions, and inspiring questions.</dd></div>
  <div><dt>Accessibility</dt><dd>Sessions are free and brought directly to schools.</dd></div>
  <div><dt>Leadership</dt><dd>High schoolers guide younger students, showing science is for everyone.</dd></div>
  <div><dt>Innovation</dt><dd>We connect our hands-on experiments with real-world science and AI concepts.</dd></div></dl></section>
${next(L('team'), 'Meet our team', 'Next')}` },

{ slug: 'team', color: 'green', title: 'Our Team | CuriousChemists', desc: 'Meet the founders, directors and activity leaders who run CuriousChemists.',
  h1: 'Our team', lede: 'CuriousChemists is planned, taught and run by students.',
  body: (r, L) => `<section class="wrap"><h2>Leadership</h2><ul class="people big">${LEADS.map(person(r)).join('')}</ul></section>
<section class="wrap"><h2>Media Director</h2><ul class="people">${MEDIA.map(person(r)).join('')}</ul></section>
<section class="wrap"><h2>Data &amp; Logistics Director</h2><ul class="people">${LOGISTICS.map(person(r)).join('')}</ul></section>
<section class="wrap"><h2>Curriculum Directors</h2><ul class="people">${CURRICULUM.map(person(r)).join('')}</ul></section>
<section class="wrap"><h2>Activity Leaders</h2><ul class="people">${ACTIVITY.map(person(r)).join('')}</ul></section>
${next(L('volunteer'), 'Join the team', 'Want to be on this page?')}` },

{ slug: 'sessions', color: 'yellow', title: 'How Sessions Work | CuriousChemists', desc: 'What happens in a CuriousChemists session: a short science and AI lesson, then hands-on experiments for grades 1⁠–⁠6.',
  h1: 'How sessions work', lede: 'A short lesson, then most of the time goes to the experiment itself.',
  body: (r, L) => `<section class="wrap split">${img(r, 'icecream', 1700, 956, 'Two volunteers presenting a lesson on making ice cream')}
  <div><ol class="steps"><li><h2>First, the ideas</h2><p>We discuss the science and AI concepts behind the day’s activity.</p></li><li><h2>Then, the experiment</h2><p>The majority of the session is hands-on, with students doing the experiment alongside our volunteers.</p></li></ol></div></section>
<section class="wrap"><h2>Good to know</h2><dl class="facts">
  <div><dt>What ages do you work with?</dt><dd>Our experiments are designed for grades 1⁠–⁠6, with safety and engagement at the forefront.</dd></div>
  <div><dt>What does it cost?</dt><dd>Nothing. Every session is free.</dd></div>
  <div><dt>Where do sessions happen?</dt><dd>At your school. We bring the session to you.</dd></div>
  <div><dt>How many experiments are there?</dt><dd>We’ve designed over 30 unique experiments, each with its own slides.</dd></div>
  <div><dt>Why include AI?</dt><dd>Simple AI concepts woven into the experiments help students build digital literacy early.</dd></div></dl></section>
${next(L('experiments'), 'See the experiments', 'Next')}` },

{ slug: 'experiments', color: 'yellow', title: 'Experiments | CuriousChemists', desc: 'Browse hands-on science activities from CuriousChemists, from elephant toothpaste and slime to stomp rockets and strawberry DNA.',
  h1: 'Experiments', lede: `Browse ${TOTAL} activities from our curriculum, starting with four filmed at real sessions.`,
  body: (r, L) => `<nav class="wrap jump" aria-label="Experiment groups"><ul>${MORE.map(g => `<li><a href="#${g.id}">${g.name}</a></li>`).join('')}</ul></nav>
<section class="wrap exps">${EXPERIMENTS.map(e => `<article id="${e.id}"><div class="clip${e.wide ? ' wide' : ''}"><video src="${r}assets/video/${e.id}.mp4" poster="${r}assets/video/${e.id}.webp" preload="none" muted loop playsinline aria-label="${e.name} at a session"></video><button type="button" aria-label="Play ${e.name} video">Play</button></div>
  <div><h2>${e.name}</h2><p class="idea">${e.idea}</p><p>${e.text}</p></div></article>`).join('')}</section>
${MORE.map(g => `<section class="wrap more" id="${g.id}"><h2>${g.name}</h2><ul>${g.items.map(e => `<li id="${e.id}"><div class="shot">${e.photo ? `<img src="${r}assets/experiments/${e.photo}" alt="${e.name}" loading="lazy">` : ''}</div><h3>${e.name}</h3><p class="idea">${e.idea}</p><p>${e.text}</p></li>`).join('')}</ul></section>`).join('\n')}
${next(L('schools'), 'Bring these to your school', 'For teachers and parents')}` },

{ slug: 'impact', color: 'yellow', title: 'Our Impact | CuriousChemists', desc: 'CuriousChemists has run 150+ free science sessions at 9 sites, with 3,000+ student attendances.',
  h1: 'Our impact', lede: 'Every experiment. Every school. Every memory.',
  body: (r, L) => `<section class="wrap">${stats}</section>
<section class="wrap"><h2>Where we’ve been</h2><div class="map">${img(r, 'map', 1600, 882, 'World map with a pin in Southern California and a pin in Central Asia')}<i style="left:15.8%;top:40%"></i><i style="left:63%;top:34.8%"></i></div></section>
<section class="wrap"><h2>From our sessions</h2><div class="shots">${img(r, 'volcano', 1700, 956, 'A class watching a volcanic eruption lesson')}${img(r, 'lavalamp', 1000, 1334, 'A homemade lava lamp in a plastic bottle, green to deep blue')}${img(r, 'icebag', 900, 1200, 'Ice cream being made in a zip-top bag')}${img(r, 'classroom', 1600, 900, 'Students seated around a classroom during a session')}</div></section>
${next(L('volunteer'), 'Help us reach more students', 'Next')}` },

{ slug: 'volunteer', color: 'sky', title: 'Volunteer | CuriousChemists', desc: 'Volunteer with CuriousChemists: teach younger students, design curriculum, create content or help with logistics.',
  h1: 'Volunteer with us', lede: 'You don’t have to be a chemistry expert. There’s more than one way to help.',
  body: (r, L) => `<section class="wrap"><h2>Pick what suits you</h2><dl class="values">
  <div><dt>Teaching</dt><dd>Lead experiments with younger students in the classroom.</dd></div>
  <div><dt>Curriculum design</dt><dd>Create the slides and procedures for new experiments.</dd></div>
  <div><dt>Content creation</dt><dd>Work on social media, web design and more.</dd></div>
  <div><dt>Logistics</dt><dd>Keep our numbers, attendance data and records in order.</dd></div></dl></section>
<section class="wrap split">${img(r, 'lavalamp', 1000, 1334, 'A homemade lava lamp in a plastic bottle, green to deep blue')}
  <div><h2>How to join</h2><p>Fill out our volunteer interest form. It asks for your contact details, school and grade, which areas interest you, the STEM subjects you’re comfortable with, and when you’re free Monday to Friday.</p><p>We’ll reach out within a few days of receiving it.</p><p class="btns"><a class="btn" href="${FORM}" target="_blank" rel="noopener">Open the volunteer form</a></p></div></section>` },

{ slug: 'schools', color: 'sky', title: 'For Schools | CuriousChemists', desc: 'Bring free, hands-on science sessions for grades 1⁠–⁠6 to your school. Request a visit from CuriousChemists.',
  h1: 'Bring us to your school', lede: 'Free, hands-on science sessions for grades 1⁠–⁠6, run by high school volunteers.',
  body: (r, L) => `<section class="wrap split top-align"><div><h2>What you get</h2><ul class="ticks"><li>A session at your school, at no cost</li><li>An introduction to the science and AI ideas behind the activity</li><li>A hands-on experiment for every student, designed with safety in mind</li><li>A curriculum of over 30 experiments to draw from</li></ul><p>Not sure which to choose? <a href="${L('experiments')}">Watch a few experiments</a> or read <a href="${L('sessions')}">how sessions work</a>.</p></div>
  <form class="card" data-mail="${EMAIL}" data-subject="School visit request"><h2>Request a visit</h2>
  <label>Your name<input name="Name" autocomplete="name" required></label><label>School or organization<input name="School" autocomplete="organization" required></label><label>Grade levels and class size<input name="Grades and class size"></label><label>Dates that could work<input name="Possible dates"></label><label>Anything else?<textarea name="Notes" rows="3"></textarea></label>
  <button class="btn">Write the email</button><p class="note" role="status">This opens a ready-to-send draft in your email app. You can also write to <a href="mailto:${EMAIL}">${EMAIL}</a>.</p></form></section>` },

{ slug: 'contact', color: 'sky', title: 'Contact | CuriousChemists', desc: 'Contact CuriousChemists in Irvine, California by email or phone.',
  h1: 'Contact us', lede: 'Whether you’re a school, parent or volunteer, we’d love to hear from you.',
  body: (r, L) => `<section class="wrap split top-align"><dl class="reach"><div><dt>Email</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a> <button type="button" class="copy" data-copy="${EMAIL}">Copy</button></dd></div><div><dt>Phone</dt><dd><a href="tel:+19498806898">${PHONE}</a></dd></div><div><dt>Location</dt><dd>Irvine, California</dd></div></dl>
  <form class="card" data-mail="${EMAIL}" data-subject="Message from the website"><h2>Send a message</h2><label>Your name<input name="Name" autocomplete="name" required></label><label>Message<textarea name="Message" rows="5" required></textarea></label><button class="btn">Write the email</button><p class="note" role="status">This opens a ready-to-send draft in your email app.</p></form></section>` },

{ slug: '404', is404: true, color: 'sky', title: 'Page not found | CuriousChemists', desc: 'This page could not be found.', h1: 'That page fizzled out', lede: 'We couldn’t find what you were looking for.',
  body: r => `<section class="wrap"><p class="btns"><a class="btn" href="${r}">Go to the home page</a></p></section>` },
];

const out = 'docs';
fs.mkdirSync(out, { recursive: true });
fs.cpSync('src/assets', path.join(out, 'assets'), { recursive: true });
for (const p of PAGES) {
  const f = p.is404 ? '404.html' : path.join(p.slug, 'index.html');
  fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true });
  fs.writeFileSync(path.join(out, f), layout(p));
}
const real = PAGES.filter(p => !p.is404);
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${real.map(p => `<url><loc>${SITE_URL}/${p.slug ? p.slug + '/' : ''}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log(`Built ${real.length} pages for ${SITE_URL}`);
