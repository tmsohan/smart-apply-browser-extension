const $ = id => document.getElementById(id);
const addr = p => [['careof','Care of'],['village','Village/Road/House'],['district','District'],['upazila','Upazila/Thana'],['post','Post office'],['postcode','Post code']].map(([k,l]) => [p+'_'+k, l]);
const edu = p => [['exam','Examination'],['board','Board/University'],['roll','Roll'],['reg','Registration'],['result','GPA/CGPA'],['subject','Group/Subject'],['year','Passing year'],['duration','Course duration']].map(([k,l]) => [p+'_'+k, l]);
const GROUPS = {
  'Personal': [['name','Full name (English)'],['name_bn','Full name (Bangla)'],['father','Father’s name'],['father_bn','Father’s name (Bangla)'],['mother','Mother’s name'],['mother_bn','Mother’s name (Bangla)'],['dob','Date of birth','date'],['gender','Gender'],['nationality','Nationality'],['religion','Religion'],['nid','National ID'],['birthreg','Birth registration'],['passport','Passport number'],['marital','Marital status'],['spouse','Spouse name'],['mobile','Mobile'],['email','Email'],['blood','Blood group'],['quota','Quota'],['dept','Departmental status']],
  'Present address': addr('present'), 'Permanent address': addr('permanent'),
  'SSC': edu('ssc'), 'HSC': edu('hsc'), 'Graduation': edu('grad'), 'Masters': edu('mas')
};
let key, salt, profiles = [], cur = 0, tabId, saving = Promise.resolve();
const b64 = u => btoa(Array.from(new Uint8Array(u), b => String.fromCharCode(b)).join(''));
const raw = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const say = t => $('msg').textContent = t;

