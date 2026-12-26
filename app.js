(function () {
'use strict';
var VER = '1.8.0'; var BARKG = 8, BARFROM = Date.parse('2025-12-01T00:00:00Z'), KEY = 'setje.v1';
var MUS = { ch: 'Borst', ba: 'Rug', sh: 'Schouders', bi: 'Biceps', tr: 'Triceps', qu: 'Quadriceps', ha: 'Hamstrings', gl: 'Billen', ca: 'Kuiten', ab: 'Buik', lb: 'Onderrug' };
var MORD = ['ch', 'ba', 'sh', 'bi', 'tr', 'ab', 'lb', 'qu', 'ha', 'gl', 'ca'];
var EQ = { lg: 'Lichaamsgewicht', db: 'Dumbbells', bb: 'Barbell', bk: 'Bank (verstelbaar)', kb: 'Kettlebell', bd: 'Weerstandsbanden', pu: 'Optrekstang', ca: 'Pulleys en lat pulldown', sm: 'Smith machine', ri: 'Turnringen', lm: 'Beenextension en liggende beencurl', ma: 'Andere machines (sportschool)' };
var EQALL = ['lg', 'db', 'bb', 'bk', 'kb', 'bd', 'pu', 'ca', 'sm', 'ri', 'lm', 'ma'];
var EQHOME = ['lg', 'db', 'bk', 'bd', 'pu', 'ca', 'sm', 'ri', 'lm'];
var PRESETS = [['Thuisgym (schuur)', EQHOME], ['Sportschool', EQALL], ['Thuis: dumbbells + bank', ['lg', 'db', 'bk']], ['Thuis: alleen lichaamsgewicht', ['lg']]];
var GOALS = { af: ['Afvallen, spieren behouden', 'Gemiddeld zware sets, korte rust'], sp: ['Spieropbouw', 'Wat meer gewicht, iets langere rust'], kr: ['Kracht', 'Zware sets, lange rust'] };
var FOCUS = [['pat', 'Mijn schema (bewegingspatronen)', null], ['auto', 'Automatisch (aanbevolen)', null], ['upper', 'Bovenlichaam', ['ch', 'ba', 'sh', 'bi', 'tr']], ['lower', 'Onderlichaam', ['qu', 'ha', 'gl', 'ca', 'lb']], ['push', 'Duwen (borst, schouders, triceps)', ['ch', 'sh', 'tr']], ['pull', 'Trekken (rug, biceps)', ['ba', 'bi', 'sh']], ['legs', 'Benen en billen', ['qu', 'ha', 'gl', 'ca']], ['core', 'Core', ['ab', 'lb']]];
/* en|nl|hoofdspieren|hulpspieren|materiaal|c=samengesteld i=isolatie|w=gewicht b=lichaamsgewicht s=seconden a=geassisteerd */
var LIB = [
'Push Up|Opdrukken|ch|tr,sh,ab|lg|c|b', 'Incline Push Up|Opdrukken, handen verhoogd|ch|tr,sh|lg,bk|c|b', 'Dumbbell Bench Press|Dumbbell bankdrukken|ch|tr,sh|db,bk|c|w', 'Dumbbell Incline Bench Press/Incline Dumbbell Press|Dumbbell schuin bankdrukken|ch|sh,tr|db,bk|c|w',
'Dumbbell Floor Press|Dumbbell vloerpers|ch|tr|db|c|w', 'Barbell Bench Press|Bankdrukken (barbell)|ch|tr,sh|bb,bk|c|w', 'Barbell Incline Bench Press|Schuin bankdrukken (barbell)|ch|sh,tr|bb,bk|c|w', 'Close-Grip Bench Press|Bankdrukken, smalle greep|tr|ch,sh|bb,bk|c|w',
'Dumbbell Fly|Dumbbell flyes|ch|sh|db,bk|i|w', 'Cable Crossover/Cable Fly/Low Cable Chest Fly|Kabel crossover|ch||ca|i|w', 'Chest Press Machine/Machine Chest Press/Machine Bench Press|Borstpers machine|ch|tr,sh|ma|c|w', 'Pec Deck|Pec deck|ch||ma|i|w', 'Smith Machine Bench Press|Bankdrukken Smith machine|ch|tr,sh|sm|c|w',
'Pull Up|Optrekken|ba|bi|pu|c|b', 'Chin Up|Chin-ups|ba|bi|pu|c|b', 'Assisted Pull Up|Geassisteerd optrekken|ba|bi|ma|c|a', 'Loop Band Pull Up|Optrekken met band|ba|bi|pu,bd|c|b', 'Loop Band Chin Up|Chin-up met band|ba|bi|pu,bd|c|b',
'Lat Pulldown/Wide Grip Lat Pulldown/V-Bar Pulldown|Lat pulldown|ba|bi|ca|c|w', 'Cable Row|Kabelroeien zittend|ba|bi,sh|ca|c|w', 'Dumbbell Row|Dumbbell roeien|ba|bi|db|c|w', 'Shotgun Row|Shotgun row|ba|bi|ca|c|w', 'Bent Over Barbell Row|Barbell roeien voorovergebogen|ba|bi,lb|bb|c|w',
'Reverse Grip Barbell Bent Over Row|Barbell roeien, onderhandse greep|ba|bi,lb|bb|c|w', 'Smith Machine Bent Over Row|Roeien Smith machine|ba|bi|sm|c|w', 'Machine Row/Seated Machine Row|Roeimachine|ba|bi|ma|c|w', 'Cable Face Pull|Face pull|sh|ba|ca|i|w',
'Dumbbell Rear Delt Raise|Achterste schouder raise (dumbbell)|sh|ba|db|i|w', 'Dumbbell Shrug|Shrugs (dumbbell)|ba|sh|db|i|w', 'Straight Arm Pulldown|Straight-arm pulldown|ba||ca|i|w',
'Dumbbell Shoulder Press/Seated Dumbbell Shoulder Press/Standing Dumbbell Shoulder Press/Seated Dumbbell Front Press/Dumbbell Standing Front Press|Dumbbell schouderpers|sh|tr|db|c|w', 'Barbell Shoulder Press/Barbell Overhead Press|Schouderpers (barbell)|sh|tr|bb|c|w', 'Machine Shoulder Press|Schouderpers machine|sh|tr|ma|c|w', 'Dumbbell Lateral Raise|Zijwaartse raise (dumbbell)|sh||db|i|w',
'Cable Lateral Raise|Zijwaartse raise (kabel)|sh||ca|i|w', 'Dumbbell Front Raise|Front raise (dumbbell)|sh||db|i|w', 'Pike Push Up|Pike push-up|sh|tr,ch|lg|c|b', 'Arnold Press/Arnold Dumbbell Press|Arnold press|sh|tr|db|c|w', 'Loop Band Lateral Raise|Zijwaartse raise met band|sh||bd|i|b',
'Dumbbell Bicep Curl|Dumbbell curl|bi||db|i|w', 'Hammer Curls|Hamercurl|bi||db|i|w', 'Cross Body Hammer Curls|Cross-body hamercurl|bi||db|i|w', 'EZ-Bar Curl|Curl met EZ-stang|bi||bb|i|w', 'Barbell Curl|Barbell curl|bi||bb|i|w',
'Cable Bicep Curl|Kabel curl|bi||ca|i|w', 'Single Arm Preacher Curl|Preacher curl, een arm|bi||db,bk|i|w', 'Incline Dumbbell Curl|Schuine dumbbell curl|bi||db,bk|i|w',
'Cable Tricep Pushdown|Triceps pushdown|tr||ca|i|w', 'Cable Rope Overhead Triceps Extension|Triceps extension boven hoofd (kabel)|tr||ca|i|w', 'Cable Rope Tricep Extension|Triceps extension met touw|tr||ca|i|w', 'Dumbbell Skullcrusher|Skullcrusher (dumbbell)|tr||db,bk|i|w',
'Skullcrusher|Skullcrusher (barbell)|tr||bb,bk|i|w', 'Dumbbell Overhead Triceps Extension|Triceps extension boven hoofd (dumbbell)|tr||db|i|w', 'Bench Dip|Dips op bank|tr|ch,sh|bk|c|b', 'Diamond Push Up|Diamant-opdrukken|tr|ch|lg|c|b',
'Front Squat|Front squat|qu|gl|bb|c|w', 'Bodyweight Squat/Air Squats|Squat (lichaamsgewicht)|qu|gl,ha|lg|c|b', 'Dumbbell Goblet Squat|Goblet squat (dumbbell)|qu|gl|db|c|w', 'Kettlebell Goblet Squat|Goblet squat (kettlebell)|qu|gl|kb|c|w',
'Dumbbell Bulgarian Split Squat|Bulgaarse split squat|qu|gl,ha|db,bk|c|w', 'Dumbbell Sumo Squat|Sumo squat (dumbbell)|qu|gl,ha|db|c|w', 'Dumbbell Lunge|Lunges (dumbbell)|qu|gl,ha|db|c|w', 'Dumbbell Deficit Reverse Lunge|Reverse lunge (dumbbell)|qu|gl,ha|db|c|w',
'Dumbbell Curtsy Lunge|Curtsy lunge (dumbbell)|gl|qu|db|c|w', 'Lunge|Lunges (lichaamsgewicht)|qu|gl,ha|lg|c|b', 'Dumbbell Step Up|Step-ups (dumbbell)|qu|gl|db,bk|c|w', 'Leg Press|Beenpers|qu|gl,ha|ma|c|w', 'Leg Extension|Beenextensie|qu||ma|i|w', 'Smith Machine Squat/Back Squat/Smith Squat/Smith Machine Back Squat|Squat Smith machine|qu|gl,ha|sm|c|w',
'Romanian Deadlift|Romanian deadlift (barbell)|ha|gl,lb|bb|c|w', 'Dumbbell Romanian Deadlift|Romanian deadlift (dumbbell)|ha|gl,lb|db|c|w', 'Sumo Deadlift|Sumo deadlift|gl|ha,qu,lb|bb|c|w',
'Lying Hamstrings Curl|Liggende beencurl|ha||ma|i|w', 'Seated Leg Curl|Zittende beencurl|ha||ma|i|w', 'Good Morning/Stiff-Legged Barbell Good Morning|Good morning|ha|gl,lb|bb|c|w', 'Dumbbell Single Leg Romanian Deadlift|Romanian deadlift op een been|ha|gl|db|c|w', 'Kettlebell Swing|Kettlebell swing|gl|ha,lb|kb|c|w',
'Smith Machine Glute Bridge|Glute bridge Smith machine|gl|ha|sm|c|w', 'Barbell Hip Thrust|Hip thrust (barbell)|gl|ha|bb,bk|c|w', 'Dumbbell Hip Thrust|Hip thrust (dumbbell)|gl|ha|db,bk|c|w', 'Glute Bridge|Glute bridge|gl|ha|lg|c|b',
'Cable Hip Extension|Kabel heupextensie|gl||ca|i|w', 'Cable Hip Abduction|Kabel heupabductie|gl||ca|i|w', 'Hip Abduction Machine|Abductormachine|gl||ma|i|w',
'Standing Dumbbell Calf Raise|Kuitheffen (dumbbell)|ca||db|i|w', 'Calf Raise|Kuitheffen|ca||lg|i|b', 'Seated Calf Raise|Zittend kuitheffen|ca||ma|i|w',
'Plank|Plank|ab|lb|lg|i|s', 'Crunch/Crunches/Decline Crunch/Bicycle Crunch/Reverse Crunch/Tuck Crunch|Crunch|ab||lg|i|b', 'Cable Crunch|Kabel crunch|ab||ca|i|w', 'Hanging Knee Raise|Hangend knieheffen|ab||pu|i|b', 'Hanging Leg Raise|Hangend beenheffen|ab||pu|i|b', 'Leg Raise|Beenheffen liggend|ab||lg|i|b',
'Dead Bug|Dead bug|ab||lg|i|b', 'Smith Machine Deadlift/Deadlift|Smith deadlift|ha|gl,lb,ba|sm|c|w', 'Ring Push Up/Ring Push-Up|Ring push-ups|ch|tr,sh,ab|ri|c|b', "Farmer's March|Farmer's march|ab|ba,sh,gl|db|c|w", 'Suitcase March|Suitcase march|ab|gl|db|c|w',
'Lateral Lunge|Laterale lunge|qu|gl|db|c|w', 'Half Kneeling Cable Lift|Half-kneeling cable lift|ab|sh|ca|i|w', 'Single Leg Calf Raise|Kuitheffen op een been|ca||lg|i|b', 'Banded Kickbacks|Kickbacks met band|gl||bd|i|b', 'Loop Band Bent Over Row|Roeien met band|ba|bi,lb|bd|c|b', 'Single Leg Romanian Deadlift|Romanian deadlift op een been|ha|gl,lb|db|c|w', 'Dumbbell Back Fly/Dumbbell Bent Over Reverse Fly|Achterste schouder fly (dumbbell)|sh|ba|db|i|w',
'Cable Hip Adduction|Kabel heupadductie|gl||ca|i|w', 'Dumbbell Incline Fly|Schuine flyes (dumbbell)|ch|sh|db,bk|i|w', 'Plank Shoulder Taps|Plank shoulder taps|ab|sh|lg|i|b', 'Frog Pump|Frog pump|gl||lg|i|b', 'Dumbbell Wide Curls|Brede curl (dumbbell)|bi||db|i|w',
'Plank With Dumbbell Pull Through|Plank pull-through (dumbbell)|ab|ba|db|i|b', 'Bulgarian Split Squat|Bulgaarse split squat (lichaamsgewicht)|qu|gl,ha|lg,bk|c|b', 'Kettlebell Sumo Squat|Sumo squat (kettlebell)|qu|gl|kb|c|w', 'Dumbbell No Money Curls|No-money curls|bi|sh|db|i|w',
'Dumbbell Stiff Legged Deadlift|Stijfbenige deadlift (dumbbell)|ha|gl,lb|db|c|w', 'Dumbbell Tricep Extension/Single Arm Dumbbell Tricep Extension|Triceps extension (dumbbell)|tr||db|i|w', 'Machine Hip Abductor|Abductormachine|gl||ma|i|w', 'Machine Hip Adductor|Adductormachine|gl||ma|i|w',
'Single Leg Hip Thrust|Hip thrust op een been|gl|ha|lg,bk|c|b', 'Barbell Step Up|Step-ups (barbell)|qu|gl|bb,bk|c|w', 'Dumbbell Bent Over Row|Roeien voorovergebogen (dumbbell)|ba|bi,lb|db|c|w', 'Barbell Lunge|Lunges (barbell)|qu|gl,ha|bb|c|w',
'Negative Pull Up|Negatieve pull-up|ba|bi|pu|c|b', 'Concentration Curl|Concentratiecurl|bi||db|i|w', 'Sumo Squat|Sumo squat|qu|gl|lg|c|b', 'Dumbbell Hanging Lateral Raise|Zijwaartse raise hangend (dumbbell)|sh||db|i|w', 'Inverted Row|Inverted row|ba|bi|bb|c|b',
'Deficit Reverse Lunge|Deficit reverse lunge|qu|gl|lg,bk|c|b', 'Dumbbell Squat|Squat (dumbbell)|qu|gl|db|c|w', 'Incline Dumbbell Row|Schuin roeien (dumbbell)|ba|bi|db,bk|c|w', 'Dumbbell Lateral Raise To Front Raise|Zij- en front raise (dumbbell)|sh||db|i|w',
'Handle Band Bicep Curl|Curl met band|bi||bd|i|b', 'Handle Band Rear Deltoid Fly|Achterste schouder fly met band|sh|ba|bd|i|b', 'Side Plank Lift|Side plank lift|ab||lg|i|b', 'Dumbbell Preacher Curls|Preacher curl (dumbbell)|bi||db,bk|i|w',
'Upright Row|Upright row (barbell)|sh|ba|bb|i|w', 'Dumbbell Upright Row|Upright row (dumbbell)|sh|ba|db|i|w', 'Standing Barbell Calf Raise|Kuitheffen staand (barbell)|ca||bb|i|w', 'Standing Kettlebell Calf Raise|Kuitheffen staand (kettlebell)|ca||kb|i|w',
'Decline Sit Up/Sit Up|Sit-up|ab||bk|i|b', 'Single Arm Cable Row/Single Arm Cable Row Split Stance|Kabelroeien een arm|ba|bi|ca|c|w', 'Single Arm Lat Pulldown/Half Kneeling Single Arm Lat Pulldown|Lat pulldown een arm|ba|bi|ca|c|w', 'Kettlebell Suitcase Deadlift|Suitcase deadlift (kettlebell)|ha|gl,lb,ab|kb|c|w',
'Smith Machine Calf Raise|Kuitheffen Smith machine|ca||sm|i|w', 'Loop Band Seated Shoulder Press|Schouderpers met band|sh|tr|bd|c|b', 'Side Plank Clam Lifts|Clam lifts|gl||lg|i|b', 'Reverse Barbell Curl/EZ-Bar Reverse Grip Curl|Reverse curl|bi||bb|i|w',
'EZ-Bar Overhead Tricep Extension|Triceps extension boven hoofd (EZ-stang)|tr||bb|i|w', 'Dumbbell Kickbacks|Triceps kickback (dumbbell)|tr||db|i|w', 'Ring Hamstring Curl|Hamstring curl met ringen|ha|gl|lg|i|b', 'Tibialis Raise|Tibialis raise|ca||lg|i|b',
'Dumbbell Push Press|Push press (dumbbell)|sh|tr|db|c|w', 'Cable Rdl|Kabel RDL|ha|gl|ca|c|w', 'Smith Machine Incline Bench Press|Schuin bankdrukken Smith machine|ch|sh,tr|sm|c|w', 'Renegade Row|Renegade row|ba|ab,bi|db|c|w', 'Ring Row|Roeien met ringen|ba|bi|lg|c|b',
'TRX Bodysaw|Bodysaw|ab||lg|i|b', 'Leg Pull-In|Leg pull-in|ab||lg|i|b', 'Gorilla Rows|Gorilla rows|ba|bi|kb|c|w', 'Front Plate Raise|Front raise (schijf)|sh||bb|i|w', 'Single Leg Leg Extension|Beenextensie een been|qu||ma|i|w',
 'Cable Wood Chop/Kneeling Cable Wood Chop/Standing Wood choppers|Kabel wood chop|ab|ba,sh|ca|i|w', 'Pallof Press/Half Kneeling Pallof Press|Pallof press|ab|sh|ca|i|w', 'Reverse Lunge|Reverse lunge|qu|gl,ha|lg|c|b', 'Side Lunge|Zijwaartse lunge|qu|gl|lg|c|b', 'Hip Thrust|Hip thrust|gl|ha|bb,bk|c|w', 'Back Extensions|Rugextensie (meerdere)|lb|gl,ha|lg|i|b', 'Dumbbell Side Bend|Zijwaartse buiging (dumbbell)|ab||db|i|w', 'Russian Twist|Russian twist|ab||lg|i|b',
'Incline Back Extension|Rugextensie (schuin bankje)|lb|gl,ha|ma|i|w', 'Back Extension Glute bias|Rugextensie, billen-focus|gl|lb,ha|ma|i|w', 'Back Extension|Rugextensie|lb|gl,ha|lg|i|b', 'Superman|Superman|lb|gl|lg|i|b'
];
var EX = {}, ALIAS = {};
function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
LIB.forEach(function (l) {
  var p = l.split('|'), names = p[0].split('/'), id = slug(names[0]);
  EX[id] = { id: id, en: names[0], nl: p[1], p: p[2].split(',').filter(Boolean), s: p[3].split(',').filter(Boolean), eq: p[4].split(','), t: p[5], k: p[6] };
  names.forEach(function (n) { ALIAS[n.toLowerCase().trim()] = id; });
});
Object.keys(EX).forEach(function (k) {
  var e = EX[k];
  if (/smith/i.test(e.en)) e.eq = ['sm'];
  else if (['Leg Extension', 'Single Leg Leg Extension', 'Lying Hamstrings Curl'].indexOf(e.en) > -1) e.eq = ['lm'];
  else if (/^ring /i.test(e.en)) e.eq = ['ri'];
});
function getEx(id) { return EX[id] || { id: id, en: id, nl: id, p: [], s: [], eq: ['lg'], t: 'i', k: 'w' }; }

/* ---------- opslag ---------- */
var S;
function blank() { return { v: 1, profile: { kg: 0, goal: 'af', exp: 'mid', equip: EQHOME.slice(), min: 45, week: 3 }, wk: [], active: null, fav: {}, hide: {}, custom: [], body: [], setup: false, routines: [], ov: {} }; }
function load() {
  try { S = JSON.parse(localStorage.getItem(KEY)) || blank(); } catch (e) { S = blank(); }
  var b = blank(); Object.keys(b).forEach(function (k) { if (S[k] === undefined) S[k] = b[k]; });
  S.ov = S.ov || {}; S.pin = S.pin || {}; S.waist = S.waist || {};
  if (S.profile.bar == null) S.profile.bar = true;
  if (!S.barfix) { S.barfix = 1; S.wk.forEach(function (w) { if (!w.imp || w.t0 < BARFROM) return; (w.items || []).forEach(function (it) { if (/^smith-machine-/.test(it.x) && it.x !== 'smith-machine-deadlift') (it.sets || []).forEach(function (st) { if (st.w > 0) st.w += BARKG; }); }); }); }
  if (!S.profile.eqv2) { S.profile.equip = EQHOME.slice(); S.profile.eqv2 = 1; }
  var keep = [], mapTo = { 'back-squat': 'smith-machine-squat', 'deadlift': 'smith-machine-deadlift' }, chg = false;
  S.custom.forEach(function (c) {
    var al = c.guess ? (ALIAS[String(c.en).toLowerCase().trim()] || ALIAS[cleanName(String(c.en)).toLowerCase()]) : null;
    if (al) { mapTo[c.id] = al; return; }
    if (c.guess && !S.ov[c.id]) { var g = guessEx(c.en); c.p = g.p; c.s = g.s; c.eq = g.eq; c.t = g.t; c.k = g.k; c.nl = g.nl; }
    if (EX[c.id] && !c.guess) c.id = c.id; keep.push(c);
  });
  S.custom = keep;
  S.wk.forEach(function (w) { (w.items || []).forEach(function (it) { if (mapTo[it.x]) { it.x = mapTo[it.x]; chg = true; } }); });
  if (Object.keys(mapTo).length) {
    [S.fav, S.hide].forEach(function (o) { Object.keys(mapTo).forEach(function (k) { if (o[k]) { o[mapTo[k]] = 1; delete o[k]; } }); });
    (S.routines || []).forEach(function (r) { r.items = r.items.map(function (x) { return mapTo[x] || x; }); });
    Object.keys(mapTo).forEach(function (k) { if (S.pin[k]) { S.pin[mapTo[k]] = S.pin[k]; delete S.pin[k]; } });
    if (chg) try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }
  S.custom.forEach(function (c) { if (!EX[c.id] || c.custom) EX[c.id] = c; });
  Object.keys(S.ov).forEach(function (id) { if (EX[id]) { EX[id].p = S.ov[id].p; EX[id].s = S.ov[id].s; } });
}
var saveT;
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Opslaan lukt niet (opslag vol?)'); } }
function saveSoon() { clearTimeout(saveT); saveT = setTimeout(save, 400); }

/* ---------- hulpjes ---------- */
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function num(v) { var n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : 0; }
function fmt(n, d) { return (Math.round(n * Math.pow(10, d || 0)) / Math.pow(10, d || 0)).toLocaleString('nl-NL', { maximumFractionDigits: d || 0 }); }
function fmtW(w) { return fmt(w, 2); }
function fmtDate(t, long) { return new Date(t).toLocaleDateString('nl-NL', long ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' } : { weekday: 'short', day: 'numeric', month: 'short' }); }
function fmtDur(sec) { sec = Math.max(0, Math.round(sec)); var m = Math.floor(sec / 60), s = sec % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
function weekStart(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); }
var H = 3600000, DAY = 86400000;
function e1rm(w, r) { if (!(r > 0)) return 0; return w * (1 + Math.min(r, 12) / 30); }
function workSets(item) { return (item.sets || []).filter(function (s) { return !s.u && (s.r > 0); }); }
function bodyKg() { var b = S.body.length ? S.body[S.body.length - 1].kg : 0; return b || S.profile.kg || 0; }
function nowSorted() { return S.wk.slice().sort(function (a, b) { return b.t0 - a.t0; }); }
function toast(m) { var t = $('toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 2600); }

/* ---------- geschiedenis per oefening ---------- */
var HX = null;
function buildHX() {
  HX = {}; nowSorted().forEach(function (w) { (w.items || []).forEach(function (it) { (HX[it.x] = HX[it.x] || []).push({ t: w.t0, sets: it.sets }); }); });
}
function hist(x) { if (!HX) buildHX(); return HX[x] || []; }
function invalidate() { HX = null; }

/* ---------- hersteltijd ---------- */
function recovery(now) {
  now = now || Date.now(); var out = {}, W = nowSorted();
  MORD.forEach(function (m) {
    var found = null;
    for (var i = 0; i < W.length && !found; i++) {
      var eff = 0;
      (W[i].items || []).forEach(function (it) {
        var n = workSets(it).length, e = getEx(it.x);
        if (e.p.indexOf(m) > -1) eff += n; else if (e.s.indexOf(m) > -1) eff += n * 0.5;
      });
      if (eff >= 1) found = { t: W[i].t1 || W[i].t0, eff: eff };
    }
    if (!found) { out[m] = { ready: 1, days: 30, hrsLeft: 0 }; return; }
    var need = Math.min(96, Math.max(48, 36 + 8 * found.eff)), hrs = (now - found.t) / H;
    out[m] = { ready: Math.min(1, hrs / need), days: hrs / 24, hrsLeft: Math.max(0, need - hrs), eff: found.eff };
  });
  return out;
}

/* ---------- doelen: sets, herhalingen, rust ---------- */
function plan(e, ov) {
  var g = S.profile.goal, c = e.t === 'c', lo, hi, sets, rest;
  if (g === 'kr') { lo = c ? 4 : 8; hi = c ? 6 : 10; sets = c ? 4 : 3; rest = c ? 150 : 90; }
  else if (g === 'sp') { lo = c ? 6 : 10; hi = c ? 10 : 15; sets = 3; rest = c ? 105 : 75; }
  else { lo = c ? 8 : 10; hi = c ? 12 : 15; sets = 3; rest = c ? 90 : 60; }
  if (e.k === 'b') { lo = Math.max(lo, 8); hi = Math.max(hi, 15); }
  if (e.k === 's') { lo = 30; hi = 60; rest = 45; }
  if (S.profile.exp === 'nw') sets = Math.max(2, sets - 1);
  if (ov) { sets = ov[0]; lo = ov[1]; hi = ov[2]; }
  return { lo: lo, hi: hi, sets: sets, rest: rest, side: ov && ov[3] ? ov[3] : '' };
}
function step(e, w) { if (e.eq.indexOf('db') > -1 || e.eq.indexOf('kb') > -1) return w < 12 ? 1 : 2; return 2.5; }
function r05(w) { return Math.round(w * 2) / 2; }

/* ---------- progressie: wat stel ik voor? ---------- */
function workOnly(sets, e) {
  var ls = sets.filter(function (s) { return !s.u && s.r > 0; });
  if (e.k !== 'w' || ls.length < 3) return ls;
  var top = Math.max.apply(null, ls.map(function (s) { return s.w; })), f = ls.filter(function (s) { return s.w >= top * 0.9; });
  return f.length ? f : ls;
}
function suggest(x, n, ov) {
  var e = getEx(x), P = plan(e, ov), H1 = hist(x).filter(function (h) { return h.sets.some(function (s) { return !s.u && s.r > 0; }); }), out = [], i;
  if (S.pin && S.pin[x]) { for (i = 0; i < n; i++) out.push({ w: S.pin[x].w, r: S.pin[x].r, done: false }); return out; }
  var last = H1[0], dl = deloadOn();
  if (!last) { for (i = 0; i < n; i++) out.push({ w: e.k === 'b' || e.k === 's' ? 0 : '', r: e.k === 's' ? 30 : Math.round((P.lo + P.hi) / 2), done: false }); return out; }
  var ls = workOnly(last.sets, e);
  var minR = Math.min.apply(null, ls.map(function (s) { return s.r; })), topW = Math.max.apply(null, ls.map(function (s) { return s.w; }));
  var allHi = ls.length >= Math.min(n, 2) && minR >= P.hi && e.k !== 's';
  var avg = ls.reduce(function (a, s) { return a + s.r; }, 0) / ls.length;
  var prev = H1[1], deload = false;
  if (prev && e.k === 'w' && avg < P.lo) {
    var ps = prev.sets.filter(function (s) { return !s.u && s.r > 0; });
    if (ps.length && ps.reduce(function (a, s) { return a + s.r; }, 0) / ps.length < P.lo && Math.max.apply(null, ps.map(function (s) { return s.w; })) >= topW) deload = true;
  }
  for (i = 0; i < n; i++) {
    var ref = ls[Math.min(i, ls.length - 1)], w = ref.w, r = ref.r;
    if (e.k === 's') r = Math.min(120, r + 5);
    else if (e.k === 'b') { r = Math.min(30, (allHi || r >= P.hi ? r : r + 1)); }
    else if (e.k === 'a') { if (allHi) { w = Math.max(0, r05(w - step(e, w))); r = P.lo; } else r = Math.min(P.hi, r + 1); }
    else if (deload) { w = r05(w * 0.9); r = P.lo + 1; }
    else if (allHi) { w = r05(w + step(e, w)); r = P.lo; }
    else r = Math.min(P.hi, Math.max(P.lo, r + 1));
    if (dl && e.k === 'w' && w > 0) { w = r05(w * 0.9); r = Math.max(P.lo, Math.min(r, P.hi)); }
    out.push({ w: w, r: r, done: false });
  }
  return out;
}
function barOff(x) { return S.profile.bar && getEx(x).eq.indexOf('sm') > -1 ? BARKG : 0; }
function shW(x, w) { return w === '' || w == null ? w : Math.max(0, w - barOff(x)); }
function suggestNote(x) {
  var h = hist(x)[0]; if (!h) return 'Eerste keer: kies een gewicht waarbij je 2 herhalingen over hebt.';
  var ws = h.sets.filter(function (s) { return !s.u && s.r > 0; }); if (!ws.length) return '';
  var b = ws.reduce(function (a, s) { return e1rm(s.w, s.r) > e1rm(a.w, a.r) ? s : a; }, ws[0]);
  return 'Vorige keer ' + fmtDate(h.t) + ': ' + (b.w ? fmtW(shW(x, b.w)) + ' kg × ' : '') + b.r;
}

/* ---------- training voorstellen ---------- */
function available(e, eqSet, rec, thr, focus, ignoreHide) {
  if (!ignoreHide && S.hide[e.id]) return false;
  if (!e.p.length) return false;
  if (!e.eq.every(function (q) { return eqSet.indexOf(q) > -1; })) return false;
  if (focus && !e.p.some(function (m) { return focus.indexOf(m) > -1; })) return false;
  if (!e.p.every(function (m) { return rec[m].ready >= thr; })) return false;
  if (!e.s.every(function (m) { return rec[m].ready >= thr * 0.55; })) return false;
  return true;
}
function usage(x, days) { var lim = Date.now() - days * DAY; return hist(x).filter(function (h) { return h.t > lim; }).length; }
function generate(minutes, focusKey, seed) {
  var P = S.profile, eqSet = P.equip.slice(); if (eqSet.indexOf('lg') < 0) eqSet.push('lg');
  var focus = null; FOCUS.forEach(function (f) { if (f[0] === focusKey) focus = f[2]; });
  var rec = recovery(), thrs = focusKey === 'auto' ? [0.85, 0.7, 0.5, 0.3] : [0.7, 0.5, 0.3, 0], all = Object.keys(EX).map(function (k) { return EX[k]; }), note = '', cand = [], thr, ti;
  var perEx = 3 * (45 + 80), n = Math.max(3, Math.min(9, Math.floor((minutes - 5) * 60 / perEx + 0.5)));
  for (ti = 0; ti < thrs.length; ti++) {
    thr = thrs[ti]; cand = all.filter(function (e) { return available(e, eqSet, rec, thr, focus); });
    if (cand.length >= 4) break;
  }
  if (thr < 0.85 && focusKey === 'auto') note = 'Je spieren zijn nog niet allemaal uitgerust. Dit is een lichtere keuze.';
  if (!cand.length) return null;
  var big = { qu: 1.15, ha: 1.15, gl: 1.15, ba: 1.15, ch: 1.15, sh: 1, bi: 0.85, tr: 0.85, ca: 0.7, ab: 0.85, lb: 0.8 };
  var need = {}; MORD.forEach(function (m) { need[m] = rec[m].ready >= thr ? (1 + Math.min(rec[m].days, 10) / 10) * big[m] : 0; });
  var ranked = MORD.filter(function (m) { return need[m] > 0 && (!focus || focus.indexOf(m) > -1); }).sort(function (a, b) { return need[b] - need[a] + (rnd(seed, a) - rnd(seed, b)) * 0.5; });
  var K = Math.max(3, Math.min(6, Math.round(n / 2) + 1)), T = ranked.slice(0, K), cap = {}; T.forEach(function (m) { cap[m] = 2; });
  var lastDone = {}; nowSorted().slice(0, 3).forEach(function (w) { (w.items || []).forEach(function (it) { lastDone[it.x] = 1; }); });
  var picked = [];
  while (picked.length < n) {
    var best = null, bs = -1;
    cand.forEach(function (e) {
      if (picked.indexOf(e) > -1) return;
      if (!e.p.every(function (m) { return cap[m] > 0; })) return;
      var sc = 0; e.p.forEach(function (m) { sc += need[m]; }); e.s.forEach(function (m) { sc += 0.25 * (need[m] || 0); });
      sc /= e.p.length; if (e.t === 'c') sc += 0.8 * (picked.length < 3 ? 1 : 0.4);
      sc += (S.fav[e.id] ? 0.7 : 0) + Math.min(0.5, usage(e.id, 180) / 30) - (lastDone[e.id] ? 0.35 : 0) + rnd(seed, e.id) * 0.45;
      if (e.k === 's') sc -= 0.2;
      if (sc > bs) { bs = sc; best = e; }
    });
    if (!best) break;
    picked.push(best); best.p.forEach(function (m) { cap[m]--; need[m] *= 0.55; }); best.s.forEach(function (m) { if (need[m]) need[m] *= 0.85; });
  }
  if (picked.length < 3) return null;
  picked.sort(function (a, b) { return (b.t === 'c') - (a.t === 'c'); });
  var cnt = {}; picked.forEach(function (e) { e.p.forEach(function (m) { cnt[m] = (cnt[m] || 0) + 1; }); });
  var top = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).slice(0, 3).map(function (m) { return MUS[m]; });
  return { name: top.join(' · '), note: note, items: picked.map(function (e) { var p = plan(e); return { x: e.id, sets: suggest(e.id, p.sets) }; }) };
}

var PATLAB = { squat: 'Squat', hinge: 'Hinge', lunge: 'Lunge', pushh: 'Horizontale push', pushv: 'Verticale push', pullv: 'Verticale pull', pullh: 'Horizontale pull', carry: 'Carry', rot: 'Rotatie', anti: 'Anti-rotatie/core', calf: 'Kuiten' };
function patOf(e) {
  if (e.pat) return e.pat;
  var n = e.en.toLowerCase(), r = '';
  if (/march|farmer|suitcase|carry/.test(n)) r = 'carry';
  else if (/wood chop|cable lift|russian twist/.test(n)) r = 'rot';
  else if (/pallof|dead bug|plank|bodysaw|pull through|pull-in|crunch|sit up|knee raise|leg raise|side bend/.test(n) || e.p[0] === 'ab') r = 'anti';
  else if (/calf|tibialis/.test(n)) r = 'calf';
  else if (/lunge|split squat|step up|curtsy/.test(n)) r = 'lunge';
  else if (e.p[0] === 'qu') r = 'squat';
  else if (e.p[0] === 'ha' || e.p[0] === 'gl' || e.p[0] === 'lb') r = 'hinge';
  else if (e.p[0] === 'ch' || e.p[0] === 'tr') r = 'pushh';
  else if (e.p[0] === 'sh') r = /face pull|rear|reverse fly|back fly/.test(n) ? 'pullh' : 'pushv';
  else if (e.p[0] === 'ba') r = /pull up|chin|pulldown/.test(n) ? 'pullv' : 'pullh';
  else if (e.p[0] === 'bi') r = 'pullh';
  e.pat = r; return r;
}
function patDays(pat) {
  var W = nowSorted(), now = Date.now();
  for (var i = 0; i < W.length; i++) { if ((W[i].items || []).some(function (it) { return patOf(getEx(it.x)) === pat && workSets(it).length; })) return (now - W[i].t0) / DAY; }
  return 30;
}
function patGen(minutes, seed) {
  var P = S.profile, eqSet = P.equip.slice(); if (eqSet.indexOf('lg') < 0) eqSet.push('lg');
  var rec = recovery(), all = Object.keys(EX).map(function (k) { return EX[k]; }), picked = [], lastDone = {};
  nowSorted().slice(0, 3).forEach(function (w) { (w.items || []).forEach(function (it) { lastDone[it.x] = 1; }); });
  function best(pats, needC, thrs) {
    pats = pats.slice().sort(function (a, b) { return patDays(b) + rnd(seed, 'p' + b) * 1.2 - patDays(a) - rnd(seed, 'p' + a) * 1.2; });
    for (var pi = 0; pi < pats.length; pi++) {
      for (var ti = 0; ti < thrs.length; ti++) {
        var flt = function (cc) { return all.filter(function (e) { return patOf(e) === pats[pi] && (!cc || e.t === 'c') && picked.indexOf(e.id) < 0 && available(e, eqSet, rec, thrs[ti], null); }); };
        var c = flt(!!needC); if (!c.length && needC === 'pref') c = flt(false);
        if (!c.length) continue;
        var bs = -9, be = null;
        c.forEach(function (e) {
          var sc = (S.fav[e.id] ? 0.7 : 0) + Math.min(0.5, usage(e.id, 180) / 30) - (lastDone[e.id] ? 0.3 : 0) + (/single|bulgarian|split|one arm|een been|op een been/i.test(e.en + e.nl) ? 0.3 : 0) + rnd(seed, e.id) * 0.5;
          if (S.pin[e.id]) sc += 0.4;
          if (sc > bs) { bs = sc; be = e; }
        });
        picked.push(be.id); return { pat: pats[pi], e: be };
      }
    }
    return null;
  }
  var T = [0.7, 0.5, 0.3, 0], TC = [0.5, 0.3, 0];
  var lm = best(['squat', 'hinge', 'lunge'], true, T), um = best(['pullv', 'pushh', 'pushv'], true, T);
  if (!lm || !um) return null;
  var oppU = um.pat === 'pullv' ? ['pushh', 'pushv'] : ['pullh', 'pullv'];
  var lowers = ['squat', 'hinge', 'lunge'].filter(function (x) { return x !== lm.pat; });
  var items = [], groups = [];
  function add(r, ov) { if (r) items.push({ x: r.e.id, t: ov, sets: suggest(r.e.id, ov[0], ov) }); return !!r; }
  add(lm, lm.pat === 'lunge' ? [3, 8, 10] : [3, 6, 8]);
  add(um, um.pat === 'pullv' ? [3, 6, 10] : [3, 8, 10]);
  var n = minutes <= 30 ? 4 : 6;
  var a1 = best(lowers, 'pref', T), a2 = best(oppU, 'pref', T);
  add(a1, [3, 8, 12]); add(a2, [3, 8, 12]); groups.push([2, 3]);
  if (n >= 6) {
    var c1 = best(['carry', 'rot', 'anti'], false, TC), c2 = c1 ? best(['carry', 'rot', 'anti'].filter(function (x) { return x !== c1.pat; }), false, TC) : null;
    add(c1, [3, 10, 12]); add(c2, [3, 10, 12]); if (c1 && c2) groups.push([items.length - 2, items.length - 1]);
  }
  if (minutes >= 60) { var ca = best(['calf'], false, TC); add(ca, [2, 10, 12]); }
  groups.forEach(function (gp) { var id = uid(); if (items[gp[0]] && items[gp[1]]) { items[gp[0]].g = id; items[gp[1]].g = id; } });
  return { name: PATLAB[lm.pat] + ' + ' + PATLAB[um.pat].toLowerCase(), note: '', items: items };
}
function rnd(seed, key) { var h = 2166136261, s = String(seed) + key; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000; }
function replacements(x) {
  var e = getEx(x), P = S.profile, eqSet = P.equip.slice(); if (eqSet.indexOf('lg') < 0) eqSet.push('lg');
  return Object.keys(EX).map(function (k) { return EX[k]; }).filter(function (c) {
    return c.id !== x && !S.hide[c.id] && c.p.some(function (m) { return e.p.indexOf(m) > -1; }) && c.eq.every(function (q) { return eqSet.indexOf(q) > -1; });
  }).sort(function (a, b) { return (b.t === e.t) - (a.t === e.t) || usage(b.id, 180) - usage(a.id, 180); });
}

/* ---------- krachtniveau per spiergroep (eigen schatting, geen Fitbod) ---------- */
/* 100 = topniveau (ca. 1,25x 'gevorderd'). Grove richtwaarden (geschatte 1RM / lichaamsgewicht) voor vrouwen, afgeleid van gangbare krachtnormen; mannen x1,4, boven 40 jaar -1% per jaar */
var REF = { ch: 1.25, ba: 1.25, sh: 0.8, bi: 0.7, tr: 0.75, qu: 1.9, ha: 1.9, gl: 2.0, ca: 1.6, ab: 1.1, lb: 1.5 };
function refFor(m) { var P = S.profile, f = P.sex === 'm' ? 1.4 : 1, a = +P.age || 0; if (a > 40) f *= Math.max(0.6, 1 - (a - 40) * 0.01); return REF[m] * f; }
var LEVELS = [[20, 'Beginner'], [40, 'Basis'], [60, 'Gemiddeld'], [80, 'Gevorderd'], [999, 'Sterk']];
function levelName(sc) { for (var i = 0; i < LEVELS.length; i++) if (sc < LEVELS[i][0]) return LEVELS[i][1]; return 'Sterk'; }
var SC8 = ['ch', 'ba', 'sh', 'bi', 'tr', 'qu', 'ha', 'gl'], SECF = 0.5; /* alleen deze 8 groepen tellen mee (net als Fitbod); hulpspieren van compound-oefeningen krijgen 50% */
var SDET = {};
function strengthScores(asOf, det) {
  var kg = bodyKg(), out = {}; if (!kg) return null;
  var from = asOf - 120 * DAY, per = {};
  nowSorted().forEach(function (w) {
    if (w.t0 > asOf || w.t0 < from) return;
    (w.items || []).forEach(function (it) {
      var e = getEx(it.x); if (!e.p.length || e.k === 's') return;
      workSets(it).forEach(function (s) {
        var wt = s.w; if (e.k === 'b') wt = kg * 0.65 + s.w; else if (e.k === 'a') wt = Math.max(0, kg * 0.9 - s.w); else if (e.eq.indexOf('db') > -1 || e.eq.indexOf('kb') > -1) wt = s.w * 2 * 0.85;
        var v = e1rm(wt, s.r) * (e.t === 'c' ? 1 : 0.55);
        var cr = {}; e.p.forEach(function (m) { cr[m] = 1; }); if (e.t === 'c') e.s.forEach(function (m) { if (!cr[m]) cr[m] = SECF; });
        Object.keys(cr).forEach(function (m) { if (SC8.indexOf(m) < 0) return; var vm = v * cr[m]; per[m] = per[m] || {}; if (!(per[m][it.x] && per[m][it.x].v > vm)) per[m][it.x] = { v: vm, w: s.w, r: s.r, wt: wt }; });
      });
    });
  });
  var any = false;
  MORD.forEach(function (m) {
    if (!per[m] || SC8.indexOf(m) < 0) return;
    var all = Object.keys(per[m]).map(function (x) { return { x: x, v: per[m][x].v, w: per[m][x].w, r: per[m][x].r }; }).sort(function (a, b) { return b.v - a.v; });
    if (det) det[m] = all.slice(0, 6);
    var vs = all.slice(0, 3).map(function (o) { return o.v; });
    var avg = vs.reduce(function (a, b) { return a + b; }, 0) / vs.length; any = true;
    out[m] = Math.min(100, Math.round(avg / kg / refFor(m) * 100));
  });
  return any ? out : null;
}

/* ---------- import (CSV met kolommen Date, Exercise, Reps, Weight(kg), ...) ---------- */
function parseCSV(t) {
  var rows = [], row = [], f = '', q = false, i, c;
  for (i = 0; i < t.length; i++) {
    c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}
var SKIPRX = /mountain climber|bird dog|bear crawl|prone w|butt kick|scissor|cycles|toe touch|leg crossover|reverse leg|hip flow|inchworm|hip hinge|halo|around the|walkout|activation|shoulder squeeze|scapular|sweep|pvc|suitcase march|farmer|stretch|circle|cat cow|rotation|opener|pull apart|mobility|walking|running|jog|cycling|bike|treadmill|elliptical|stair|rowing machine|leg swing|arm swing|foam|jumping jack|burpee|jump rope/i;
function cleanName(en) { return en.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim(); }
function guessEx(en) {
  var s = cleanName(en).toLowerCase(), p = [], sec = [], eq = ['lg'], t = 'i', k = 'w';
  if (/\bband\b/.test(s)) eq = ['bd']; else if (/dumbbell/.test(s)) eq = ['db']; else if (/barbell|ez-bar|deadlift|back squat|front squat/.test(s)) eq = ['bb']; else if (/\bcable\b/.test(s)) eq = ['ca']; else if (/smith/.test(s)) eq = ['sm']; else if (/\bmachine\b|leg press|leg curl|leg extension|\blying\b|seated leg|pec deck|assisted/.test(s)) eq = ['ma']; else if (/kettlebell/.test(s)) eq = ['kb'];
  if (/\bcalf\b|tibialis/.test(s)) p = ['ca'];
  else if (/\b(crunch|crunches|plank|sit up|knee raise|leg raise|side bend|twist|dead bug|bodysaw|pull-in|wood chop|pallof|v-up)\b/.test(s)) p = ['ab'];
  else if (/back extension|hyperextension|superman/.test(s)) p = ['lb'];
  else if (/\b(shoulder|lateral raise|front raise|rear delt|rear deltoid|reverse fly|back fly|upright row|push press|front press|arnold|delt|deltoid)\b/.test(s)) { p = ['sh']; t = /raise|fly|upright/.test(s) ? 'i' : 'c'; }
  else if (/tricep|skullcrusher|pushdown|\bdips?\b|close.grip|diamond|dumbbell kickback/.test(s)) { p = ['tr']; t = /dip|close|diamond/.test(s) ? 'c' : 'i'; }
  else if (/hip thrust|glute|bridge|abduct|adduct|clam|curtsy|frog pump|banded kickback|cable kickback|kickback/.test(s)) { p = ['gl']; t = /thrust|bridge/.test(s) ? 'c' : 'i'; }
  else if (/hamstring|leg curl|\brdl\b|romanian|stiff|deadlift|good morning/.test(s)) { p = ['ha']; sec = ['gl', 'lb']; t = /curl/.test(s) ? 'i' : 'c'; }
  else if (/squat|lunge|leg press|leg extension|step up/.test(s)) { p = ['qu']; sec = ['gl']; t = /extension/.test(s) ? 'i' : 'c'; }
  else if (/bench|chest|push up|push-up|\bpec\b|\bfly\b|crossover/.test(s)) { p = ['ch']; sec = ['tr', 'sh']; t = /fly|pec|crossover/.test(s) ? 'i' : 'c'; }
  else if (/\b(row|rows|pull up|chin up|pulldown|lat|shrug|face pull|pullover)\b/.test(s)) { p = ['ba']; sec = ['bi']; t = /face|shrug/.test(s) ? 'i' : 'c'; }
  else if (/\bcurls?\b/.test(s)) p = ['bi'];
  if (/push up|pull up|chin up|\bdips?\b|crunch|plank|sit up|knee raise|leg raise/.test(s) && eq[0] === 'lg') k = 'b';
  if (eq[0] === 'bd' || (eq[0] === 'lg' && /squat|lunge|bridge|thrust|pump/.test(s))) k = 'b';
  return { id: slug(en), en: en, nl: cleanName(en), p: p, s: sec, eq: eq, t: t, k: k, custom: 1, guess: 1 };
}
function importCSV(text) {
  var rows = parseCSV(text); if (rows.length < 2) return { err: 'Leeg bestand' };
  var h = rows[0].map(function (x) { return x.trim().toLowerCase(); });
  var ci = { d: h.indexOf('date'), e: h.indexOf('exercise'), r: h.indexOf('reps'), w: h.indexOf('weight(kg)'), dur: h.indexOf('duration(s)'), u: h.indexOf('iswarmup') };
  if (ci.d < 0 || ci.e < 0 || ci.r < 0 || ci.w < 0) return { err: 'Dit lijkt geen trainingsexport: kolommen Date, Exercise, Reps en Weight(kg) ontbreken.' };
  var groups = {}, order = [], seen = {}, added = 0, newEx = 0, skipped = {};
  S.wk.forEach(function (w) { if (w.imp) seen[w.t0] = 1; });
  rows.slice(1).forEach(function (r) {
    if (r.length < 4 || !r[ci.d]) return;
    var t = Date.parse(r[ci.d].replace(' +0000', 'Z').replace(' ', 'T')); if (!t) return;
    var en = r[ci.e].trim(), reps = num(r[ci.r]), wt = num(r[ci.w]), dur = ci.dur > -1 ? num(r[ci.dur]) : 0, u = ci.u > -1 && /true/i.test(r[ci.u]);
    var g = groups[t]; if (!g) { g = groups[t] = { t: t, items: [], idx: {}, cardio: 0 }; order.push(t); }
    var id = ALIAS[en.toLowerCase()] || ALIAS[cleanName(en).toLowerCase()];
    if (!id) {
      if (!(reps > 0) && dur > 0) { g.cardio += dur / 60; return; }
      if (SKIPRX.test(en) && !EX[slug(en)]) { skipped[en] = 1; return; }
      id = slug(en);
      if (!EX[id]) { var ge = guessEx(en); EX[id] = ge; S.custom.push(ge); newEx++; }
    }
    if (!(reps > 0) && dur > 0) { var e0 = getEx(id); if (e0.k === 's') reps = dur; else { g.cardio += dur / 60; return; } }
    if (!(reps > 0)) return;
    var it = g.items[g.idx[id]]; if (!it) { g.idx[id] = g.items.length; it = { x: id, sets: [] }; g.items.push(it); }
    var ee = getEx(id); if (t >= BARFROM && wt > 0 && (ee.eq.indexOf('bb') > -1 || ee.eq.indexOf('sm') > -1)) wt += BARKG; var set = { w: wt, r: reps }; if (u) set.u = 1; it.sets.push(set);
  });
  order.forEach(function (t) {
    var g = groups[t]; if (!g.items.length) return;
    if (seen[t]) S.wk = S.wk.filter(function (w) { return !(w.imp && w.t0 === t); });
    var n = 0, cnt = {}; g.items.forEach(function (it) { n += it.sets.length; getEx(it.x).p.forEach(function (m) { cnt[m] = (cnt[m] || 0) + it.sets.length; }); });
    var top = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).slice(0, 3).map(function (m) { return MUS[m]; });
    var mins = Math.min(90, Math.max(20, Math.round(n * 2.2)));
    S.wk.push({ id: 'i' + t, t0: t, t1: t + mins * 60000, name: top.join(' · ') || 'Training', items: g.items, imp: 1, cardio: Math.round(g.cardio) });
    added++;
  });
  invalidate(); save();
  return { added: added, newEx: newEx, skipped: Object.keys(skipped).length, total: order.length };
}

/* ---------- training afronden: kcal, records ---------- */
function kcalOf(w) { if (w.kc) return w.kc; var kg = bodyKg() || 70, mins = Math.max(1, ((w.t1 || w.t0) - w.t0) / 60000); return Math.round(5 * kg * mins / 60); }
function volumeOf(w) { var v = 0; (w.items || []).forEach(function (it) { workSets(it).forEach(function (s) { v += s.w * s.r; }); }); return v; }
function setsOf(w) { var n = 0; (w.items || []).forEach(function (it) { n += workSets(it).length; }); return n; }
function bestE(sets) { var b = 0; sets.forEach(function (s) { if (!s.u) b = Math.max(b, e1rm(s.w, s.r)); }); return b; }

/* ---------- grafieken (SVG) ---------- */
function lineChart(pts, unit) {
  if (pts.length < 2) return '<div class="muted">Nog te weinig metingen voor een grafiek.</div>';
  var W = 320, Hh = 150, pl = 34, pb = 20, xs = pts.map(function (p) { return p.x; }), ys = pts.map(function (p) { return p.y; });
  var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
  if (y1 - y0 < 1) { y1 += 1; y0 -= 1; } var pad = (y1 - y0) * 0.1; y0 -= pad; y1 += pad;
  function X(x) { return pl + (x - x0) / Math.max(1, x1 - x0) * (W - pl - 6); } function Y(y) { return 8 + (1 - (y - y0) / (y1 - y0)) * (Hh - pb - 8); }
  var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p.x).toFixed(1) + ' ' + Y(p.y).toFixed(1); }).join('');
  var s = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" class="chart" role="img">';
  [0, 0.5, 1].forEach(function (f) { var y = y0 + (y1 - y0) * f; s += '<line x1="' + pl + '" x2="' + (W - 6) + '" y1="' + Y(y) + '" y2="' + Y(y) + '" class="gl"/><text x="2" y="' + (Y(y) + 4) + '" class="gt">' + fmt(y, 0) + '</text>'; });
  s += '<path d="' + d + '" class="ln"/>';
  pts.forEach(function (p) { s += '<circle cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="2.5" class="dt"/>'; });
  var fd = function (t) { return new Date(t).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' }); };
  s += '<text x="' + pl + '" y="' + (Hh - 4) + '" class="gt">' + fd(x0) + '</text><text x="' + (W - 6) + '" y="' + (Hh - 4) + '" class="gt" text-anchor="end">' + fd(x1) + '</text></svg>';
  return s;
}
function barChart(vals, labels, cls) {
  var mx = Math.max.apply(null, vals.concat([1])), s = '<div class="bars ' + (cls || '') + '">';
  vals.forEach(function (v, i) { s += '<div class="b"><i style="height:' + Math.round(v / mx * 100) + '%"></i><em>' + (v ? fmt(v) : '') + '</em><span>' + (labels[i] || '') + '</span></div>'; });
  return s + '</div>';
}


/* ---------- visueel: lichaamsfiguur, ringen, weekstrook ---------- */
var BASE = '<circle cx="50" cy="14" r="9"/><rect x="45" y="21" width="10" height="12" rx="4"/><rect x="31" y="33" width="38" height="60" rx="12"/><ellipse cx="22" cy="62" rx="7" ry="15"/><ellipse cx="78" cy="62" rx="7" ry="15"/><ellipse cx="17" cy="92" rx="5" ry="15"/><ellipse cx="83" cy="92" rx="5" ry="15"/><rect x="35" y="90" width="30" height="18" rx="9"/><ellipse cx="41" cy="130" rx="11" ry="28"/><ellipse cx="59" cy="130" rx="11" ry="28"/><ellipse cx="40" cy="171" rx="7.5" ry="20"/><ellipse cx="60" cy="171" rx="7.5" ry="20"/>';
var SHAPES = {
  f: { sh: '<ellipse cx="29" cy="42" rx="9" ry="8"/><ellipse cx="71" cy="42" rx="9" ry="8"/>', ch: '<rect x="35" y="40" width="14" height="16" rx="6"/><rect x="51" y="40" width="14" height="16" rx="6"/>', bi: '<ellipse cx="22" cy="62" rx="5" ry="12"/><ellipse cx="78" cy="62" rx="5" ry="12"/>', ab: '<rect x="41" y="58" width="18" height="30" rx="8"/>', qu: '<ellipse cx="41" cy="128" rx="8" ry="24"/><ellipse cx="59" cy="128" rx="8" ry="24"/>', ca: '<ellipse cx="40" cy="170" rx="5" ry="16"/><ellipse cx="60" cy="170" rx="5" ry="16"/>' },
  b: { sh: '<ellipse cx="29" cy="42" rx="9" ry="8"/><ellipse cx="71" cy="42" rx="9" ry="8"/>', ba: '<rect x="35" y="38" width="30" height="32" rx="12"/>', tr: '<ellipse cx="22" cy="62" rx="5" ry="12"/><ellipse cx="78" cy="62" rx="5" ry="12"/>', lb: '<rect x="41" y="72" width="18" height="17" rx="7"/>', gl: '<ellipse cx="42" cy="101" rx="9" ry="8"/><ellipse cx="58" cy="101" rx="9" ry="8"/>', ha: '<ellipse cx="41" cy="132" rx="8" ry="22"/><ellipse cx="59" cy="132" rx="8" ry="22"/>', ca: '<ellipse cx="40" cy="170" rx="5" ry="16"/><ellipse cx="60" cy="170" rx="5" ry="16"/>' }
};
function bodyG(view, col, dx) {
  var g = '<g transform="translate(' + dx + ',0)"><g class="bbase">' + BASE + '</g>';
  Object.keys(SHAPES[view]).forEach(function (m) { g += '<g fill="' + col(m) + '">' + SHAPES[view][m] + '</g>'; });
  return g + '</g>';
}
function recColor(r) { return 'hsl(' + Math.round(Math.max(0, Math.min(1, r)) * 125) + ',65%,48%)'; }
function figure(rec) {
  var col = function (m) { return recColor(rec[m] ? rec[m].ready : 1); };
  return '<svg viewBox="0 0 220 195" class="fig" role="img" aria-label="Herstel per spiergroep">' + bodyG('f', col, 0) + bodyG('b', col, 120) + '<text x="50" y="194" class="gt" text-anchor="middle">voorkant</text><text x="170" y="194" class="gt" text-anchor="middle">achterkant</text></svg>';
}
var UPPER = ['ch', 'sh', 'bi', 'tr', 'ba', 'ab', 'lb'];
function thumb(x, big) {
  var e = getEx(x), m0 = e.p[0], up = UPPER.indexOf(m0) > -1, back = ['ba', 'tr', 'lb', 'gl', 'ha'].indexOf(m0) > -1 ? 'b' : 'f';
  var col = function (m) { return e.p.indexOf(m) > -1 ? 'var(--accent)' : e.s.indexOf(m) > -1 ? 'color-mix(in srgb,var(--accent) 40%,var(--base))' : 'var(--base2)'; };
  var inner = '<g class="bbase">' + BASE + '</g>'; Object.keys(SHAPES[back]).forEach(function (m) { inner += '<g fill="' + col(m) + '">' + SHAPES[back][m] + '</g>'; });
  return '<svg viewBox="' + (up ? '8 26 84 80' : '14 92 72 108') + '" class="thumb' + (big ? ' big' : '') + '" aria-hidden="true">' + inner + '</svg>';
}
function ring(val, target, label, color) {
  var C = 2 * Math.PI * 24, f = Math.min(1, target ? val / target : 0);
  return '<div class="ringw"><svg viewBox="0 0 60 60" class="ring"><circle cx="30" cy="30" r="24" class="rbg"/><circle cx="30" cy="30" r="24" class="rfg" style="stroke:' + color + ';stroke-dasharray:' + (C * f).toFixed(1) + ' ' + C.toFixed(1) + '"/><text x="30" y="35" text-anchor="middle" class="rt">' + fmt(val, val % 1 ? 1 : 0) + '</text></svg><b>' + label + '</b><span class="muted">van ' + target + '</span></div>';
}
function weekSets() {
  var ws = weekStart(Date.now()), out = { push: 0, pull: 0, legs: 0, core: 0 }, grp = { ch: 'push', sh: 'push', tr: 'push', ba: 'pull', bi: 'pull', qu: 'legs', ha: 'legs', gl: 'legs', ca: 'legs', ab: 'core', lb: 'core' };
  S.wk.forEach(function (w) { if (w.t0 < ws) return; (w.items || []).forEach(function (it) { var n = workSets(it).length, e = getEx(it.x); e.p.forEach(function (m) { if (grp[m]) out[grp[m]] += n / e.p.length; }); e.s.forEach(function (m) { if (grp[m]) out[grp[m]] += n * 0.25; }); }); });
  return out;
}
function streakWeeks() {
  var goal = S.profile.week || 3, base = weekStart(Date.now()), n = 0, i = 0, cnt = function (st) { return S.wk.filter(function (w) { return w.t0 >= st && w.t0 < st + 7 * DAY && !w.cd; }).length; };
  if (cnt(base) >= goal) { n = 1; } i = 1;
  while (cnt(base - i * 7 * DAY) >= goal) { n++; i++; }
  return n;
}
function weekStrip() {
  var ws = weekStart(Date.now()), today = new Date().setHours(0, 0, 0, 0), h = '<div class="wstrip">';
  ['M', 'D', 'W', 'D', 'V', 'Z', 'Z'].forEach(function (l, i) {
    var d0 = ws + i * DAY, n = S.wk.filter(function (w) { return w.t0 >= d0 && w.t0 < d0 + DAY; }).length;
    h += '<div class="wd' + (d0 === today ? ' today' : '') + '"><span>' + l + '</span><i class="' + (n ? 'on' : '') + '">' + (n ? '✓' : new Date(d0).getDate()) + '</i></div>';
  });
  return h + '</div>';
}
function routineCard(r) {
  var ms = {}; r.items.forEach(function (x) { getEx(x).p.forEach(function (m) { ms[m] = 1; }); });
  var first = r.items[0];
  return '<div class="rcard"><button class="rmain" data-a="rtview" data-id="' + r.id + '">' + (first ? thumb(first, 1) : '') + '<b>' + esc(r.name) + '</b><span class="muted">' + r.items.length + ' oefeningen' + ((r.g || []).some(function (x) { return x; }) ? ' · ⚡' : '') + '</span></button><button class="wbtn" data-a="rtedit" data-id="' + r.id + '" aria-label="Aanpassen">⋯</button></div>';
}

/* ---------- schermen ---------- */
var tab = 'train', openLog = 30, progEx = '', restT = null, audio = null, wake = null;
function render() {
  var v = $('view'), keep = v.scrollTop;
  document.querySelectorAll('#tabs button').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === tab); });
  if (tab === 'train') v.innerHTML = vTrain(); else if (tab === 'log') v.innerHTML = vLog(); else if (tab === 'prog') v.innerHTML = vProg(); else v.innerHTML = vMore();
  if (S.active && !$('wk').hidden) renderWk();
}
function mchips(arr) { return arr.map(function (m) { return MUS[m]; }).join(', '); }

