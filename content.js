(() => {
  const norm = s => (s || '').normalize('NFC').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().replace(/[’']/g, '').replace(/[_\-\[\].*:()]+/g, ' ');
  const ADDR = [['careof',/care ?of|প্রযত্নে/],['postcode',/post ?code|postal|zip|পোস্ট ?কোড/],['post',/post( office)?\b|ডাকঘর/],['district',/district|জেলা/],['upazila',/upa[zj]ill?a|thana|police station|উপজেলা|থানা/],['village',/village|road|house|flat|গ্রাম|সড়ক|বাসা/]];
  const EDU = [['duration',/duration/],['board',/board|university|\binst|বোর্ড|বিশ্ববিদ্যালয়/],['roll',/roll|রোল/],['reg',/regist|\breg\b|রেজি/],['result',/gpa|result|ফলাফল|জিপিএ/],['year',/year|passing|সন|সাল/],['subject',/subject|group|department|বিষয়|বিভাগ/],['exam',/exam|degree|পরীক্ষা/]];
  const PERSON = [['quota',/quota|কোটা/],['dept',/departmental|dep status/],['spouse',/spouse|husband|wife|স্বামী|স্ত্রী/],['father',/father|পিতা|বাবা/],['mother',/mother|মাতা|মায়ের/],['email',/e ?mail|ইমেইল/],['mobile',/mobile|phone|মোবাইল/],['birthreg',/birth ?(reg|certificate)|জন্ম ?(নিবন্ধন|সনদ)/],['dob',/date of birth|birth ?date|\bdob\b|জন্ম ?তারিখ/],['nid',/\bnid\b|national ?id|জাতীয় ?পরিচ/],['passport',/passport|পাসপোর্ট/],['nationality',/nationality|জাতীয়তা/],['religion',/religion|ধর্ম/],['gender',/gender|\bsex\b|লিঙ্গ/],['marital',/marital|বৈবাহিক/],['blood',/blood|রক্ত/],['name',/(applicants?|full|candidates?) ?name|^ ?name\b|(প্রার্থীর|আবেদনকারীর) নাম|^ ?নাম/]];
  const rx = list => list.map(([k, r]) => [k, new RegExp(r.source.normalize('NFC'))]);
  const addr = rx(ADDR), edu = rx(EDU), person = rx(PERSON);
  const hit = (list, t) => (list.find(([, r]) => r.test(t)) || [])[0];

  function keyFor(parts, context) {
    if (context === 'skip') return;
    const all = norm(parts.join(' ') + ' ' + context);
    const find = list => parts.map(p => hit(list, norm(p))).find(Boolean);
    const level = /\bmas\b|masters|মাস্টার্স/.test(all) ? 'mas' : /\bssc\b|এসএসসি/.test(all) ? 'ssc' : /\bhsc\b|এইচএসসি/.test(all) ? 'hsc' : /\b(gra|grad|graduation|bsc|honou?rs|bachelor)\b|স্নাতক/.test(all) ? 'grad' : '';
    if (level) { const k = find(edu); return k && level + '_' + k; }
    const place = /present|current|বর্তমান/.test(all) ? 'present' : /permanent|স্থা/.test(all) ? 'permanent' : '';
    if (place) { const k = find(addr); return k && place + '_' + k; }
    let k = find(person);
    if (['name','father','mother'].includes(k) && /\bbn\b|bangla|bengali|বাংলা/.test(all)) k += '_bn';
    return k;
  }
  const HEAD = [['present',/^present address/],['permanent',/^permanent address/],['ssc',/^(ssc|secondary).{0,30}level/],['hsc',/^(hsc|higher).{0,30}level/],['graduation',/^graduation.{0,30}level/],['masters',/^masters.{0,30}level/],['skip',/^(job experience|verification)/],['',/^(basic|personal) information/]];
  function readPage() {
    const info = new Map(), walk = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let section = '', text = '', node;
    while ((node = walk.nextNode())) {
      if (node.nodeType === 1) {
        if (node.matches('input, select, textarea')) info.set(node, {section, text});
        continue;
      }
      const t = node.textContent.trim();
      if (!/\p{L}/u.test(t) || node.parentElement.closest('option, select, script, style, textarea')) continue;
      const h = t.length < 60 && HEAD.find(([, r]) => r.test(norm(t).trim()));
      if (h) section = h[0]; else text = t;
    }
    return info;
  }
  const yesNo = el => el.tagName === 'SELECT' && !!option(el, 'Yes') && !!option(el, 'No');
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const labelOf = el => [...(el.labels || [])].map(l => l.textContent).join(' ');
  function describe(el, near) {
    let label = el.type === 'radio' ? '' : labelOf(el) || el.getAttribute('aria-label') || '';
    if (!label && el.type !== 'radio') label = el.closest('td')?.previousElementSibling?.textContent.trim() || near;
    return [label, el.name, el.id, el.placeholder];
  }
  const same = (a, b) => norm(a).trim() === norm(b).trim();
  const option = (el, v) => [...el.options].find(o => same(o.text, v) || same(o.value, v));

  window.smartApply = {
    scan(profile) {
      const out = [], radios = new Set(), info = readPage();
      document.querySelectorAll('input, select, textarea').forEach((el, i) => {
        if (el.type === 'file' && !el.disabled) {
          const near = info.get(el)?.text || '';
          const kind = [el.name, el.id, labelOf(el), near].map(t => norm(t)).map(t => /sign|স্বাক্ষর/.test(t) ? 'signature' : /photo|picture|image|ছবি/.test(t) ? 'photo' : '').find(Boolean);
          if (kind && profile[kind]) { el.dataset.sa = i; el.dataset.kind = kind; out.push({id: String(i), value: profile[kind], filled: !!el.files.length, label: kind}); }
          return;
        }
        if (/password|file|hidden|submit|button|checkbox|reset|image/.test(el.type) || el.disabled || el.readOnly || !el.getClientRects().length) return;
        const at = info.get(el) || {section:'', text:''};
        const parts = describe(el, at.text), key = keyFor(parts, at.section || el.closest('fieldset')?.querySelector('legend')?.textContent || '');
        let value = key && profile[key];
        if (!value || /captcha|otp/i.test(parts.join(' '))) return;
        if (el.type === 'radio') {
          if (radios.has(el.name) || !(same(el.value, value) || same(labelOf(el), value))) return;
          radios.add(el.name);
        }
        if (['nid','birthreg','passport'].includes(key) && yesNo(el)) value = 'Yes';
        if (el.tagName === 'SELECT' && el.options.length > 1 && !option(el, value) && !/upazila|post/.test(key)) return;
        if (key === 'dob' && el.type !== 'date' && /dd.mm|mm.dd/i.test(el.placeholder)) {
          const [y, m, d] = value.split('-');
          value = (/^mm/i.test(el.placeholder) ? [m, d, y] : [d, m, y]).join(el.placeholder.includes('-') ? '-' : '/');
        }
        el.dataset.sa = i;
        const filled = el.type === 'radio' ? !!document.querySelector(`input[name="${CSS.escape(el.name)}"]:checked`) : el.tagName === 'SELECT' ? el.selectedIndex > 0 : !!el.value;
        out.push({id: String(i), value, filled, label: (parts.find(Boolean) || key).trim().slice(0, 40)});
      });
      return out;
    },
    async fill(picks) {
      let n = 0;
      for (const {id, value} of picks) {
        const el = document.querySelector(`[data-sa="${id}"]`);
        if (!el) continue;
        if (el.type === 'file') {
          const bytes = Uint8Array.from(atob(value.split(',')[1]), ch => ch.charCodeAt(0)), dt = new DataTransfer();
          dt.items.add(new File([bytes], el.dataset.kind + '.jpg', {type: 'image/jpeg'}));
          el.files = dt.files;
          el.dispatchEvent(new Event('input', {bubbles:true}));
          el.dispatchEvent(new Event('change', {bubbles:true}));
        }
        else if (el.type === 'radio') el.click();
        else {
          for (let t = 0; t < 10 && el.tagName === 'SELECT' && !option(el, value); t++) await wait(300);
          const next = el.tagName === 'SELECT' ? option(el, value)?.value : value;
          if (next === undefined) continue;
          Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set.call(el, next);
          el.dispatchEvent(new Event('input', {bubbles:true}));
          el.dispatchEvent(new Event('change', {bubbles:true}));
          if (el.value !== next) continue;
        }
        n++;
      }
      return n;
    }
  };
})();