async function derive(pw) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2', salt, iterations:600000, hash:'SHA-256'}, base, {name:'AES-GCM', length:256}, false, ['encrypt','decrypt']);
}
function save() {
  return saving = saving.then(async () => {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const data = await crypto.subtle.encrypt({name:'AES-GCM', iv}, key, new TextEncoder().encode(JSON.stringify(profiles)));
    await chrome.storage.local.set({vault:{salt:b64(salt), iv:b64(iv), data:b64(data)}});
  });
}
$('unlock').onclick = async () => {
  const pw = $('pw').value;
  if (pw.length < 8) return say('Use at least 8 characters.');
  const {vault} = await chrome.storage.local.get('vault');
  salt = vault ? raw(vault.salt) : crypto.getRandomValues(new Uint8Array(16));
  key = await derive(pw);
  try {
    if (vault) profiles = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM', iv:raw(vault.iv)}, key, raw(vault.data))));
    else { profiles = [{label:'Applicant 1'}]; await save(); }
  } catch { return say('Wrong password.'); }
  $('lock').hidden = true; $('app').hidden = false; say(''); render();
};
$('pw').onkeydown = e => { if (e.key === 'Enter') $('unlock').click(); };
function clearReview() { $('review').textContent = ''; $('fill').hidden = true; }
function field(box, p, k, text, type = 'text') {
  const l = document.createElement('label'), i = document.createElement('input');
  i.type = type; i.value = p[k] || '';
  i.oninput = () => { p[k] = i.value.trim(); clearReview(); if (k === 'label') $('who').options[cur].text = i.value; save(); };
  l.append(text, i); box.append(l);
}
const IMAGES = {photo:{title:'Photo (300×300, max 100 KB)', w:300, h:300, min:4, max:100, crop:true}, signature:{title:'Signature (300×80, max 60 KB)', w:300, h:80, min:3, max:60}};
async function resize(file, s) {
  const img = await createImageBitmap(file), c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = s.w; c.height = s.h; g.fillStyle = '#fff'; g.fillRect(0, 0, s.w, s.h);
  const k = (s.crop ? Math.max : Math.min)(s.w / img.width, s.h / img.height), w = img.width * k, h = img.height * k;
  g.imageSmoothingQuality = 'high'; g.drawImage(img, (s.w - w) / 2, (s.h - h) / 2, w, h);
  for (let q = 1; q > 0.2; q -= 0.05) {
    const url = c.toDataURL('image/jpeg', q), kb = (url.length - url.indexOf(',') - 1) * 0.75 / 1024;
    if (kb <= s.max) return {url, kb};
  }
}
function picture(box, p, k, s) {
  const l = document.createElement('label'), i = document.createElement('input'), v = document.createElement('img');
  i.type = 'file'; i.accept = 'image/*';
  if (p[k]) v.src = p[k]; else v.hidden = true;
  v.style.maxWidth = '150px';
  i.onchange = async () => {
    try {
      const r = await resize(i.files[0], s);
      p[k] = r.url; v.src = r.url; v.hidden = false; clearReview(); await save();
      say(`Saved: ${s.w}×${s.h}, ${r.kb.toFixed(1)} KB.` + (r.kb < s.min ? ` Below the ${s.min} KB minimum: use a clearer image.` : ''));
    } catch { say('Could not read that image.'); }
  };
  l.append(s.title, i); box.append(l, v);
}
function render() {
  $('who').replaceChildren(...profiles.map((p, n) => new Option(p.label, n)));
  $('who').value = cur; clearReview();
  const box = $('fields'), p = profiles[cur];
  box.textContent = '';
  field(box, p, 'label', 'Profile name');
  const pics = document.createElement('details'), head = document.createElement('summary');
  head.textContent = 'Photo and signature'; pics.append(head);
  for (const [k, s] of Object.entries(IMAGES)) picture(pics, p, k, s);
  box.append(pics);
  for (const [title, list] of Object.entries(GROUPS)) {
    const d = document.createElement('details'), s = document.createElement('summary');
    s.textContent = title; d.append(s);
    list.forEach(([k, t, type]) => field(d, p, k, t, type));
    box.append(d);
  }
}
$('who').onchange = () => { cur = +$('who').value; render(); };
$('add').onclick = () => { profiles.push({label:'Applicant ' + (profiles.length + 1)}); cur = profiles.length - 1; save(); render(); };
let armed;
function twice(id, fn) { $(id).onclick = () => { if (armed === id) { armed = null; fn(); } else { armed = id; say('Click again to confirm.'); } }; }
twice('del', () => { profiles.splice(cur, 1); if (!profiles.length) profiles = [{label:'Applicant 1'}]; cur = 0; save(); render(); say('Profile deleted.'); });
twice('wipe', async () => { await saving; await chrome.storage.local.clear(); location.reload(); });
$('copy').onclick = () => { const p = profiles[cur]; addr('present').forEach(([k]) => p[k.replace('present','permanent')] = p[k] || ''); save(); render(); say('Address copied.'); };
const run = async (func, args) => (await chrome.scripting.executeScript({target:{tabId}, func, args}))[0].result;

$('scan').onclick = async () => {
  clearReview();
  try {
    tabId = (await chrome.tabs.query({active:true, currentWindow:true}))[0].id;
    await chrome.scripting.executeScript({target:{tabId}, files:['content.js']});
    const found = await run(p => window.smartApply.scan(p), [profiles[cur]]);
    for (const f of found) {
      const l = document.createElement('label'), c = document.createElement('input');
      c.type = 'checkbox'; c.checked = !f.filled; c.value = f.id; c.dataset.value = f.value;
      l.append(c, ` ${f.label}: ${f.value.startsWith('data:') ? 'saved image' : f.value}${f.filled ? ' (already filled)' : ''}`);
      $('review').append(l);
    }
    $('fill').hidden = !found.length;
    say(found.length ? `${found.length} matches. Check each one.` : 'No matching fields on this page.');
  } catch { say('This page cannot be scanned.'); }
};
$('fill').onclick = async () => {
  const picks = [...$('review').querySelectorAll('input:checked')].map(c => ({id:c.value, value:c.dataset.value}));
  const n = await run(p => window.smartApply.fill(p), [picks]);
  clearReview(); say(`Filled ${n} of ${picks.length}. Check the form, then submit it yourself.`);
};