function deloadOn() { return S.deload && S.deload.until > Date.now(); }
function keyLifts() {
  var cnt = {}, lim = Date.now() - 90 * DAY;
  S.wk.forEach(function (w) { if (w.t0 > lim) (w.items || []).forEach(function (it) { var e = getEx(it.x); if (e.k === 'w' && e.t === 'c') cnt[it.x] = (cnt[it.x] || 0) + 1; }); });
  var ks = Object.keys(S.pin || {}).filter(function (x) { return getEx(x).k === 'w'; });
  Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).slice(0, 6).forEach(function (x) { if (ks.indexOf(x) < 0 && cnt[x] >= 3) ks.push(x); });
  return ks;
}
function advice() {
  var out = [], W = nowSorted(), now = Date.now(), sn = S.snooze || {};
  if (deloadOn()) return [{ k: 'dl', t: '🛌 Deload-week bezig tot ' + fmtDate(S.deload.until) + ': minder sets en 10% lichter.', b: 'deloadstop', bl: 'Stoppen' }];
  var rated = W.filter(function (w) { return w.rpe; }).slice(0, 3);
  if (!(sn.rpe > now) && rated.length >= 2 && ((rated.length === 3 && rated.every(function (w) { return w.rpe >= 4; })) || (rated[0].rpe === 5 && rated[1].rpe >= 4)))
    out.push({ k: 'rpe', t: '🥵 Je laatste trainingen voelden zwaar. Overweeg een deload-week.', b: 'deloadstart', bl: 'Start deload', d: 'rpe' });
  var lastDl = S.deload ? S.deload.until : 0, ok = now - lastDl > 35 * DAY, ws = weekStart(now), i;
  for (i = 1; i <= 5 && ok; i++) { var a = ws - i * 7 * DAY; if (S.wk.filter(function (w) { return w.t0 >= a && w.t0 < a + 7 * DAY; }).length < 2) ok = false; }
  if (ok && !(sn.wk5 > now)) out.push({ k: 'wk5', t: '📆 5 weken doorgetraind zonder deload. Tijd om te evalueren en rustiger aan te doen?', b: 'deloadstart', bl: 'Start deload', d: 'wk5' });
  var drops = [];
  keyLifts().forEach(function (x) {
    var hs = hist(x), recent = 0, before = 0;
    hs.forEach(function (h) { var age = (now - h.t) / DAY, v = bestE(h.sets); if (age <= 14) recent = Math.max(recent, v); else if (age <= 42) before = Math.max(before, v); });
    if (recent > 0 && before > 0 && recent < before * 0.95) drops.push(getEx(x).nl);
  });
  if (drops.length >= 2 && !(sn.drop > now)) out.push({ k: 'drop', t: '📉 Je kracht zakt bij ' + drops.slice(0, 3).join(', ') + ' (meer dan 5% onder je vorige periode). Let op herstel en eten.', d: 'drop', bl2: 1 });
  return out;
}

/* ---------- loopband (begeleide intervaltrainingen) ---------- */
var CDK = {
  w: { n: 'Opwarmen', lo: 0.6, hi: 0.7, met: 3.5, c: '#4a90d9', cls: 'e' },
  h: { n: 'Hoog tempo', lo: 0.85, hi: 0.95, met: 8, c: '#e5484d', cls: 'h' },
  m: { n: 'Stevig', lo: 0.75, hi: 0.85, met: 6, c: '#e8a33a', cls: 'e' },
  r: { n: 'Herstel', lo: 0.6, hi: 0.7, met: 3.5, c: '#3aa17e', cls: 'e' },
  z: { n: 'Zone 2', lo: 0.6, hi: 0.7, met: 4.3, c: '#3aa17e', cls: 'e' },
  c: { n: 'Afkoelen', lo: 0.6, hi: 0.7, met: 3, c: '#4a90d9', cls: 'e' }
};
var CDSPMAX = 6.5, CDINMAX = 15;
function bl(k, min, inc) { var o = { k: k, s: Math.round(min * 60) }; if (inc != null) o.i = inc; return o; }
function rp(n, a) { var o = [], i; for (i = 0; i < n; i++) o = o.concat(a); return o; }
function hillBlocks() { return [bl('w', 5)].concat([4, 6, 8, 10, 12, 10, 8, 6, 4].map(function (i) { return bl(i <= 6 ? 'z' : i < 12 ? 'm' : 'h', 3, i); }), [bl('c', 5)]); }
function steady(n) { return [bl('w', 5), bl('z', n - 10), bl('c', 5)]; }
var CARDIO = [
  { id: 'n44', nl: 'Noorse 4×4', sub: 'Hoogintensieve intervaltraining', tip: '4 minuten bijna voluit: praten lukt dan niet meer. Bij herstel loop je rustig door.', def: { hs: 5.5, hi: 8, es: 4, ei: 2 }, blocks: [bl('w', 9)].concat(rp(4, [bl('h', 4), bl('r', 3)]), [bl('c', 8)]), sum: [['w', '9 min opwarmen'], ['h', '4 × 4 min hoog'], ['r', '4 × 3 min herstel'], ['c', '8 min afkoelen']] },
  { id: 'i3030', nl: '30/30 intervallen', sub: 'Korte sprints, kort herstel', tip: '30 seconden hard, 30 seconden rustig. Zet je snelheid al klaar tijdens het herstel.', def: { hs: 6, hi: 6, es: 4, ei: 2 }, blocks: [bl('w', 5)].concat(rp(10, [bl('h', 0.5), bl('r', 0.5)]), [bl('c', 5)]), sum: [['w', '5 min opwarmen'], ['h', '10 × 30 sec hoog'], ['r', '10 × 30 sec herstel'], ['c', '5 min afkoelen']] },
  { id: 'i11', nl: '1-minuut intervallen', sub: 'Gematigd hard, gelijk herstel', tip: 'Een minuut stevig, een minuut herstel. Goede start als 4×4 nog te zwaar is.', def: { hs: 5.5, hi: 6, es: 4, ei: 2 }, blocks: [bl('w', 5)].concat(rp(8, [bl('h', 1), bl('r', 1)]), [bl('c', 5)]), sum: [['w', '5 min opwarmen'], ['h', '8 × 1 min hoog'], ['r', '8 × 1 min herstel'], ['c', '5 min afkoelen']] },
  { id: 'hill', nl: 'Helling-opbouw', sub: 'Tempo gelijk, helling stapt omhoog en weer terug', tip: 'Houd je tempo gelijk; de helling doet het werk. Pas de stappen aan als je pad minder steil kan.', def: { es: 4.5, ei: 2 }, blocks: hillBlocks(), sum: [['w', '5 min opwarmen'], ['m', 'helling 4 → 12 → 4%, per stap 3 min'], ['c', '5 min afkoelen']] },
  { id: 'z30', nl: 'Zone 2 · 30 min', sub: 'Rustige duurtraining', tip: 'Je moet nog kunnen praten in hele zinnen.', def: { es: 4.5, ei: 3 }, blocks: steady(30), sum: [['w', '5 min opwarmen'], ['z', '20 min Zone 2'], ['c', '5 min afkoelen']] },
  { id: 'z45', nl: 'Zone 2 · 45 min', sub: 'Rustige duurtraining', tip: 'Je moet nog kunnen praten in hele zinnen.', def: { es: 4.5, ei: 3 }, blocks: steady(45), sum: [['w', '5 min opwarmen'], ['z', '35 min Zone 2'], ['c', '5 min afkoelen']] },
  { id: 'z60', nl: 'Zone 2 · 60 min', sub: 'Rustige duurtraining', tip: 'Je moet nog kunnen praten in hele zinnen.', def: { es: 4.5, ei: 3 }, blocks: steady(60), sum: [['w', '5 min opwarmen'], ['z', '50 min Zone 2'], ['c', '5 min afkoelen']] },
  { id: 'rec', nl: 'Herstelwandeling', sub: '20 minuten licht, tussen krachttrainingen', tip: 'Heel rustig. Dit is om te herstellen, niet om moe van te worden.', def: { es: 3.5, ei: 0 }, blocks: [bl('w', 3), bl('r', 14), bl('c', 3)], sum: [['w', '3 min opwarmen'], ['r', '14 min rustig'], ['c', '3 min afkoelen']] }
];
function cdProg(id) { for (var i = 0; i < CARDIO.length; i++) if (CARDIO[i].id === id) return CARDIO[i]; return CARDIO[0]; }
function cdSet(id) { S.cdp = S.cdp || {}; if (!S.cdp[id]) { var d = cdProg(id).def; S.cdp[id] = { hs: d.hs, hi: d.hi, es: d.es, ei: d.ei, at: 0, last: '', auto: 0 }; } return S.cdp[id]; }
function sp1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace('.', ','); }
function cdBlk(p, b) {
  var st = cdSet(p.id), hard = b.i == null && CDK[b.k].cls === 'h';
  return { sp: hard ? st.hs : st.es, inc: b.i != null ? b.i : hard ? st.hi : st.ei };
}
function cdHr(k) { var K = CDK[k], a = +S.profile.age, s = Math.round(K.lo * 100) + '–' + Math.round(K.hi * 100) + '%'; if (a > 0) { var mx = 208 - 0.7 * a; s += ' · ca. ' + Math.round(mx * K.lo) + '–' + Math.round(mx * K.hi) + ' slagen/min'; } return s; }
function cdFlat(p) { var t = 0, ends = []; p.blocks.forEach(function (b) { t += b.s; ends.push(t); }); return { total: t, ends: ends, idx: function (el) { for (var i = 0; i < ends.length; i++) if (el < ends[i]) return i; return ends.length - 1; } }; }
function cdMin(p) { return Math.round(cdFlat(p).total / 60); }
function cdKcal(p, el) { var kg = bodyKg() || 70, t = 0, k = 0; p.blocks.forEach(function (b) { var s = Math.max(0, Math.min(b.s, el - t)); t += b.s; k += CDK[b.k].met * kg * s / 3600; }); return Math.round(k); }
function cdCard() {
  if (S.cd) return '<div class="card hl"><div class="row sp"><div><b>Loopband bezig</b><div class="muted">' + esc(cdProg(S.cd.id).nl) + '</div></div><button class="btn acc" data-a="cdopen">Verder</button></div></div>';
  return '<div class="card"><h2>Loopband</h2><div class="cdlist">' + CARDIO.map(function (p) { return '<button class="cdrow" data-a="cdprev" data-id="' + p.id + '"><b>' + esc(p.nl) + '</b><span class="muted">' + cdMin(p) + ' min · ' + esc(p.sub) + '</span></button>'; }).join('') + '</div></div>';
}
function cdAdvice(id) {
  var p = cdProg(id), st = cdSet(id), ws = S.wk.filter(function (w) { return w.cd && w.prog === id && w.t0 > st.at; }).sort(function (a, b) { return b.t0 - a.t0; });
  if (ws.length < 2) return null;
  var l2 = ws.slice(0, 2); if (!l2.every(function (w) { return w.done && w.rpe && w.rpe <= 2; })) return null;
  var hasH = p.blocks.some(function (b) { return b.i == null && CDK[b.k].cls === 'h'; }), hasEI = p.blocks.some(function (b) { return b.i == null && CDK[b.k].cls !== 'h'; });
  var opts = [];
  if (hasH) { opts.push(['hs', st.hs + 0.2, 's', 'snelheid in de hoge blokken']); opts.push(['hi', st.hi + 1, 'i', 'helling in de hoge blokken']); }
  else { opts.push(['es', st.es + 0.2, 's', 'snelheid']); if (hasEI) opts.push(['ei', st.ei + 1, 'i', 'helling']); }
  opts = opts.filter(function (o) { return o[2] === 's' ? o[1] <= CDSPMAX : o[1] <= CDINMAX; });
  if (!opts.length) return { none: 1 };
  var pick = opts.filter(function (o) { return o[2] !== st.last; })[0] || opts[0];
  return { f: pick[0], v: Math.round(pick[1] * 10) / 10, kind: pick[2], what: pick[3] };
}
function cdApply(id, f, v, kind) { var st = cdSet(id); st[f] = v; st.at = Date.now(); st.last = kind; save(); }
function cdPreview(id) {
  var p = cdProg(id), st = cdSet(id), fl = cdFlat(p), h = '';
  h += '<div class="cdhead"><h2>' + esc(p.nl) + '</h2><div class="muted">' + esc(p.sub) + '</div></div><div class="card"><b>Training van vandaag</b>';
  p.sum.forEach(function (r) { h += '<div class="cdl"><i style="background:' + CDK[r[0]].c + '"></i><span>' + esc(r[1]) + '</span><span class="muted">' + (CDK[r[0]].lo * 100) + '–' + (CDK[r[0]].hi * 100) + '%</span></div>'; });
  h += '<div class="cdl tot"><span>Totaal</span><b>' + Math.round(fl.total / 60) + ' min · ca. ' + cdKcal(p, fl.total) + ' kcal</b></div></div>';
  var hasH = p.blocks.some(function (b) { return b.i == null && CDK[b.k].cls === 'h'; }), hasEI = p.blocks.some(function (b) { return b.i == null && CDK[b.k].cls !== 'h'; });
  function stp(f, lab, d, unit, val) { return '<div class="cdl"><span>' + lab + '</span><span class="stp"><button class="btn alt sm" data-a="cdadj" data-id="' + id + '" data-f="' + f + '" data-d="-' + d + '">−</button><b>' + val + ' ' + unit + '</b><button class="btn alt sm" data-a="cdadj" data-id="' + id + '" data-f="' + f + '" data-d="' + d + '">+</button></span></div>'; }
  h += '<div class="card"><b>Instellingen op je loopband</b>';
  if (hasH) h += stp('hs', 'Hoog: snelheid', 0.1, 'km/u', sp1(st.hs)) + stp('hi', 'Hoog: helling', 1, '%', st.hi);
  h += stp('es', (hasH ? 'Rustig' : 'Tempo') + ': snelheid', 0.1, 'km/u', sp1(st.es));
  if (hasEI) h += stp('ei', (hasH ? 'Rustig' : 'Basis') + ': helling', 1, '%', st.ei);
  h += '<div class="muted" style="margin-top:6px">Deze waarden zie je tijdens de training bij elk blok.</div>';
  h += '<div class="cdl"><span>Automatisch opschroeven</span><button class="chip' + (st.auto ? ' on' : '') + '" data-a="cdauto" data-id="' + id + '">' + (st.auto ? 'Aan' : 'Uit') + '</button></div></div>';
  var ad = cdAdvice(id);
  if (ad && ad.none) h += '<div class="card adv">Je zit op het maximum van je loopband-instellingen. Verleng de training of kies een zwaarder programma.</div>';
  else if (ad) h += '<div class="card adv"><div>Je laatste 2 sessies voelden licht of goed. Tijd om op te schroeven: ' + ad.what + ' naar <b>' + (ad.kind === 's' ? sp1(ad.v) + ' km/u' : ad.v + '%') + '</b>.</div><div class="row" style="margin-top:8px"><button class="btn sm grow" data-a="cdapply" data-id="' + id + '" data-f="' + ad.f + '" data-v="' + ad.v + '" data-k="' + ad.kind + '">Toepassen</button></div></div>';
  h += '<div class="muted" style="margin:8px 0">' + esc(p.tip) + '</div><button class="btn acc full" data-a="cdgo" data-id="' + id + '">▶ Start training</button>';
  openSheet(h);
}
var cdIv = null, cdIdx = -1, cdLastR = 99;
function cdEl() { var e = $('cd'); if (!e) { e = document.createElement('section'); e.id = 'cd'; e.className = 'cd'; document.body.appendChild(e); } return e; }
function cdElapsed() { var c = S.cd; return ((c.pa || Date.now()) - c.t0 - c.pt) / 1000; }
function cdOpen() { if (!S.cd) return; cdEl().hidden = false; document.body.classList.add('lock'); cdIdx = -1; cdLastR = 99; clearInterval(cdIv); cdIv = setInterval(cdTick, 250); keepAwake(); cdTick(); }
function cdClose() { clearInterval(cdIv); cdIv = null; var e = $('cd'); if (e) e.hidden = true; document.body.classList.remove('lock'); if (wake) { try { wake.release(); } catch (e2) {} wake = null; } }
function mmss(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
function cdSkel(p, fl, i) {
  var b = p.blocks[i], K = CDK[b.k], q = cdBlk(p, b), nb = p.blocks[i + 1], h;
  h = '<div class="cd-top"><b>' + esc(p.nl) + '</b><button class="x" data-a="cdstop" aria-label="Stoppen">✕</button></div>' +
    '<div class="cd-main" style="background:' + K.c + '"><div class="cd-k">' + K.n + '</div><div id="cdt" class="cd-t">0:00</div><div class="cd-i">' + cdHr(b.k) + '</div><div class="cd-s">' + sp1(q.sp) + ' km/u · helling ' + q.inc + '%</div><div class="cd-r">Blok ' + (i + 1) + ' van ' + p.blocks.length + '</div></div>';
  if (nb) { var nq = cdBlk(p, nb); h += '<div class="cd-next">Daarna: <b>' + CDK[nb.k].n + '</b> · ' + mmss(nb.s) + ' · ' + sp1(nq.sp) + ' km/u · ' + nq.inc + '%</div>'; } else h += '<div class="cd-next">Laatste blok</div>';
  h += '<div class="cd-bar">' + p.blocks.map(function (x) { return '<div style="flex:' + x.s + ';background:' + CDK[x.k].c + '"></div>'; }).join('') + '<i id="cdb"></i></div><div class="row sp cd-meta"><span id="cdel"></span><span id="cdrem"></span></div>' +
    '<div class="row cd-btn"><button class="btn alt grow" data-a="cdskip">Volgend blok</button><button class="btn acc grow" id="cdp" data-a="cdpause">Pauze</button></div>';
  cdEl().innerHTML = h;
}
function cdTick() {
  if (!S.cd) { cdClose(); return; }
  var p = cdProg(S.cd.id), fl = cdFlat(p), el = cdElapsed();
  if (el > fl.total + 900) { S.cd = null; save(); cdClose(); toast('Loopbandtraining was blijven staan en is niet opgeslagen'); render(); return; }
  if (el >= fl.total) { cdFinish(false); return; }
  var i = fl.idx(el);
  if (i !== cdIdx) { var first = cdIdx < 0; cdIdx = i; cdLastR = 99; cdSkel(p, fl, i); if (!first) beep(); }
  var rem = fl.ends[i] - el, r = Math.ceil(rem);
  if (r <= 3 && r !== cdLastR && !S.cd.pa) { cdLastR = r; haptic(1); }
  $('cdt').textContent = mmss(rem); $('cdel').textContent = mmss(el) + ' voorbij'; $('cdrem').textContent = mmss(fl.total - el) + ' te gaan';
  $('cdb').style.left = (el / fl.total * 100) + '%'; $('cdp').textContent = S.cd.pa ? '▶ Verder' : 'Pauze';
}
function cdStart(id) { unlockBeep(); S.cd = { id: id, t0: Date.now(), pa: null, pt: 0 }; save(); closeSheet(); cdOpen(); haptic(1); }
function cdFinish(partial) {
  var c = S.cd; if (!c) return; var p = cdProg(c.id), fl = cdFlat(p), el = Math.min(cdElapsed(), fl.total), t0 = c.t0, id = 'c' + t0;
  var w = { id: id, t0: t0, t1: t0 + Math.round(el * 1000), name: p.nl, items: [], cd: 1, prog: p.id, cardio: Math.round(el / 60), kc: cdKcal(p, el), done: partial ? 0 : 1 };
  S.wk.push(w); S.cd = null; save(); cdClose(); if (!partial) beep(); render();
  var h = '<h2>' + (partial ? 'Opgeslagen' : 'Klaar! 🎉') + '</h2><div class="muted">' + esc(p.nl) + ' · ' + Math.round(el / 60) + ' min · ca. ' + w.kc + ' kcal</div><div class="muted" style="margin-top:12px">Hoe zwaar voelde het?</div><div class="rates">' + RATES.map(function (r, i) { return '<button class="rate" data-a="cdrate" data-id="' + id + '" data-v="' + (i + 1) + '"><span>' + r[0] + '</span>' + r[1] + '</button>'; }).join('') + '</div><button class="btn alt full" style="margin-top:10px" data-a="closesheet">Overslaan</button>';
  openSheet(h);
}
function vTrain() {
  var rec = recovery(), h = '', P = S.profile, now = Date.now(), ws = weekStart(now), wcnt = S.wk.filter(function (w) { return w.t0 >= ws && !w.cd; }).length;
  h += '<div class="stats"><div><b>' + S.wk.filter(function (w) { return !w.cd; }).length + '</b><span>trainingen</span></div><div><b>' + wcnt + '<small>/' + (P.week || 3) + '</small></b><span>deze week</span></div><div><b>' + streakWeeks() + '</b><span>weken reeks</span></div></div>' + weekStrip();
  if (S.active) h += '<div class="card hl"><div class="row sp"><div><b>Training bezig</b><div class="muted">' + esc(S.active.name) + '</div></div><button class="btn acc" data-a="resume">Verder</button></div></div>';
  advice().forEach(function (a) { h += '<div class="card adv"><div>' + a.t + '</div><div class="row" style="margin-top:8px">' + (a.b ? '<button class="btn sm grow" data-a="' + a.b + '">' + a.bl + '</button>' : '') + (a.d ? '<button class="btn alt sm grow" data-a="dismiss" data-v="' + a.d + '">Later</button>' : '') + '</div></div>'; });
  h += '<div class="card"><div class="chips" id="mins">' + [30, 45, 60, 75].map(function (m) { return '<button class="chip' + (P.min === m ? ' on' : '') + '" data-a="mins" data-v="' + m + '">' + m + ' min</button>'; }).join('') + '</div>' +
    '<select id="focus" class="inp" aria-label="Focus">' + FOCUS.map(function (f) { return '<option value="' + f[0] + '"' + (focusSel === f[0] ? ' selected' : '') + '>' + f[1] + '</option>'; }).join('') + '</select>' +
    '<div class="row" style="margin-top:12px"><button class="btn grow" data-a="gen">✨ Stel voor</button><button class="btn alt grow" data-a="own">✏️ Zelf kiezen</button></div></div>';
  h += cdCard();
  h += '<div class="sect"><h2>Mijn trainingen</h2><button class="btn alt sm" data-a="rtnew">+ Nieuw</button></div>';
  h += S.routines.length ? '<div class="rlist">' + S.routines.map(routineCard).join('') + '</div>' : '<div class="muted" style="margin-bottom:14px">Stel een eigen training samen en bewaar hem hier.</div>';
  if (!S.routines.some(function (r) { return /^A · /.test(r.name); })) h += '<button class="btn alt full" style="margin-bottom:14px" data-a="schema">📋 Mijn schema A/B/C laden</button>';
  var tired = MORD.filter(function (m) { return rec[m].ready < 0.9; });
  h += '<div class="card"><h2>Herstel</h2>' + figure(rec) + '<div class="legend"><i style="background:' + recColor(0) + '"></i>moe<i style="background:' + recColor(0.5) + '"></i><i style="background:' + recColor(1) + '"></i>fris</div>' +
    (tired.length ? '<div class="muted" style="text-align:center">Nog moe: ' + tired.sort(function (a, b) { return rec[a].ready - rec[b].ready; }).map(function (m) { return MUS[m] + ' (' + (rec[m].hrsLeft < 24 ? Math.ceil(rec[m].hrsLeft) + 'u' : Math.ceil(rec[m].hrsLeft / 24) + 'd') + ')'; }).join(', ') + '</div>' : '<div class="muted" style="text-align:center">Alles is uitgerust 💪</div>') + '</div>';
  var wsets = weekSets();
  h += '<div class="card"><h2>Sets deze week</h2><div class="rings">' + ring(wsets.push, 20, 'Duwen', '#ff6b4a') + ring(wsets.pull, 16, 'Trekken', '#7c7cff') + ring(wsets.legs, 22, 'Benen', '#2fbf9b') + ring(wsets.core, 8, 'Core', '#f4a300') + '</div></div>';
  h += '<button class="btn alt full" data-a="backdate">+ Eerdere training toevoegen</button>';
  return h;
}
var focusSel = 'pat', pending = null;
function vLog() {
  var W = nowSorted(), h = '';
  if (!W.length) return '<div class="card"><h2>Logboek</h2><div class="muted">Nog geen trainingen. Start een training, of importeer je oude export onder Meer.</div></div>';
  W.slice(0, openLog).forEach(function (w) {
    h += '<button class="card logc row" data-a="wdetail" data-id="' + w.id + '">' + (w.items && w.items[0] ? thumb(w.items[0].x, 1) : '') + '<div class="grow"><b>' + esc(w.name || 'Training') + '</b><div class="muted">' + fmtDate(w.t0) + '</div></div><div class="logn"><b>' + (w.cd ? '🏃' : setsOf(w)) + '</b><span class="muted">' + (w.cd ? 'loopband' : 'sets') + '</span></div><div class="logn"><b>' + Math.round(((w.t1 || w.t0) - w.t0) / 60000) + '</b><span class="muted">min</span></div></button>';
  });
  if (W.length > openLog) h += '<button class="btn alt full" data-a="morelog">Oudere trainingen tonen (' + (W.length - openLog) + ')</button>';
  return h;
}
function vProg() {
  var W = nowSorted(), h = '', now = Date.now();
  if (!W.length) return '<div class="card"><h2>Voortgang</h2><div class="muted">Zodra je trainingen hebt gelogd of geïmporteerd, zie je hier je progressie.</div></div>';
  /* krachtniveau */
  SDET = {}; var sc = strengthScores(now, SDET), prev = strengthScores(now - 90 * DAY);
  h += '<div class="card"><h2>Krachtniveau per spiergroep</h2>';
  if (!sc) h += '<div class="muted">Vul je lichaamsgewicht in onder Meer, dan reken ik je krachtniveau uit.</div>';
  else {
    var vals = Object.keys(sc).map(function (m) { return sc[m]; }), avg = Math.round(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length);
    var pv = prev ? Object.keys(prev).map(function (m) { return prev[m]; }) : [], pavg = pv.length ? Math.round(pv.reduce(function (a, b) { return a + b; }, 0) / pv.length) : 0;
    h += '<div class="row sp"><div><div class="big">' + avg + '</div><div class="muted">' + levelName(avg) + (pavg ? ' · ' + (avg - pavg >= 0 ? '+' : '') + (avg - pavg) + ' t.o.v. 3 maanden geleden' : '') + '</div></div></div>';
    MORD.slice().sort(function (a, b) { return (sc[b] || 0) - (sc[a] || 0); }).forEach(function (m) {
      if (sc[m] == null) return;
      var d = prev && prev[m] != null ? sc[m] - prev[m] : null;
      h += '<button class="nut nutb" data-a="sdet" data-m="' + m + '"><span>' + MUS[m] + '</span><div class="bar"><i style="width:' + Math.min(100, sc[m]) + '%"></i></div><span>' + sc[m] + (d ? ' <small class="' + (d > 0 ? 'up' : 'dn') + '">' + (d > 0 ? '+' : '') + d + '</small>' : '') + '</span></button>';
    });
    h += '<div class="muted" style="margin-top:8px">Gemiddelde van je 3 beste oefeningen per spier (4 maanden), tegenover lichaamsgewicht' + (S.profile.age && S.profile.sex ? '' : '. Vul leeftijd en geslacht in onder Meer') + '. 60 = gevorderd, 100 = topniveau.</div>';
  }
  h += '</div>';
  var tp = [], mo; for (mo = 12; mo >= 0; mo--) { var at = now - mo * 30 * DAY, sc2 = strengthScores(at); if (sc2) { var vv = Object.keys(sc2).map(function (m) { return sc2[m]; }); tp.push({ x: at, y: vv.reduce(function (a, b) { return a + b; }, 0) / vv.length }); } }
  var wk = Object.keys(S.waist).map(function (t) { return { x: +t, y: S.waist[t] }; }).sort(function (a, b) { return a.x - b.x; });
  h += '<div class="card"><h2>Kracht en taille</h2><div class="muted">Krachtniveau (gemiddeld)</div>' + lineChart(tp) + '<div class="muted" style="margin-top:10px">Taille (cm)' + (wk.length ? ', laatste ' + fmt(wk[wk.length - 1].y, 1) : '') + (wk.length && S.profile.height > 100 ? ' · taille/lengte ' + fmt(wk[wk.length - 1].y / S.profile.height, 2) + ' (onder 0,5 is gezond)' : '') + '</div>' + lineChart(wk) + '<div class="row" style="margin-top:8px"><input id="wcm" class="inp grow" inputmode="decimal" placeholder="cm"><button class="btn" data-a="waistadd">Opslaan</button></div></div>';
  /* wat je vooral doet */
  var since = now - 90 * DAY, recent = W.filter(function (w) { return w.t0 > since; }), cnt = {}, mset = {}, tot = 0;
  var ycnt = {}; W.filter(function (w) { return w.t0 > now - 365 * DAY; }).forEach(function (w) { (w.items || []).forEach(function (it) { ycnt[it.x] = (ycnt[it.x] || 0) + 1; }); });
  recent.forEach(function (w) { (w.items || []).forEach(function (it) { var n = workSets(it).length, e = getEx(it.x); cnt[it.x] = (cnt[it.x] || 0) + 1; e.p.forEach(function (m) { mset[m] = (mset[m] || 0) + n; tot += n; }); }); });
  h += '<div class="card"><h2>Wat je vooral doet</h2><div class="muted">' + W.length + ' trainingen gelogd, ' + fmt(recent.length / (90 / 7), 1) + ' per week de laatste 3 maanden.</div>';
  var tops = Object.keys(ycnt).sort(function (a, b) { return ycnt[b] - ycnt[a]; }).slice(0, 8);
  h += '<h3>Favoriete oefeningen (laatste jaar)</h3>' + tops.map(function (x) { return '<div class="row sp li"><span>' + esc(getEx(x).nl) + '</span><span class="muted">' + ycnt[x] + '×</span></div>'; }).join('');
  h += '<h3>Sets per spiergroep (laatste 3 maanden)</h3>';
  var mx = Math.max.apply(null, MORD.map(function (m) { return mset[m] || 0; }).concat([1]));
  MORD.slice().sort(function (a, b) { return (mset[b] || 0) - (mset[a] || 0); }).forEach(function (m) { h += '<div class="nut"><span>' + MUS[m] + '</span><div class="bar"><i style="width:' + Math.round((mset[m] || 0) / mx * 100) + '%"></i></div><span>' + (mset[m] || 0) + '</span></div>'; });
  h += '</div>';
  /* trainingen per week */
  var wks = [], base = weekStart(now), i;
  for (i = 11; i >= 0; i--) wks.push(base - i * 7 * DAY);
  var tw = wks.map(function (s) { return W.filter(function (w) { return w.t0 >= s && w.t0 < s + 7 * DAY; }).length; });
  h += '<div class="card"><h2>Trainingen per week</h2>' + barChart(tw, wks.map(function (s, i) { return i % 3 === 0 ? new Date(s).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' }) : ''; })) + '</div>';
  /* oefening */
  var withH = Object.keys(ycnt).sort(function (a, b) { return ycnt[b] - ycnt[a]; });
  if (withH.length) {
    if (!progEx || !HX || !hist(progEx).length) progEx = withH[0];
    var pts = hist(progEx).slice().reverse().map(function (hh) { return { x: hh.t, y: bestE(hh.sets) }; }).filter(function (p) { return p.y > 0; });
    var e = getEx(progEx), best = pts.length ? Math.max.apply(null, pts.map(function (p) { return p.y; })) : 0;
    h += '<div class="card"><h2>Progressie per oefening</h2><select id="progEx" class="inp">' + withH.map(function (x) { return '<option value="' + x + '"' + (x === progEx ? ' selected' : '') + '>' + esc(getEx(x).nl) + '</option>'; }).join('') + '</select>';
    h += '<div class="muted" style="margin:8px 0 4px">Geschatte 1RM (kg)' + (e.eq.indexOf('db') > -1 ? ', per dumbbell' : '') + '. Beste: ' + fmt(best, 1) + ' kg.</div>' + (e.k === 'b' || e.k === 's' ? '<div class="muted">Bij lichaamsgewicht-oefeningen is dit alleen een grove indicatie.</div>' : '') + lineChart(pts) + '</div>';
  }
  /* sterkste vooruitgang */
  var gains = [];
  Object.keys(ycnt).forEach(function (x) {
    var hs = hist(x).slice().reverse(), e = getEx(x); if (hs.length < 8 || e.k !== 'w') return;
    var a = Math.max.apply(null, hs.slice(0, 3).map(function (q) { return bestE(q.sets); })), b = Math.max.apply(null, hs.slice(-3).map(function (q) { return bestE(q.sets); }));
    if (a > 0 && hs[hs.length - 1].t > now - 120 * DAY) gains.push([x, a, b, (b - a) / a]);
  });
  gains.sort(function (a, b) { return b[3] - a[3]; });
  if (gains.length) h += '<div class="card"><h2>Grootste vooruitgang</h2><div class="muted">Eerste drie keer tegenover de laatste drie keer, geschatte 1RM.</div>' + gains.slice(0, 6).map(function (g) { return '<div class="row sp li"><span>' + esc(getEx(g[0]).nl) + '</span><span class="muted">' + fmt(g[1]) + ' → <b>' + fmt(g[2]) + ' kg</b> (' + (g[3] > 0 ? '+' : '') + fmt(g[3] * 100) + '%)</span></div>'; }).join('') + '</div>';
  /* gewicht */
  h += '<div class="card"><h2>Lichaamsgewicht</h2>' + lineChart(S.body.map(function (b) { return { x: b.t, y: b.kg }; })) + '<div class="row" style="margin-top:8px"><input id="bkg" class="inp grow" inputmode="decimal" placeholder="kg"><button class="btn" data-a="bodyadd">Opslaan</button></div></div>';
  return h;
}
function vMore() {
  var P = S.profile, h = '';
  h += '<div class="card"><h2>Jij</h2><label class="lbl">Lichaamsgewicht (kg)</label><input id="pkg" class="inp" inputmode="decimal" value="' + (bodyKg() || '') + '" data-a-change="pkg"><div class="row"><div class="grow"><label class="lbl">Leeftijd</label><input id="page" class="inp" inputmode="numeric" value="' + (P.age || '') + '"></div><div class="grow"><label class="lbl">Lengte (cm)</label><input id="phgt" class="inp" inputmode="numeric" value="' + (P.height || '') + '"></div></div><label class="lbl">Geslacht (voor krachtnormen)</label><div class="chips">' + [['v', 'Vrouw'], ['m', 'Man']].map(function (x) { return '<button class="chip' + ((P.sex || 'v') === x[0] ? ' on' : '') + '" data-a="sex" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
    '<label class="lbl">Doel</label>' + Object.keys(GOALS).map(function (g) { return '<button class="opt' + (P.goal === g ? ' on' : '') + '" data-a="goal" data-v="' + g + '"><b>' + GOALS[g][0] + '</b><span>' + GOALS[g][1] + '</span></button>'; }).join('') +
    '<label class="lbl">Trainingen per week</label><div class="chips">' + [2, 3, 4, 5, 6].map(function (n) { return '<button class="chip' + ((P.week || 3) === n ? ' on' : '') + '" data-a="week" data-v="' + n + '">' + n + '</button>'; }).join('') + '</div><label class="lbl">Ervaring</label><div class="chips">' + [['nw', 'Beginner'], ['mid', 'Gemiddeld'], ['adv', 'Ervaren']].map(function (x) { return '<button class="chip' + (P.exp === x[0] ? ' on' : '') + '" data-a="exp" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div></div>';
  h += '<div class="card"><h2>Materiaal</h2><div class="chips">' + PRESETS.map(function (p, i) { return '<button class="chip" data-a="preset" data-v="' + i + '">' + p[0] + '</button>'; }).join('') + '</div>' +
    EQALL.map(function (q) { return '<label class="chk"><input type="checkbox" data-a="eq" data-v="' + q + '"' + (P.equip.indexOf(q) > -1 || q === 'lg' ? ' checked' : '') + (q === 'lg' ? ' disabled' : '') + '> ' + EQ[q] + '</label>'; }).join('') + '</div>';
  var nfav = Object.keys(S.fav).length, nh = Object.keys(S.hide).length;
  h += '<div class="card"><h2>Oefeningen</h2><div class="muted">★ komt vaker voor in je voorstel.</div><button class="btn alt full" style="margin-top:10px" data-a="manage">Favorieten en verborgen (' + nfav + ' / ' + nh + ')</button><button class="btn alt full" style="margin-top:8px" data-a="newex">Eigen oefening toevoegen</button></div>';
  h += '<div class="card"><h2>Oude trainingen importeren</h2><div class="muted">Kies een .csv-export (kolommen Date, Exercise, Reps, Weight(kg)). Dubbel importeren kan geen kwaad.</div><input type="file" id="impf" accept=".csv,text/csv,text/plain" hidden><button class="btn full" style="margin-top:10px" data-a="import">Kies bestand</button></div>';
  h += '<div class="card"><h2>Smith machine</h2><div class="muted">Vul alleen de schijven in; Setje telt de stang van ' + BARKG + ' kg er zelf bij op voor opslag, score en voorstellen.</div><button class="btn ' + (S.profile.bar ? '' : 'alt ') + 'full" style="margin-top:10px" data-a="bartog">' + (S.profile.bar ? 'Stang tellen we mee: aan' : 'Stang tellen we mee: uit') + '</button></div>' +
    '<div class="card"><h2>Exporteren voor analyse</h2><div class="muted">Kies een periode en exporteer je trainingen als CSV of samenvatting.</div><button class="btn alt full" style="margin-top:10px" data-a="exportsheet">Exporteren</button></div><div class="card"><h2>Back-up</h2><div class="muted">Alles staat alleen op dit toestel. Maak af en toe een back-up.</div><div class="row" style="margin-top:10px"><button class="btn alt grow" data-a="export">Back-up maken</button><button class="btn alt grow" data-a="restore">Terugzetten</button></div><input type="file" id="resf" accept=".json,application/json" hidden></div>';
  h += '<div class="card"><h2>App bijwerken</h2><div class="muted">Versie ' + VER + '. Mis je een nieuwe functie? Tik hieronder. Je gegevens blijven bewaard.</div><button class="btn alt full" style="margin-top:10px" data-a="refresh">Nu bijwerken</button></div>';
  h += '<div class="card"><h2>Over Setje</h2><div class="muted">Setje is een eigen app, niet gemaakt door of verbonden met andere trainingsapps. Geen account, geen advertenties, geen tracking; niets verlaat je telefoon. Krachtniveau en hersteltijd zijn schattingen en geen medisch advies. Stop bij pijn.</div></div>';
  return h;
}

/* ---------- sheet ---------- */
function openSheet(html) { var s = $('sheet'); s.innerHTML = '<div class="sh-in"><button class="x" data-a="closesheet" aria-label="Sluiten">✕</button>' + html + '</div>'; s.hidden = false; s.scrollTop = 0; }
function closeSheet() { $('sheet').hidden = true; $('sheet').innerHTML = ''; pickCb = null; }
function wdetail(id) {
  var w = S.wk.filter(function (x) { return x.id === id; })[0]; if (!w) return;
  var h = '<h2>' + esc(w.name || 'Training') + '</h2><div class="muted">' + fmtDate(w.t0, 1) + ' · ' + Math.round(((w.t1 || w.t0) - w.t0) / 60000) + ' min · ca. ' + kcalOf(w) + ' kcal' + (w.rpe ? ' · ' + RATES[w.rpe - 1][0] : '') + (w.cardio && !w.cd ? ' · ' + w.cardio + ' min cardio' : '') + '</div>';
  (w.items || []).forEach(function (it) {
    h += '<div class="card"><b>' + esc(getEx(it.x).nl) + '</b>' + it.sets.map(function (s, i) { return '<div class="row sp li' + (s.u ? ' wu' : '') + '"><span>' + (s.u ? 'warming-up' : 'Set ' + (i + 1)) + '</span><span>' + (getEx(it.x).k === 's' ? s.r + ' sec' : (s.w ? fmtW(shW(it.x, s.w)) + ' kg × ' : '') + s.r) + '</span></div>'; }).join('') + '</div>';
  });
  h += '<div class="row">' + (w.cd ? '' : '<button class="btn alt grow" data-a="redo" data-id="' + id + '">Opnieuw doen</button>') + '<button class="btn bad grow" data-a="wdel" data-id="' + id + '">Verwijderen</button></div>';
  openSheet(h);
}
var pickCb = null;
function pickSheet(cb, opts) {
  opts = opts || {}; pickCb = cb; pickState = { q: '', m: opts.muscle || '', all: !!opts.all, ids: opts.ids };
  drawPick();
}
var pickState = {};
function drawPick() {
  var P = S.profile, eqSet = P.equip.slice(); if (eqSet.indexOf('lg') < 0) eqSet.push('lg');
  var list = Object.keys(EX).map(function (k) { return EX[k]; }).filter(function (e) {
    if (pickState.q) { var hay = (e.nl + ' ' + e.en).toLowerCase(); if (!pickState.q.toLowerCase().split(/\s+/).filter(Boolean).every(function (tk) { return hay.indexOf(tk.length > 4 ? tk.slice(0, 4) : tk) > -1; })) return false; }
    if (pickState.m && e.p.indexOf(pickState.m) < 0) return false;
    if (!pickState.all && !e.eq.every(function (q) { return eqSet.indexOf(q) > -1; })) return false;
    return true;
  }).sort(function (a, b) { return usage(b.id, 365) - usage(a.id, 365) || a.nl.localeCompare(b.nl); }).slice(0, 80);
  var h = '<h2>Kies een oefening</h2><input id="pq" class="inp" placeholder="Zoeken" value="' + esc(pickState.q) + '"><div class="chips">' + [['', 'Alle']].concat(MORD.map(function (m) { return [m, MUS[m]]; })).map(function (m) { return '<button class="chip' + (pickState.m === m[0] ? ' on' : '') + '" data-a="pm" data-v="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div>' +
    '<label class="chk"><input type="checkbox" id="pall"' + (pickState.all ? ' checked' : '') + '> Ook oefeningen met materiaal dat ik niet heb</label><div id="plist">' +
    list.map(function (e) { return '<button class="li pk" data-a="pick" data-v="' + e.id + '"><b>' + esc(e.nl) + '</b><span class="muted">' + mchips(e.p) + '</span></button>'; }).join('') + (list.length ? '' : '<div class="muted">Niets gevonden.</div>') + '</div>';
  var s = $('sheet'), had = !s.hidden && $('pq'); openSheet(h);
  if (had) { var q = $('pq'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
}
function newExSheet() {
  openSheet('<h2>Eigen oefening</h2><label class="lbl">Naam</label><input id="nn" class="inp"><label class="lbl">Hoofdspier</label><select id="nm" class="inp">' + MORD.map(function (m) { return '<option value="' + m + '">' + MUS[m] + '</option>'; }).join('') + '</select><label class="lbl">Materiaal</label><select id="ne" class="inp">' + EQALL.map(function (q) { return '<option value="' + q + '">' + EQ[q] + '</option>'; }).join('') + '</select><label class="lbl">Soort</label><select id="nk" class="inp"><option value="w">Met gewicht</option><option value="b">Lichaamsgewicht (herhalingen)</option><option value="s">Tijd (seconden)</option></select><button class="btn full" style="margin-top:12px" data-a="newexsave">Opslaan</button>');
}
function manageSheet() {
  var f = Object.keys(S.fav), hd = Object.keys(S.hide);
  function rows(arr, key) { return arr.length ? arr.map(function (x) { return '<div class="row sp li"><span>' + esc(getEx(x).nl) + '</span><button class="btn alt sm" data-a="unmark" data-k="' + key + '" data-v="' + x + '">Weghalen</button></div>'; }).join('') : '<div class="muted">Nog geen.</div>'; }
  openSheet('<h2>Favorieten</h2>' + rows(f, 'fav') + '<h2 style="margin-top:16px">Verborgen</h2>' + rows(hd, 'hide'));
}

/* ---------- training in uitvoering ---------- */

var WU_BASE = [['Walking pad, 5 km/u op 8–10% helling', '3–4 min', 'Lichaamstemperatuur omhoog'], ["World's greatest stretch", '4 per kant', 'Heupen, hamstrings, borstwervel'], ['90/90 heupwissel (zittend)', '8 totaal', 'Heupen draaien'], ['Band pull-aparts', '15', 'Schouderbladen en achterkant schouder'], ['Glute bridge met 2 sec pauze', '10', 'Bilspieren aanzetten']];
var WU_DAY = {
  squat: [['Diepe squat-hold met dumbbell voor je borst', '2×20 sec', 'Enkels en heupen open voor de squat'], ['Scapula pull-ups aan de stang', '8', 'Schouders klaar voor de chin-ups']],
  hinge: [['Hip hinge met bezemsteel langs je rug', '10', 'Rugpositie inslijpen'], ['Push-ups, rustig', '8', 'Schouders en borst warm']],
  lunge: [['Half-kneeling heupbuigerstretch, actief', '5×5 sec per kant', 'Ruimte voor de Bulgarians'], ['Band dislocates', '10', 'Schouders vrij voor boven je hoofd drukken']]
};
var WU_POWER = ['Powerblok: squat jumps of pogo hops', '', 'Explosief aanzetten voor de compounds'];
function wuList(A) {
  var l = WU_BASE.slice(), first = A.items[0], pat = first ? patOf(getEx(first.x)) : '';
  if (WU_DAY[pat]) l = l.concat(WU_DAY[pat]);
  return l.concat([WU_POWER]);
}
function addRamp(A) {
  if (A.back) return; var cs = 0;
  A.items.forEach(function (it) {
    if (cs >= 2) return; var e = getEx(it.x); if (e.t !== 'c' || e.k !== 'w' || it.g) return;
    var w = num(it.sets[0] && it.sets[0].w); cs++; if (!(w >= 20)) return;
    var ramp = cs === 1 ? [[0.4, 8], [0.6, 5], [0.8, 3]] : [[0.6, 5]];
    var pre = ramp.map(function (r) { return { w: r05(w * r[0]), r: r[1], u: 1, done: false }; }).filter(function (x) { return x.w >= 8; });
    it.sets = pre.concat(it.sets);
  });
}
function wuCard(A) {
  if (A.back || !A.items.length) return '';
  var l = wuList(A), done = l.filter(function (x, i) { return A.wu && A.wu[i]; }).length, anyDone = A.items.some(function (it) { return it.sets.some(function (s) { return s.done; }); }), open = A.wuOpen === undefined ? !anyDone : A.wuOpen;
  var h = '<div class="card"><button class="wuh" data-a="wutog"><b>🔥 Warming-up</b><span class="muted">' + done + '/' + l.length + ' · ±9 min ' + (open ? '▾' : '▸') + '</span></button>';
  if (open) {
    l.forEach(function (x, i) { h += '<label class="chk wur"><input type="checkbox" data-a="wuchk" data-v="' + i + '"' + (A.wu && A.wu[i] ? ' checked' : '') + '><span><b>' + esc(x[0]) + '</b>' + (x[1] ? ' · ' + esc(x[1]) : '') + '<br><span class="muted">' + esc(x[2]) + '</span></span></label>'; });
    h += '<div class="muted" style="margin-top:6px">Daarna de opbouwsets (W) bij je compounds. Sla die nooit over.</div>';
  }
  return h + '</div>';
}
function startActive(gen, t0) {
  S.active = { id: uid(), t0: t0 || Date.now(), name: gen.name || 'Training', back: t0 ? 1 : 0, items: gen.items.map(function (it) { var o = { x: it.x, sets: it.sets.map(function (s) { return { w: s.w, r: s.r, done: false }; }) }; if (it.g) o.g = it.g; if (it.t) o.t = it.t; return o; }) };
  if (deloadOn()) S.active.items.forEach(function (it) { if (it.sets.length > 2) it.sets.pop(); });
  S.active.items.forEach(function (it, i) { if (it.g) syncRounds(S.active.items, i); });
  addRamp(S.active);
  save(); openWk();
}
function openWk() { $('wk').hidden = false; document.body.classList.add('lock'); renderWk(); keepAwake(); }
function closeWk() { $('wk').hidden = true; document.body.classList.remove('lock'); if (wake) { try { wake.release(); } catch (e) {} wake = null; } render(); }
function keepAwake() { if (navigator.wakeLock && !wake) navigator.wakeLock.request('screen').then(function (l) { wake = l; l.addEventListener('release', function () { wake = null; }); }).catch(function () {}); }
function prevSetText(x, i) {
  var hs = hist(x)[0]; if (!hs) return '–'; var ws = workOnly(hs.sets, getEx(x)), s = ws[Math.min(i, ws.length - 1)]; if (!s) return '–';
  return getEx(x).k === 's' ? s.r + ' s' : (s.w ? fmtW(shW(x, s.w)) + '×' : '') + s.r;
}
function grpRun(items, i) {
  var g = items[i].g; if (!g) return [i]; var a = i, b = i;
  while (a > 0 && items[a - 1].g === g) a--; while (b < items.length - 1 && items[b + 1].g === g) b++;
  var r = []; for (var k = a; k <= b; k++) r.push(k); return r.length > 1 ? r : [i];
}
function syncRounds(items, i) { var run = grpRun(items, i), mx = 0; run.forEach(function (k) { mx = Math.max(mx, items[k].sets.length); }); run.forEach(function (k) { var L = items[k].sets; while (L.length < mx) { var l = L[L.length - 1] || { w: '', r: 10 }; L.push({ w: l.w, r: l.r, done: false }); } }); }
function renderWk() {
  var A = S.active, el = $('wk'); if (!A) { closeWk(); return; }
  var keep = el.querySelector('.wk-body') ? el.querySelector('.wk-body').scrollTop : 0;
  var h = '<div class="wk-top"><button class="wbtn" data-a="wmenu" aria-label="Menu">⋯</button><div class="grow"><b>' + esc(A.name) + '</b><div class="muted" id="wel"></div></div><button class="btn acc sm" data-a="wfinish">Afronden</button></div><div class="wk-body">' + wuCard(A);
  A.items.forEach(function (it, i) {
    var run = grpRun(A.items, i), first = run.length > 1 && run[0] === i, last = run.length > 1 && run[run.length - 1] === i;
    if (first) h += '<div class="grp"><div class="grph">⚡ ' + (run.length > 2 ? 'Circuit' : 'Superset') + ' · ' + A.items[i].sets.length + ' rondes<span class="muted"> · rust na elke ronde</span></div>';
    var e = getEx(it.x), P = plan(e, it.t), unit = e.k === 's' ? 'sec' : (e.k === 'b' ? '+kg' : (e.eq.indexOf('sm') > -1 || e.eq.indexOf('bb') > -1 ? 'kg totaal' : 'kg')) + (e.eq.indexOf('db') > -1 && e.k === 'w' ? '/hand' : '');
    h += '<div class="card ex"><div class="row sp"><div class="row">' + thumb(it.x, 1) + '<div><b>' + esc(e.nl) + '</b><div class="muted">' + P.sets + ' × ' + P.lo + (P.hi > P.lo ? '–' + P.hi : '') + (e.k === 's' ? ' sec' : '') + (P.side ? ' ' + P.side : '') + (S.pin && S.pin[it.x] ? ' · 📌' : '') + '</div></div></div><div class="row"><button class="wbtn' + (S.fav[it.x] ? ' on' : '') + '" data-a="fav" data-x="' + it.x + '" aria-label="Favoriet">★</button><button class="wbtn" data-a="exmenu" data-i="' + i + '" aria-label="Meer">⋯</button></div></div>';
    h += (hist(it.x).length ? '' : '<div class="muted hint">' + esc(suggestNote(it.x)) + '</div>') + '<div class="sr hd"><span>Set</span><span>Vorige</span><span>' + unit + '</span><span>' + (e.k === 's' ? 'sec' : 'reps') + '</span><span></span></div>';
    it.sets.forEach(function (s, j) {
      h += '<div class="sr' + (s.done ? ' done' : '') + (s.u ? ' wu' : '') + '"><span>' + (s.u ? 'W' : (s.pr ? '🏆' : (j + 1))) + '</span><span class="muted">' + esc(prevSetText(it.x, j)) + '</span>' +
        (e.k === 's' ? '<span></span>' : '<input class="inp" inputmode="decimal" data-i="' + i + '" data-j="' + j + '" data-f="w" value="' + (s.w === '' || s.w == null ? '' : fmtW(shW(it.x, s.w))) + '" aria-label="Gewicht">') +
        '<input class="inp" inputmode="numeric" data-i="' + i + '" data-j="' + j + '" data-f="r" value="' + (s.r || '') + '" aria-label="Herhalingen"><button class="ck' + (s.done ? ' on' : '') + '" data-a="chk" data-i="' + i + '" data-j="' + j + '" aria-label="Klaar">✓</button></div>';
    });
    h += '<div class="row" style="margin-top:6px"><button class="btn alt sm grow" data-a="addset" data-i="' + i + '">+ Set</button>' + (e.k === 'w' ? '<button class="btn alt sm grow" data-a="addwu" data-i="' + i + '">🔥 +W</button>' + (it.sets.some(function (q) { return q.u; }) ? '<button class="btn alt sm" data-a="delwu" data-i="' + i + '" aria-label="Warming-up set weg">−W</button>' : '') : '') + (it.sets.length > 1 ? '<button class="btn alt sm grow" data-a="delset" data-i="' + i + '">− Set</button>' : '') + '</div>' + (i > 0 && !(it.g && it.g === A.items[i - 1].g) ? '<button class="btn alt sm full" style="margin-top:6px" data-a="link" data-i="' + i + '">⚡ Superset met vorige</button>' : '') + '</div>';
    if (last) h += '</div>';
  });
  h += '<button class="btn alt full" data-a="addex">+ Oefening toevoegen</button><div style="height:110px"></div></div><div class="rest" id="rest" hidden></div>';
  el.innerHTML = h; var b = el.querySelector('.wk-body'); b.scrollTop = keep; tick();
}
function tick() {
  var A = S.active, el = $('wel'); if (el && A) el.textContent = A.back ? 'Eerdere training' : 'Duur ' + fmtDur((Date.now() - A.t0) / 1000);
  var r = $('rest'); if (!r) return;
  if (S.rest && S.rest.end > Date.now() - 1500) {
    var left = (S.rest.end - Date.now()) / 1000; r.hidden = false;
    if (left <= 0) { if (!S.rest.fired) { S.rest.fired = 1; beep(); } r.classList.add('go'); r.innerHTML = '<b>Rust voorbij – volgende set!</b><button class="btn sm alt" data-a="rskip">OK</button>'; }
    else { r.classList.remove('go'); r.innerHTML = '<b>Rust ' + fmtDur(left) + '</b><div class="bar"><i style="width:' + Math.round(left / S.rest.total * 100) + '%"></i></div><button class="btn sm alt" data-a="radd">+15 s</button><button class="btn sm alt" data-a="rskip">Sla over</button>'; }
  } else r.hidden = true;
}
var hapEl = null;
function haptic(n) {
  try {
    if (!hapEl) {
      var lb = document.createElement('label'); lb.setAttribute('aria-hidden', 'true'); lb.style.cssText = 'position:fixed;left:-100px;top:-100px;opacity:0;pointer-events:none';
      var cb = document.createElement('input'); cb.type = 'checkbox'; cb.setAttribute('switch', ''); lb.appendChild(cb); document.body.appendChild(lb); hapEl = lb;
    }
    var k = 0; (function go() { if (k++ >= (n || 1)) return; hapEl.click(); setTimeout(go, 90); })();
  } catch (e) {}
  try { if (navigator.vibrate) navigator.vibrate(n > 1 ? [60, 60, 60] : 40); } catch (e) {}
}
var beepEl = null, beepReady = false;
function makeBeepEl() {
  try {
    var sr = 22050, n = Math.floor(sr * 1.1), buf = new Uint8Array(44 + n * 2), dv = new DataView(buf.buffer);
    function ws(o, t) { for (var i = 0; i < t.length; i++) buf[o + i] = t.charCodeAt(i); }
    ws(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); ws(8, 'WAVE'); ws(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); ws(36, 'data'); dv.setUint32(40, n * 2, true);
    for (var i = 0; i < n; i++) { var t = i / sr, ph = t % 0.36, on = ph < 0.2 && t < 1.05, env = on ? Math.min(1, ph / 0.01) * Math.min(1, (0.2 - ph) / 0.02) : 0; dv.setInt16(44 + i * 2, Math.round(Math.sin(2 * Math.PI * 988 * t) * 0.6 * env * 32767), true); }
    var bin = ''; for (var k = 0; k < buf.length; k++) bin += String.fromCharCode(buf[k]);
    beepEl = new Audio('data:audio/wav;base64,' + btoa(bin)); beepEl.preload = 'auto'; beepEl.volume = 1;
  } catch (e) { beepEl = null; }
}
function unlockBeep() {
  if (!beepEl) makeBeepEl(); if (!beepEl || beepReady) return;
  try { beepEl.muted = true; var pr = beepEl.play(); var done = function () { try { beepEl.pause(); beepEl.currentTime = 0; beepEl.muted = false; beepReady = true; } catch (e) {} }; if (pr && pr.then) pr.then(done).catch(function () { beepEl.muted = false; }); else done(); } catch (e) {}
}
function beep() {
  try { if (beepEl) { beepEl.muted = false; beepEl.currentTime = 0; var pr = beepEl.play(); if (pr && pr.catch) pr.catch(function () {}); } } catch (e) {}
  try { if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)(); var o = audio.createOscillator(), g = audio.createGain(); o.connect(g); g.connect(audio.destination); o.frequency.value = 988; g.gain.value = 0.15; o.start(); o.stop(audio.currentTime + 0.25); } catch (e) {}
  haptic(3);
}
function recordPop(name, now, before) {
  var d = document.createElement('div'); d.className = 'pop'; d.innerHTML = '<div class="trophy">🏆</div><b>Nieuw record!</b><span>' + esc(name) + '</span><span class="muted">' + fmt(now, 1) + ' kg geschat 1RM (was ' + fmt(before, 1) + ')</span>';
  document.body.appendChild(d); haptic(3);
  setTimeout(function () { d.classList.add('out'); }, 2600); setTimeout(function () { d.remove(); }, 3100);
}
function startRest(sec) { unlockBeep(); haptic(1); S.rest = { end: Date.now() + sec * 1000, total: sec }; try { if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); } catch (e) {} tick(); }
var RATES = [['😌', 'Licht'], ['🙂', 'Goed'], ['😤', 'Pittig'], ['🥵', 'Zwaar'], ['💀', 'Kapot']], rateV = 0;
function finishSheet() {
  var A = S.active, done = 0; A.items.forEach(function (it) { done += it.sets.filter(function (s) { return s.done; }).length; });
  if (!done) { openSheet('<h2>Nog niets afgevinkt</h2><div class="muted">Vink je sets af met ✓ voordat je afrondt, of gooi de training weg.</div><button class="btn bad full" style="margin-top:12px" data-a="wdiscard">Training weggooien</button>'); return; }
  var mins = A.back ? Math.max(20, Math.round(done * 2.5)) : Math.max(1, Math.round((Date.now() - A.t0) / 60000));
  rateV = 0; openSheet('<h2>Training afronden</h2><div class="muted">' + done + ' sets afgevinkt.</div><label class="lbl">Hoe zwaar voelde het?</label><div class="rates">' + RATES.map(function (r, i) { return '<button data-a="rate" data-v="' + (i + 1) + '"><span>' + r[0] + '</span><small>' + r[1] + '</small></button>'; }).join('') + '</div><label class="lbl">Duur (minuten)</label><input id="fmin" class="inp" inputmode="numeric" value="' + mins + '"><label class="lbl">Notitie (optioneel)</label><input id="fnote" class="inp"><button class="btn full" style="margin-top:12px" data-a="wsave">Opslaan</button><button class="btn alt full" style="margin-top:8px" data-a="closesheet">Terug naar training</button>');
}
function saveWorkout() {
  var A = S.active, mins = Math.max(1, num($('fmin').value)), items = [], recs = [];
  A.items.forEach(function (it) {
    var sets = it.sets.filter(function (s) { return s.done && s.r > 0; }).map(function (s) { var o = { w: num(s.w), r: num(s.r) }; if (s.u) o.u = 1; return o; });
    if (sets.length) { var before = Math.max.apply(null, [0].concat(hist(it.x).map(function (q) { return bestE(q.sets); }))), now = bestE(sets); if (before > 0 && now > before * 1.005 && getEx(it.x).k === 'w') recs.push(getEx(it.x).nl + ': ' + fmt(now, 1) + ' kg (was ' + fmt(before, 1) + ')'); var oi = { x: it.x, sets: sets }; if (it.g) oi.g = it.g; items.push(oi); }
  });
  var w = { id: A.id, t0: A.t0, t1: A.t0 + mins * 60000, name: A.name, items: items, note: $('fnote').value.trim() }; if (rateV) w.rpe = rateV;
  S.wk.push(w); S.active = null; S.rest = null; invalidate(); save();
  var kc = kcalOf(w), txt = 'Krachttraining, ' + mins + ' min, ca. ' + kc + ' kcal';
  closeWk();
  openSheet('<h2>Klaar! 💪</h2><div class="muted">' + setsOf(w) + ' sets · ' + fmt(volumeOf(w)) + ' kg volume · ca. ' + kc + ' kcal</div>' + (recs.length ? '<div class="card hl"><b>Nieuwe records</b>' + recs.map(function (r) { return '<div>🏆 ' + esc(r) + '</div>'; }).join('') + '<div class="muted">Geschatte 1RM.</div></div>' : '') +
    '<div class="card"><b>Voor Bordje</b><div class="muted">Bordje deelt geen gegevens met Setje. Vul daar bij Training in: Krachttraining, ' + mins + ' min, ' + kc + ' kcal.</div></div><button class="btn full" data-a="closesheet">Sluiten</button>');
  render();
}

/* ---------- voorstel-preview ---------- */
function previewSheet() {
  var g = pending; if (!g) return;
  var h = '<h2>' + esc(g.name) + '</h2>' + (g.note ? '<div class="muted">' + esc(g.note) + '</div>' : '') + '<div class="muted">' + g.items.length + ' oefeningen · ca. ' + (S.profile.min) + ' min</div>';
  g.items.forEach(function (it) {
    var e = getEx(it.x), s = it.sets[0], P = plan(e, it.t);
    h += '<div class="li' + (it.g ? ' lkd' : '') + '"><div class="row">' + thumb(it.x, 1) + '<div><b>' + esc(e.nl) + '</b><div class="muted">' + (focusSel === 'pat' ? PATLAB[patOf(e)] : mchips(e.p)) + (it.g ? ' · ⚡' : '') + '</div></div></div><div class="muted" style="text-align:right;white-space:nowrap;padding-left:8px">' + it.sets.length + ' × ' + (s.r || P.lo) + (e.k === 's' ? ' sec' : '') + (s.w ? '<br>' + fmtW(s.w) + ' kg' : '') + '</div></div>';
  });
  h += '<div class="row" style="margin-top:12px"><button class="btn alt grow" data-a="regen">Andere mix</button><button class="btn grow" data-a="gostart">Start</button></div>';
  openSheet(h);
}
function setupSheet() {
  var P = S.profile;
  openSheet('<h2>Welkom bij Setje</h2><div class="muted">Een paar dingen, zodat de voorstellen kloppen. Alles kun je later aanpassen onder Meer.</div><label class="lbl">Lichaamsgewicht (kg)</label><input id="skg" class="inp" inputmode="decimal" value="' + (P.kg || '') + '">' +
    '<label class="lbl">Doel</label>' + Object.keys(GOALS).map(function (g) { return '<button class="opt' + (P.goal === g ? ' on' : '') + '" data-a="sgoal" data-v="' + g + '"><b>' + GOALS[g][0] + '</b><span>' + GOALS[g][1] + '</span></button>'; }).join('') +
    '<label class="lbl">Waar train je?</label><div class="chips">' + PRESETS.map(function (p, i) { return '<button class="chip' + (JSON.stringify(P.equip.slice().sort()) === JSON.stringify(p[1].slice().sort()) ? ' on' : '') + '" data-a="spreset" data-v="' + i + '">' + p[0] + '</button>'; }).join('') + '</div>' +
    '<div class="muted" style="margin-top:10px">Heb je al een trainingsexport uit een andere app? Importeer die na dit scherm onder Meer, dan kent Setje meteen je gewichten en favorieten.</div><button class="btn full" style="margin-top:12px" data-a="ssave">Klaar</button>');
}



var SCHEMA = [
  ['A · Squat + verticale pull', [['Smith Machine Squat', 3, 6, 8], ['Chin Up', 3, 6, 10], ['Single Leg Romanian Deadlift', 3, 8, 12, 'per been'], ['Ring Push Up', 3, 8, 12], ['Pallof Press', 3, 10, 12, 'per kant'], ["Farmer's March", 3, 12, 12, 'stappen per been'], ['Single Leg Calf Raise', 2, 10, 12, 'per been']], [[2, 3], [4, 5]]],
  ['B · Hinge + horizontale push', [['Smith Machine Deadlift', 3, 6, 8], ['Dumbbell Incline Bench Press', 3, 8, 10], ['Lateral Lunge', 3, 8, 10, 'per kant'], ['Single Arm Cable Row', 3, 10, 12, 'per kant'], ['Cable Wood Chop', 3, 10, 12, 'per kant'], ['Suitcase March', 3, 10, 10, 'stappen per been']], [[2, 3], [4, 5]]],
  ['C · Lunge + verticale push', [['Dumbbell Bulgarian Split Squat', 3, 8, 10, 'per been'], ['Dumbbell Shoulder Press', 3, 8, 10], ['Ring Hamstring Curl', 3, 8, 12], ['Single Arm Lat Pulldown', 3, 10, 12, 'per kant'], ['Dead Bug', 3, 8, 10, 'per kant'], ['Half Kneeling Cable Lift', 3, 10, 12, 'per kant'], ['Single Leg Calf Raise', 2, 10, 12, 'per been']], [[2, 3], [4, 5]]]
];
function loadSchema() {
  var n = 0;
  SCHEMA.forEach(function (d) {
    if (S.routines.some(function (r) { return r.name === d[0]; })) return;
    var items = [], g = [], t = [];
    d[1].forEach(function (x, i) { var id = ALIAS[x[0].toLowerCase()]; if (!id) return; items.push(id); g.push(''); t.push([x[1], x[2], x[3], x[4] || '']); });
    d[2].forEach(function (pair) { var gid = uid(); g[pair[0]] = gid; g[pair[1]] = gid; });
    S.routines.push({ id: uid(), name: d[0], items: items, g: g, t: t }); n++;
  });
  save(); render(); toast(n ? n + ' trainingen toegevoegd' : 'Staan er al');
}

var rb = null;
function rbSheet() {
  if (!rb.g) rb.g = rb.items.map(function () { return ''; });
  if (!rb.t) rb.t = rb.items.map(function () { return null; });
  var h = '<h2>' + (rb.isNew ? 'Nieuwe training' : 'Training aanpassen') + '</h2><input id="rbn" class="inp" placeholder="Naam, bijv. Dag A" value="' + esc(rb.name) + '">';
  rb.items.forEach(function (x, i) {
    var lkd = i > 0 && rb.g[i] && rb.g[i] === rb.g[i - 1];
    h += '<div class="li' + (lkd ? ' lkd' : '') + '"><div class="row">' + thumb(x, 1) + '<b>' + esc(getEx(x).nl) + '</b></div><div class="row">' + (i > 0 ? '<button class="wbtn' + (lkd ? ' on' : '') + '" data-a="rblink" data-i="' + i + '" aria-label="Koppel aan vorige">⚡</button>' : '') + '<button class="wbtn" data-a="rbup" data-i="' + i + '" aria-label="Omhoog">↑</button><button class="wbtn" data-a="rbrm" data-i="' + i + '" aria-label="Weghalen">✕</button></div></div>';
  });
  h += '<button class="btn alt full" style="margin-top:10px" data-a="rbadd">+ Oefening</button><div class="row" style="margin-top:12px">' + (rb.isNew ? '' : '<button class="btn bad grow" data-a="rbdel">Verwijderen</button>') + '<button class="btn grow" data-a="rbsave">Opslaan</button></div>';
  openSheet(h);
}
function startRoutine(r) {
  if (S.active && !confirm('Je hebt al een training bezig. Die vervangen?')) return;
  startActive({ name: r.name, items: r.items.map(function (x, i) { var t = r.t && r.t[i] || null; return { x: x, g: (r.g && r.g[i]) || '', t: t, sets: suggest(x, plan(getEx(x), t).sets, t) }; }) });
}

var ms = null;
function muscleSheet(id) {
  var e = getEx(id); ms = { id: id, p: e.p.slice(), s: e.s.slice() };
  drawMuscles();
}
function drawMuscles() {
  var e = getEx(ms.id);
  function row(k) { return '<div class="chips">' + MORD.map(function (m) { return '<button class="chip' + (ms[k].indexOf(m) > -1 ? ' on' : '') + '" data-a="mtog" data-k="' + k + '" data-m="' + m + '">' + MUS[m] + '</button>'; }).join('') + '</div>'; }
  openSheet('<h2>' + esc(e.nl) + '</h2><label class="lbl">Hoofdspieren (wat je vooral traint)</label>' + row('p') + '<label class="lbl">Hulpspieren</label>' + row('s') + '<button class="btn full" style="margin-top:12px" data-a="msave">Opslaan</button>');
}


/* ---------- exporteren voor analyse ---------- */
var EXPP = [['4w', '4 weken', 28], ['8w', '8 weken', 56], ['3m', '3 maanden', 91], ['6m', '6 maanden', 182], ['1y', '1 jaar', 365], ['all', 'Alles', 0], ['own', 'Eigen periode', -1]], expK = '3m', expFrom = '', expTo = '';
function expRange() {
  var now = Date.now(), to = now, from = 0, p = EXPP.filter(function (x) { return x[0] === expK; })[0];
  if (p[2] > 0) from = now - p[2] * DAY; else if (p[2] < 0) { from = expFrom ? new Date(expFrom + 'T00:00:00').getTime() : 0; to = expTo ? new Date(expTo + 'T23:59:59').getTime() : now; }
  return [from, to];
}
function csvq(v) { v = String(v == null ? '' : v); return /[",\n;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
function makeCSV(from, to) {
  var rows = [['datum', 'tijd', 'training', 'oefening', 'oefening_nl', 'hoofdspieren', 'hulpspieren', 'patroon', 'set', 'opbouwset', 'gewicht_kg', 'herhalingen', 'geschatte_1rm', 'zwaarte_1_5', 'duur_min', 'notitie']];
  nowSorted().reverse().forEach(function (w) {
    if (w.t0 < from || w.t0 > to) return;
    var d = new Date(w.t0), ds = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2), ts = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    (w.items || []).forEach(function (it) {
      var e = getEx(it.x), n = 0;
      it.sets.forEach(function (st) { if (!st.u) n++; rows.push([ds, ts, w.name || '', e.en, e.nl, e.p.map(function (m) { return MUS[m]; }).join('+'), e.s.map(function (m) { return MUS[m]; }).join('+'), PATLAB[patOf(e)] || '', st.u ? '' : n, st.u ? 'ja' : 'nee', st.w, st.r, st.u || !(st.w > 0) ? '' : fmt(e1rm(st.w, st.r), 1), w.rpe || '', Math.round(((w.t1 || w.t0) - w.t0) / 60000), w.note || '']); });
    });
  });
  return rows.map(function (r) { return r.map(csvq).join(','); }).join('\n');
}
function makeSummary(from, to) {
  var W = nowSorted().reverse().filter(function (w) { return w.t0 >= from && w.t0 <= to; }), P = S.profile, L = [], fd = function (t) { return new Date(t).toLocaleDateString('nl-NL'); };
  var f0 = W.length ? W[0].t0 : from, t0 = W.length ? W[W.length - 1].t0 : to;
  L.push('# Setje: samenvatting krachttraining', '', 'Periode: ' + fd(f0) + ' t/m ' + fd(t0) + ' (' + W.length + ' trainingen)');
  L.push('Profiel: ' + (P.age ? P.age + ' jaar, ' : '') + (P.height ? P.height + ' cm, ' : '') + (bodyKg() ? fmt(bodyKg(), 1) + ' kg, ' : '') + 'doel: ' + GOALS[P.goal][0] + ', ervaring: ' + P.exp);
  L.push('Opmerking: gewichten zijn totaalgewicht (Smith/barbell inclusief 8 kg stang; import is gecorrigeerd vanaf 1 dec 2025). Dumbbells per hand. Opbouwsets staan apart en tellen niet mee in volume of 1RM. Zwaarte: 1 licht tot 5 kapot.', '');
  var wk = {}; W.forEach(function (w) { var k = weekStart(w.t0), o = wk[k] = wk[k] || { n: 0, sets: 0, vol: 0, rpe: [] }; o.n++; o.sets += setsOf(w); o.vol += volumeOf(w); if (w.rpe) o.rpe.push(w.rpe); });
  L.push('## Per week', '| week vanaf | trainingen | sets | volume (kg) | gem. zwaarte |', '|---|---|---|---|---|');
  Object.keys(wk).sort().forEach(function (k) { var o = wk[k]; L.push('| ' + fd(+k) + ' | ' + o.n + ' | ' + o.sets + ' | ' + fmt(o.vol) + ' | ' + (o.rpe.length ? fmt(o.rpe.reduce(function (a, b) { return a + b; }, 0) / o.rpe.length, 1) : '-') + ' |'); });
  var ex = {}; W.forEach(function (w) { (w.items || []).forEach(function (it) { var ws = workSets(it); if (!ws.length) return; var o = ex[it.x] = ex[it.x] || { n: 0, sets: 0, first: 0, last: 0, best: null }, b = bestE(ws); o.n++; o.sets += ws.length; if (!o.first) o.first = b; o.last = b; ws.forEach(function (st) { if (!o.best || e1rm(st.w, st.r) > e1rm(o.best.w, o.best.r)) o.best = st; }); }); });
  L.push('', '## Oefeningen (meest gedaan eerst)', '| oefening | keer | sets | 1RM eerste | 1RM laatste | verandering | beste set |', '|---|---|---|---|---|---|---|');
  Object.keys(ex).sort(function (a, b) { return ex[b].n - ex[a].n; }).slice(0, 40).forEach(function (x) { var o = ex[x], e = getEx(x), ch = o.first > 0 ? Math.round((o.last - o.first) / o.first * 100) : 0; L.push('| ' + e.nl + ' | ' + o.n + ' | ' + o.sets + ' | ' + fmt(o.first, 1) + ' | ' + fmt(o.last, 1) + ' | ' + (o.first > 0 && e.k === 'w' ? (ch > 0 ? '+' : '') + ch + '%' : '-') + ' | ' + (o.best ? (o.best.w ? fmtW(o.best.w) + ' kg × ' : '') + o.best.r : '') + ' |'); });
  var s1 = strengthScores(to), s0 = strengthScores(from > 0 ? from : f0);
  if (s1) { L.push('', '## Krachtniveau per spiergroep (60 = gevorderd, 100 = topniveau)', '| spiergroep | begin | eind |', '|---|---|---|'); MORD.forEach(function (m) { if (s1[m] != null) L.push('| ' + MUS[m] + ' | ' + (s0 && s0[m] != null ? s0[m] : '-') + ' | ' + s1[m] + ' |'); }); }
  var bw = S.body.filter(function (b) { return b.t >= from && b.t <= to; }), wa = Object.keys(S.waist).filter(function (t) { return +t >= from && +t <= to; }).sort();
  if (bw.length) L.push('', '## Lichaamsgewicht', bw.map(function (b) { return fd(b.t) + ': ' + fmt(b.kg, 1) + ' kg'; }).join('; '));
  if (wa.length) L.push('', '## Taille', wa.map(function (t) { return fd(+t) + ': ' + fmt(S.waist[t], 1) + ' cm'; }).join('; '));
  return L.join('\n');
}
function deliver(name, text, type) {
  try {
    var f = new File([text], name, { type: type });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], title: name }).catch(function () {}); return; }
  } catch (e) {}
  var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name; document.body.appendChild(a); a.click(); a.remove();
}
function exportSheet() {
  var r = expRange(), W = S.wk.filter(function (w) { return w.t0 >= r[0] && w.t0 <= r[1]; }).length;
  openSheet('<h2>Exporteren voor analyse</h2><div class="chips">' + EXPP.map(function (x) { return '<button class="chip' + (expK === x[0] ? ' on' : '') + '" data-a="expk" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
    (expK === 'own' ? '<div class="row"><div class="grow"><label class="lbl">Van</label><input type="date" id="expf" class="inp" value="' + expFrom + '"></div><div class="grow"><label class="lbl">Tot en met</label><input type="date" id="expt" class="inp" value="' + expTo + '"></div></div>' : '') +
    '<div class="muted" style="margin:8px 0">' + W + ' trainingen in deze periode.</div><button class="btn full" data-a="expcsv">CSV per set (bestand)</button><button class="btn alt full" style="margin-top:8px" data-a="expmd">Samenvatting (tekstbestand)</button><button class="btn alt full" style="margin-top:8px" data-a="expcopy">Samenvatting kopiëren</button><div class="muted" style="margin-top:8px">Plak de samenvatting of geef het bestand aan een assistent om je voortgang te laten analyseren. Het bevat je leeftijd, lengte en gewicht.</div>');
}

/* ---------- acties ---------- */
function act(a, b, ev) {
  var D, i, j, A = S.active, v = b.dataset.v;
  switch (a) {
    case 'rate': rateV = +v; document.querySelectorAll('.rates button').forEach(function (x) { x.classList.toggle('on', +x.dataset.v === rateV); }); break;
    case 'deloadstart': S.deload = { from: Date.now(), until: Date.now() + 7 * DAY }; save(); render(); toast('Deload-week gestart: minder sets, 10% lichter'); break;
    case 'deloadstop': S.deload = null; save(); render(); break;
    case 'dismiss': S.snooze = S.snooze || {}; S.snooze[v] = Date.now() + 7 * DAY; save(); render(); break;
    case 'sdet': var m9 = b.dataset.m, d9 = SDET[m9] || [], kg9 = bodyKg(), ref9 = refFor(m9) * kg9;
      openSheet('<h2>' + MUS[m9] + '</h2><div class="muted">Score = gemiddelde van je 3 beste oefeningen (geschatte 1RM, laatste 4 maanden) tegenover ' + fmt(ref9) + ' kg (= 100 bij ' + fmt(kg9, 1) + ' kg lichaamsgewicht).</div>' + d9.map(function (o, ix) { var e9 = getEx(o.x); return '<div class="li' + (ix > 2 ? ' wu' : '') + '"><div><b>' + esc(e9.nl) + '</b><div class="muted">beste set ' + (o.w ? fmtW(o.w) + ' kg × ' : '') + o.r + (e9.t === 'i' ? ' · isolatie telt 55%' : '') + (e9.eq.indexOf('db') > -1 ? ' · per hand, x2 x0,85' : '') + '</div></div><div style="text-align:right"><b>' + Math.round(o.v / kg9 / refFor(m9) * 100) + '</b><div class="muted">1RM ' + fmt(o.v) + '</div></div></div>'; }).join('') + '<div class="muted" style="margin-top:8px">Grijs telt niet mee. Klopt een oefening niet (verkeerde spier of gewicht)? Pas de spiergroepen aan via ⋯ in een training.</div>'); break;
    case 'addwu': case 'delwu':
      i = +b.dataset.i; var itw = A.items[i], wk0 = itw.sets.filter(function (q) { return !q.u; })[0], nw = itw.sets.filter(function (q) { return q.u; }).length;
      if (a === 'addwu') { if (!wk0 || !(num(wk0.w) > 0)) { toast('Vul eerst je werkgewicht in'); break; } if (nw >= 3) { toast('Max. 3 opbouwsets'); break; } nw++; } else nw = Math.max(0, nw - 1);
      var LAD = { 1: [[0.6, 5]], 2: [[0.5, 6], [0.75, 3]], 3: [[0.4, 8], [0.6, 5], [0.8, 3]] }, wbase = num(wk0 && wk0.w), keepDone = itw.sets.filter(function (q) { return q.u && q.done; }).length;
      var work = itw.sets.filter(function (q) { return !q.u; }), ramp = nw ? LAD[nw].map(function (r) { return { w: r05(wbase * r[0]), r: r[1], u: 1, done: false }; }) : [];
      itw.sets = ramp.concat(work); save(); renderWk(); break;
    case 'bartog': S.profile.bar = !S.profile.bar; save(); render(); break;
    case 'exportsheet': exportSheet(); break;
    case 'expk': expK = v; exportSheet(); break;
    case 'expcsv': case 'expmd': case 'expcopy': var rg = expRange(); if ($('expf')) { expFrom = $('expf').value; expTo = $('expt').value; rg = expRange(); }
      var dd = new Date().toISOString().slice(0, 10);
      if (a === 'expcsv') deliver('setje-sets-' + dd + '.csv', makeCSV(rg[0], rg[1]), 'text/csv');
      else if (a === 'expmd') deliver('setje-samenvatting-' + dd + '.md', makeSummary(rg[0], rg[1]), 'text/markdown');
      else { var tx = makeSummary(rg[0], rg[1]); (navigator.clipboard ? navigator.clipboard.writeText(tx) : Promise.reject()).then(function () { toast('Gekopieerd'); }).catch(function () { deliver('setje-samenvatting-' + dd + '.md', tx, 'text/markdown'); }); }
      break;
    case 'wutog': A.wuOpen = !(A.wuOpen === undefined ? !A.items.some(function (it) { return it.sets.some(function (s) { return s.done; }); }) : A.wuOpen); save(); renderWk(); break;
    case 'sex': S.profile.sex = v; save(); render(); break;
    case 'schema': loadSchema(); break;
    case 'own': startActive({ name: 'Eigen training', items: [] }); act('addex', b); break;
    case 'rtnew': rb = { id: uid(), name: '', items: [], g: [], t: [], isNew: true }; rbSheet(); break;
    case 'rtedit': var r1 = S.routines.filter(function (r) { return r.id === b.dataset.id; })[0]; if (r1) { rb = { id: r1.id, name: r1.name, items: r1.items.slice(), g: (r1.g || r1.items.map(function () { return ''; })).slice(), t: (r1.t || r1.items.map(function () { return null; })).slice() }; rbSheet(); } break;
    case 'rtview':
      var r3 = S.routines.filter(function (r) { return r.id === b.dataset.id; })[0]; if (!r3) break;
      var hv = '<h2>' + esc(r3.name) + '</h2>';
      r3.items.forEach(function (x, ix) {
        var lkd = ix > 0 && r3.g && r3.g[ix] && r3.g[ix] === r3.g[ix - 1], P3 = plan(getEx(x), r3.t && r3.t[ix]);
        hv += '<div class="li' + (lkd ? ' lkd' : '') + '"><div class="row">' + thumb(x, 1) + '<div><b>' + esc(getEx(x).nl) + '</b><div class="muted">' + mchips(getEx(x).p) + (lkd ? ' · ⚡ superset' : '') + '</div></div></div><span class="muted">' + P3.sets + '×' + P3.lo + (P3.hi > P3.lo ? '–' + P3.hi : '') + '</span></div>';
      });
      hv += '<div class="row" style="margin-top:12px"><button class="btn alt grow" data-a="rtedit" data-id="' + r3.id + '">Aanpassen</button><button class="btn grow" data-a="rtstart" data-id="' + r3.id + '">Start</button></div>';
      openSheet(hv); break;
    case 'rtstart': var r2 = S.routines.filter(function (r) { return r.id === b.dataset.id; })[0]; if (r2) { closeSheet(); startRoutine(r2); } break;
    case 'rbup': i = +b.dataset.i; if (i > 0) { rb.name = $('rbn').value; var t1 = rb.items[i - 1], tg = rb.g[i - 1]; rb.items[i - 1] = rb.items[i]; rb.items[i] = t1; rb.g[i - 1] = rb.g[i]; rb.g[i] = tg; var tt = rb.t[i - 1]; rb.t[i - 1] = rb.t[i]; rb.t[i] = tt; rbSheet(); } break;
    case 'rblink': i = +b.dataset.i; rb.name = $('rbn').value; if (rb.g[i] && rb.g[i] === rb.g[i - 1]) rb.g[i] = ''; else { var id2 = rb.g[i - 1] || uid(); rb.g[i - 1] = id2; rb.g[i] = id2; } rbSheet(); break;
    case 'rbrm': rb.name = $('rbn').value; rb.items.splice(+b.dataset.i, 1); rb.g.splice(+b.dataset.i, 1); rb.t.splice(+b.dataset.i, 1); rbSheet(); break;
    case 'rbadd': rb.name = $('rbn').value; pickSheet(function (id) { rb.items.push(id); rb.g.push(''); rb.t.push(null); rbSheet(); }); break;
    case 'rbdel': if (confirm('Deze training verwijderen?')) { S.routines = S.routines.filter(function (r) { return r.id !== rb.id; }); save(); closeSheet(); render(); } break;
    case 'rbsave':
      var nm2 = $('rbn').value.trim() || 'Mijn training'; if (!rb.items.length) { toast('Voeg minstens één oefening toe'); break; }
      var ex1 = S.routines.filter(function (r) { return r.id === rb.id; })[0]; if (ex1) { ex1.name = nm2; ex1.items = rb.items; ex1.g = rb.g; ex1.t = rb.t; } else S.routines.push({ id: rb.id, name: nm2, items: rb.items, g: rb.g, t: rb.t });
      save(); closeSheet(); render(); break;
    case 'wasroutine': rb = { id: uid(), name: A.name === 'Eigen training' ? '' : A.name, items: A.items.map(function (it) { return it.x; }), g: A.items.map(function (it) { return it.g || ''; }), t: A.items.map(function (it) { return it.t || null; }), isNew: true }; rbSheet(); break;
    case 'week': S.profile.week = +v; save(); render(); break;
    case 'closesheet': closeSheet(); if (A && $('wk').hidden === false) renderWk(); break;
    case 'mins': S.profile.min = +v; save(); render(); break;
    case 'gen': focusSel = $('focus').value; var g = focusSel === 'pat' ? patGen(S.profile.min, ++genSeed) : generate(S.profile.min, focusSel, ++genSeed); if (!g) { toast('Geen passende oefeningen. Controleer je materiaal onder Meer.'); break; } pending = g; previewSheet(); break;
    case 'regen': var g2 = focusSel === 'pat' ? patGen(S.profile.min, ++genSeed) : generate(S.profile.min, focusSel, ++genSeed); if (g2) { pending = g2; previewSheet(); } break;
    case 'gostart': closeSheet(); startActive(pending); pending = null; break;
    case 'resume': openWk(); break;
    case 'cdprev': cdPreview(b.dataset.id); break;
    case 'cdgo': cdStart(b.dataset.id); break;
    case 'cdopen': cdOpen(); break;
    case 'cdadj': var cs = cdSet(b.dataset.id), cf = b.dataset.f, cdd = +b.dataset.d, cv = Math.round((cs[cf] + cdd) * 10) / 10; cs[cf] = (cf === 'hs' || cf === 'es') ? Math.max(1, Math.min(CDSPMAX, cv)) : Math.max(0, Math.min(CDINMAX, Math.round(cv))); cs.at = Date.now(); save(); cdPreview(b.dataset.id); break;
    case 'cdauto': cdSet(b.dataset.id).auto = cdSet(b.dataset.id).auto ? 0 : 1; save(); cdPreview(b.dataset.id); break;
    case 'cdapply': cdApply(b.dataset.id, b.dataset.f, +b.dataset.v, b.dataset.k); toast('Opgeschroefd'); cdPreview(b.dataset.id); break;
    case 'cdpause': if (S.cd) { if (S.cd.pa) { S.cd.pt += Date.now() - S.cd.pa; S.cd.pa = null; } else S.cd.pa = Date.now(); save(); cdTick(); } break;
    case 'cdskip': if (S.cd) { var cp = cdProg(S.cd.id), cfl = cdFlat(cp), cel = cdElapsed(); S.cd.t0 -= (cfl.ends[cfl.idx(cel)] - cel) * 1000 + 50; save(); cdTick(); } break;
    case 'cdstop': if (S.cd) { if (!S.cd.pa) { S.cd.pa = Date.now(); save(); cdTick(); } openSheet('<h2>Stoppen?</h2><div class="muted">' + mmss(cdElapsed()) + ' gedaan.</div><div class="col" style="margin-top:12px;gap:8px">' + (cdElapsed() >= 120 ? '<button class="btn full" data-a="cdsave">Opslaan tot nu toe</button>' : '') + '<button class="btn bad full" data-a="cddiscard">Weggooien</button><button class="btn alt full" data-a="cdcont">Verder gaan</button></div>'); } break;
    case 'cdcont': closeSheet(); if (S.cd && S.cd.pa) { S.cd.pt += Date.now() - S.cd.pa; S.cd.pa = null; save(); } cdTick(); break;
    case 'cdsave': closeSheet(); cdFinish(true); break;
    case 'cddiscard': S.cd = null; save(); cdClose(); closeSheet(); render(); break;
    case 'cdrate': var cw = S.wk.filter(function (q) { return q.id === b.dataset.id; })[0]; if (cw) { cw.rpe = +b.dataset.v; var cst = cdSet(cw.prog); save(); if (cst.auto && cw.done) { var cad = cdAdvice(cw.prog); if (cad && cad.f) { cdApply(cw.prog, cad.f, cad.v, cad.kind); toast('Volgende keer opgeschroefd: ' + cad.what + ' ' + (cad.kind === 's' ? sp1(cad.v) + ' km/u' : cad.v + '%')); } } } closeSheet(); render(); break;
    case 'backdate':
      var d0 = new Date(Date.now() - DAY); openSheet('<h2>Eerdere training toevoegen</h2><div class="muted">Voor een training die je niet in Setje hebt gelogd. Kies de datum, voeg je oefeningen toe en vink de sets af.</div><label class="lbl">Datum</label><input type="date" id="bd" class="inp" value="' + d0.getFullYear() + '-' + ('0' + (d0.getMonth() + 1)).slice(-2) + '-' + ('0' + d0.getDate()).slice(-2) + '"><button class="btn full" style="margin-top:12px" data-a="bdgo">Verder</button>'); break;
    case 'bdgo': var dv = $('bd').value; if (!dv) break; var t = new Date(dv + 'T12:00:00').getTime(); closeSheet(); S.active = { id: uid(), t0: t, name: 'Training', back: 1, items: [] }; save(); openWk(); act('addex', b); break;
    case 'goal': S.profile.goal = v; save(); render(); break;
    case 'sgoal': S.profile.goal = v; setupSheet(); break;
    case 'exp': S.profile.exp = v; save(); render(); break;
    case 'preset': S.profile.equip = PRESETS[+v][1].slice(); save(); render(); break;
    case 'spreset': S.profile.equip = PRESETS[+v][1].slice(); setupSheet(); break;
    case 'ssave': var kg = num($('skg').value); if (kg > 0) { S.profile.kg = kg; S.body.push({ t: Date.now(), kg: kg }); } S.setup = true; save(); closeSheet(); render(); break;
    case 'bodyadd': var bk = num($('bkg').value); if (bk > 20 && bk < 400) { S.body.push({ t: Date.now(), kg: bk }); S.profile.kg = bk; save(); render(); } else toast('Vul je gewicht in kg in'); break;
    case 'manage': manageSheet(); break;
    case 'unmark': delete S[b.dataset.k][v]; save(); manageSheet(); break;
    case 'newex': newExSheet(); break;
    case 'newexsave': var nm = $('nn').value.trim(); if (!nm) { toast('Geef een naam'); break; } var ne = { id: 'c-' + slug(nm) + '-' + uid().slice(-3), en: nm, nl: nm, p: [$('nm').value], s: [], eq: [$('ne').value], t: 'i', k: $('nk').value, custom: 1 }; S.custom.push(ne); EX[ne.id] = ne; save(); closeSheet(); toast('Toegevoegd'); if (pickCb) { } render(); break;
    case 'import': $('impf').click(); break;
    case 'export': var a1 = document.createElement('a'); a1.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a1.download = 'setje-backup-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a1); a1.click(); a1.remove(); break;
    case 'restore': $('resf').click(); break;
    case 'refresh':
      (window.caches ? caches.keys().then(function (k) { return Promise.all(k.map(function (x) { return caches.delete(x); })); }) : Promise.resolve())
        .then(function () { return navigator.serviceWorker ? navigator.serviceWorker.getRegistrations().then(function (rs) { return Promise.all(rs.map(function (x) { return x.unregister(); })); }) : null; })
        .then(function () { location.reload(); }); break;
    case 'morelog': openLog += 30; render(); break;
    case 'wdetail': wdetail(b.dataset.id); break;
    case 'wdel': if (confirm('Deze training verwijderen?')) { S.wk = S.wk.filter(function (w) { return w.id !== b.dataset.id; }); invalidate(); save(); closeSheet(); render(); } break;
    case 'redo':
      var w0 = S.wk.filter(function (w) { return w.id === b.dataset.id; })[0]; if (!w0) break; closeSheet();
      if (S.active && !confirm('Je hebt al een training bezig. Die vervangen?')) break;
      startActive({ name: w0.name, items: w0.items.map(function (it) { var p = plan(getEx(it.x)); return { x: it.x, g: it.g || '', sets: suggest(it.x, Math.max(2, workSets(it).length || p.sets)) }; }) }); break;
    case 'wmenu': openSheet('<h2>Training</h2><button class="btn full" data-a="wfinish">Afronden</button><button class="btn alt full" style="margin-top:8px" data-a="wasroutine">Bewaar als eigen training</button><button class="btn alt full" style="margin-top:8px" data-a="wclose">Even sluiten (training blijft bewaard)</button><button class="btn bad full" style="margin-top:8px" data-a="wdiscard">Weggooien</button>'); break;
    case 'wclose': closeSheet(); closeWk(); break;
    case 'wdiscard': if (confirm('Deze training weggooien? Dit kan niet ongedaan worden.')) { S.active = null; S.rest = null; save(); closeSheet(); closeWk(); } break;
    case 'wfinish': finishSheet(); break;
    case 'wsave': saveWorkout(); break;
    case 'chk':
      i = +b.dataset.i; j = +b.dataset.j; var s = A.items[i].sets[j], e = getEx(A.items[i].x);
      if (!s.done) { if (e.k === 'w' && !(num(s.w) > 0)) { toast('Vul eerst het gewicht in'); break; } if (!(num(s.r) > 0)) { toast('Vul de herhalingen in'); break; } s.w = s.w === '' ? 0 : num(s.w); s.r = num(s.r); s.done = true;
        var gr = grpRun(A.items, i), midGroup = gr.length > 1 && gr[gr.length - 1] !== i; if (!A.back && !midGroup) startRest(s.u ? 40 : plan(e, A.items[i].t).rest);
        if (e.k === 'w' && !s.u) { var bef = Math.max.apply(null, [0].concat(hist(A.items[i].x).map(function (q) { return bestE(q.sets); }))), sess = 0; A.items[i].sets.forEach(function (q, jj) { if (jj !== j && q.done && q.pr) sess = Math.max(sess, e1rm(q.w, q.r)); }); var v1 = e1rm(s.w, s.r); if (bef > 0 && v1 > bef * 1.005 && v1 > sess) { s.pr = 1; recordPop(e.nl, v1, bef); } else s.pr = 0; }
      } else { s.done = false; s.pr = 0; }
      save(); renderWk(); break;
    case 'addset': i = +b.dataset.i; grpRun(A.items, i).forEach(function (k) { var L = A.items[k].sets, lst = L[L.length - 1] || { w: '', r: 10 }; L.push({ w: lst.w, r: lst.r, done: false }); }); save(); renderWk(); break;
    case 'delset': i = +b.dataset.i; grpRun(A.items, i).forEach(function (k) { if (A.items[k].sets.length > 1) A.items[k].sets.pop(); }); save(); renderWk(); break;
    case 'fav': if (S.fav[b.dataset.x]) delete S.fav[b.dataset.x]; else S.fav[b.dataset.x] = 1; save(); renderWk(); break;
    case 'addex': pickSheet(function (id) { var p = plan(getEx(id)); A.items.push({ x: id, sets: suggest(id, p.sets) }); save(); closeSheet(); renderWk(); }); break;
    case 'exmenu': i = +b.dataset.i; var lk = i > 0 && A.items[i].g && A.items[i].g === A.items[i - 1].g;
      openSheet('<h2>' + esc(getEx(A.items[i].x).nl) + '</h2>' + (lk ? '<button class="btn full" data-a="unlink" data-i="' + i + '">Los maken uit superset/circuit</button>' : (i > 0 ? '<button class="btn full" data-a="link" data-i="' + i + '">⚡ Koppel aan vorige oefening</button>' : '')) + '<button class="btn alt full" style="margin-top:8px" data-a="swap" data-i="' + i + '">Vervangen door alternatief</button><button class="btn alt full" style="margin-top:8px" data-a="muscles" data-i="' + i + '">Spiergroepen aanpassen</button><button class="btn alt full" style="margin-top:8px" data-a="pinsheet" data-i="' + i + '">📌 Doel zelf vastzetten</button><button class="btn alt full" style="margin-top:8px" data-a="hide" data-i="' + i + '">Nooit meer voorstellen</button><button class="btn bad full" style="margin-top:8px" data-a="rmex" data-i="' + i + '">Uit deze training halen</button>'); break;
    case 'link': i = +b.dataset.i; var gid = A.items[i - 1].g || uid(); A.items[i - 1].g = gid; A.items[i].g = gid; syncRounds(A.items, i); save(); closeSheet(); renderWk(); break;
    case 'unlink': i = +b.dataset.i; A.items[i].g = ''; save(); closeSheet(); renderWk(); break;
    case 'pinsheet': i = +b.dataset.i; var px = A.items[i].x, pn0 = S.pin[px] || A.items[i].sets[0] || {}, pn = { w: shW(px, pn0.w) || '', r: pn0.r || '' };
      openSheet('<h2>' + esc(getEx(px).nl) + '</h2><div class="muted">Deze oefening volgt jouw doel in plaats van het voorstel van de app, tot je het loslaat.</div><label class="lbl">Gewicht (kg)</label><input id="pw" class="inp" inputmode="decimal" value="' + pn.w + '"><label class="lbl">Herhalingen</label><input id="pr" class="inp" inputmode="numeric" value="' + pn.r + '"><div class="row" style="margin-top:12px">' + (S.pin[px] ? '<button class="btn alt grow" data-a="pinoff" data-x="' + px + '">Loslaten</button>' : '') + '<button class="btn grow" data-a="pinsave" data-x="' + px + '" data-i="' + i + '">Vastzetten</button></div>'); break;
    case 'pinsave': var pw = num($('pw').value) + barOff(b.dataset.x), pr = num($('pr').value); if (!(pr > 0)) { toast('Vul herhalingen in'); break; } S.pin[b.dataset.x] = { w: pw, r: pr }; A.items[+b.dataset.i].sets.forEach(function (st) { if (!st.done) { st.w = pw; st.r = pr; } }); save(); closeSheet(); renderWk(); break;
    case 'pinoff': delete S.pin[b.dataset.x]; save(); closeSheet(); renderWk(); break;
    case 'waistadd': var wc = num($('wcm').value); if (wc > 40 && wc < 200) { S.waist[Date.now()] = wc; save(); render(); } else toast('Vul je taille in cm in'); break;
    case 'muscles': muscleSheet(A.items[+b.dataset.i].x); break;
    case 'mtog': var kk = b.dataset.k, mm = b.dataset.m, ix = ms[kk].indexOf(mm); if (ix > -1) ms[kk].splice(ix, 1); else { ms[kk].push(mm); var ok = kk === 'p' ? 's' : 'p', ox = ms[ok].indexOf(mm); if (ox > -1) ms[ok].splice(ox, 1); } drawMuscles(); break;
    case 'msave': S.ov[ms.id] = { p: ms.p, s: ms.s }; EX[ms.id].p = ms.p; EX[ms.id].s = ms.s; invalidate(); save(); closeSheet(); if (S.active) renderWk(); render(); toast('Spiergroepen aangepast'); break;
    case 'swap':
      i = +b.dataset.i; var alts = replacements(A.items[i].x).slice(0, 12);
      openSheet('<h2>Alternatieven</h2>' + (alts.length ? alts.map(function (e2) { return '<button class="li pk" data-a="swapto" data-i="' + i + '" data-v="' + e2.id + '"><b>' + esc(e2.nl) + '</b><span class="muted">' + mchips(e2.p) + '</span></button>'; }).join('') : '<div class="muted">Geen alternatieven met jouw materiaal.</div>') + '<button class="btn alt full" style="margin-top:10px" data-a="swapall" data-i="' + i + '">Zelf zoeken</button>'); break;
    case 'swapto': i = +b.dataset.i; var og = A.items[i].g; A.items[i] = { x: v, g: og, sets: suggest(v, A.items[i].sets.length) }; save(); closeSheet(); renderWk(); break;
    case 'swapall': i = +b.dataset.i; pickSheet(function (id) { A.items[i] = { x: id, sets: suggest(id, plan(getEx(id)).sets) }; save(); closeSheet(); renderWk(); }, { muscle: getEx(A.items[i].x).p[0] }); break;
    case 'hide': i = +b.dataset.i; S.hide[A.items[i].x] = 1; save(); toast('Wordt niet meer voorgesteld'); closeSheet(); break;
    case 'rmex': i = +b.dataset.i; A.items.splice(i, 1); save(); closeSheet(); renderWk(); break;
    case 'pm': pickState.m = v; drawPick(); break;
    case 'pick': if (pickCb) { var cb = pickCb; cb(v); } break;
    case 'rskip': S.rest = null; tick(); break;
    case 'radd': if (S.rest) { S.rest.end += 15000; S.rest.total += 15; S.rest.fired = 0; tick(); } break;
  }
}
var genSeed = 0;
document.addEventListener('click', function (ev) {
  var t = ev.target.closest('[data-tab]'); if (t && t.closest('#tabs')) { tab = t.dataset.tab; render(); window.scrollTo(0, 0); return; }
  var b = ev.target.closest('[data-a]'); if (!b || b.tagName === 'INPUT') return; act(b.dataset.a, b, ev);
});
document.addEventListener('change', function (ev) {
  var t = ev.target;
  if (t.dataset.a === 'eq') { var q = t.dataset.v, P = S.profile; P.equip = P.equip.filter(function (x) { return x !== q; }); if (t.checked) P.equip.push(q); save(); return; }
  if (t.dataset.a === 'wuchk' && S.active) { S.active.wu = S.active.wu || {}; S.active.wu[t.dataset.v] = t.checked; saveSoon(); var l0 = wuList(S.active), n0 = l0.filter(function (x, i) { return S.active.wu[i]; }).length, hd = document.querySelector('.wuh .muted'); if (hd) hd.textContent = n0 + '/' + l0.length + ' · ±9 min ▾'; return; }
  if (t.id === 'page') { S.profile.age = num(t.value); save(); toast('Opgeslagen'); return; }
  if (t.id === 'phgt') { S.profile.height = num(t.value); save(); toast('Opgeslagen'); return; }
  if (t.id === 'pkg') { var kg = num(t.value); if (kg > 20 && kg < 400) { S.profile.kg = kg; S.body.push({ t: Date.now(), kg: kg }); save(); toast('Opgeslagen'); } return; }
  if (t.id === 'progEx') { progEx = t.value; render(); return; }
  if (t.id === 'pall') { pickState.all = t.checked; drawPick(); return; }
  if (t.id === 'focus') { focusSel = t.value; return; }
  if (t.id === 'impf' && t.files[0]) {
    var fr = new FileReader(); fr.onload = function () {
      var r = importCSV(String(fr.result)); t.value = '';
      if (r.err) { openSheet('<h2>Importeren mislukt</h2><div class="muted">' + esc(r.err) + '</div>'); return; }
      render(); openSheet('<h2>Import klaar</h2><div class="muted">' + r.added + ' trainingen toegevoegd (' + (r.total - r.added) + ' stonden er al of waren leeg).' + (r.newEx ? ' ' + r.newEx + ' oefeningen kende ik niet; ik heb de spiergroep geraden. Pas ze aan via het zoeken als het niet klopt.' : '') + (r.skipped ? ' ' + r.skipped + ' soorten rek- en mobiliteitsoefeningen zijn overgeslagen.' : '') + ' Cardio zoals wandelen is als minuten bij de training bewaard.</div><button class="btn full" style="margin-top:12px" data-a="closesheet">Mooi</button>');
    }; fr.readAsText(t.files[0]); return;
  }
  if (t.id === 'resf' && t.files[0]) {
    var f2 = new FileReader(); f2.onload = function () { try { var o = JSON.parse(f2.result); if (!o || !Array.isArray(o.wk)) throw 0; if (!confirm('Dit vervangt alles in de app door de back-up. Doorgaan?')) return; S = o; localStorage.setItem(KEY, JSON.stringify(S)); location.reload(); } catch (e) { toast('Dit is geen geldige back-up'); } }; f2.readAsText(t.files[0]);
  }
});
document.addEventListener('input', function (ev) {
  var t = ev.target;
  if (t.id === 'pq') { pickState.q = t.value; var p = $('plist'); drawPickList(); return; }
  if (t.dataset.f && S.active) { var s = S.active.items[+t.dataset.i].sets[+t.dataset.j]; s[t.dataset.f] = t.value === '' ? '' : num(t.value) + (t.dataset.f === 'w' ? barOff(S.active.items[+t.dataset.i].x) : 0); if (s.done) s.done = false, t.parentNode.classList.remove('done'), t.parentNode.querySelector('.ck').classList.remove('on'); saveSoon(); }
});
function drawPickList() { var sel = document.activeElement && document.activeElement.id === 'pq'; var pos = sel ? document.activeElement.selectionStart : 0; drawPick(); if ($('pq')) { $('pq').focus(); $('pq').setSelectionRange(pos, pos); } }
document.addEventListener('visibilitychange', function () { if (!document.hidden) { if (S.active && !$('wk').hidden) keepAwake(); tick(); } });
setInterval(function () { if (!$('wk').hidden) tick(); }, 500);

/* ---------- start ---------- */
load();
if (!S.profile.kg && S.body.length) S.profile.kg = S.body[S.body.length - 1].kg;
if ('serviceWorker' in navigator) {
  var hadSW = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(function (reg) {
    reg.update().catch(function () {});
    document.addEventListener('visibilitychange', function () { if (!document.hidden) reg.update().catch(function () {}); });
  }).catch(function () {});
  navigator.serviceWorker.addEventListener('controllerchange', function () { if (hadSW && !window.__reloaded) { window.__reloaded = true; location.reload(); } });
}
document.title = 'Setje';
$('title').innerHTML = 'Setje <small style="font-size:12px;font-weight:600;opacity:.7;margin-left:6px">v' + VER + '</small>';
window.__setje = { makeCSV: makeCSV, makeSummary: makeSummary, patGen: patGen, strengthScores: strengthScores, S: function () { return S; }, importCSV: importCSV, generate: generate, recovery: recovery, strengthScores: strengthScores, render: render, suggest: suggest };
render();
if (S.cd) cdOpen();
if (S.active) openWk();
else if (!S.setup && !S.wk.length) setupSheet();
})();
