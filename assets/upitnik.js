/* Kužiš - upitnik (/upitnik).
   Stranica je namjerno obična statična stranica (bez x-dc runtimea), pa ovu skriptu
   nitko ne prepisuje. Cijelo stablo pitanja je u STEPS ispod: da se pitanje doda ili
   promijeni, mijenja se samo taj popis.
   Odgovori se šalju mailom na info@kuzis.hr preko FormSubmita, isto kao prijave na tečajeve.
   Namjerno NE upisuje nikoga u MailerLite listu: upitnik nije prijava na newsletter. */
(function () {
  var TO = 'info@kuzis.hr';
  /* Web3Forms umjesto FormSubmita (7. 12. 2026): FormSubmit je prestao odgovarati. Ključ je javan i smije biti u kodu. */
  var W3_KEY = '4df339bc-b8e6-47b2-a8d7-d34c5351df0e';
  function w3(p) {
    var o = { access_key: W3_KEY, from_name: 'Kužiš web', subject: p._subject || 'Upitnik s kuzis.hr' };
    if (p._replyto) o.replyto = p._replyto;
    for (var k in p) if (k.charAt(0) !== '_') o[k] = p[k];
    return o;
  }

  /* ---------- stablo pitanja ----------
     d:1    = samo u detaljnom upitniku
     when   = pitanje se prikazuje samo ako funkcija vrati true
     type   = one (jedan odgovor), multi (više odgovora), text (slobodan tekst)
     opts   = ponuđeni odgovori; zadnji je automatski "Drugo" ako je other:true
     k      = ključ odgovora, služi grananju
     excl   = odgovor koji isključuje ostale (npr. "Ništa od toga")
     ask    = odgovor otvara polje za upis
     opt    = pitanje nije obavezno */
  var STEPS = [
    { id: 'uloga', q: 'Kojim se poslom bavite?', type: 'text', rows: 2,
      hint: 'Naziv posla ili područje, na primjer korisnička podrška, računovodstvo ili marketing.' },
    { id: 'dan', off: 1, d: 1, q: 'Opišite kako izgleda Vaš običan radni dan.', type: 'text', rows: 5,
      hint: 'Nekoliko rečenica: što radite ujutro, što Vam uzima najviše vremena, s kim surađujete te koje programe i alate koristite (na primjer Excel, mail ili Canvu). Što je opis točniji, to Vam bolje možemo pomoći.' },
    { id: 'iskustvo', q: 'Koristite li Claudea?', type: 'one', other: true, opts: [
      { t: 'Ne, još ga nisam koristio/koristila', k: 'nikad' },
      { t: 'Da, ponekad, kad se sjetim', k: 'ponekad' },
      { t: 'Da, redovito, nekoliko puta tjedno ili svaki dan', k: 'redovito' }
    ] },

    /* grana: nikad */
    { id: 'n_zasto', d: 1, when: function () { return K('iskustvo') === 'nikad'; },
      q: 'Što Vas je potaknulo da nam se javite?', type: 'one', other: true, opts: [
        { t: 'Čuo/čula sam da štedi vrijeme' },
        { t: 'Kolege ili konkurencija ga već koriste' },
        { t: 'Imam konkretan problem koji bih htio/htjela riješiti' }
      ] },
    { id: 'n_alati', d: 1, when: function () { return K('iskustvo') === 'nikad'; },
      q: 'Koristite li neki drugi AI alat, na primjer ChatGPT ili Gemini?', type: 'one', other: true, opts: [
        { t: 'Ne, nijedan' }, { t: 'Povremeno' }, { t: 'Redovito' }
      ] },
    { id: 'n_prepreke', d: 1, when: function () { return K('iskustvo') === 'nikad'; },
      q: 'Oko čega ste nesigurni ili gdje zapinjete?', type: 'multi', other: true, hint: 'Što Vam je prepreka da ga počnete koristiti? Možete odabrati više odgovora.', opts: [
        { t: 'Ne znam što bih ga pitao/pitala' },
        { t: 'Ne znam kako napisati dobar upit' },
        { t: 'Ne znam kako ga uklopiti u svoj posao' },
        { t: 'Ne vjerujem da su odgovori točni' },
        { t: 'Brine me privatnost podataka' },
        { t: 'Nemam vremena učiti' }
      ] },

    /* grana: ponekad */
    { id: 's_zasto', d: 1, when: function () { return K('iskustvo') === 'ponekad'; },
      q: 'Za što ga koristite?', type: 'multi', other: true, hint: 'Možete odabrati više odgovora.', opts: [
        { t: 'Pisanje tekstova i mailova' }, { t: 'Prijevodi' }, { t: 'Sažimanje dokumenata' },
        { t: 'Tablice i podaci' }, { t: 'Ideje i planiranje' }, { t: 'Programiranje ili web' }
      ] },

    /* grana: ponekad i redovito */
    { id: 'moguc', d: 1, when: function () { return IN('iskustvo', ['ponekad', 'redovito']); },
      q: 'Jeste li probali neku od ovih mogućnosti?', type: 'multi', other: true, hint: 'Možete odabrati više odgovora.', opts: [
        { t: 'Projekte (Projects)' }, { t: 'Artefakte' }, { t: 'Skillove' },
        { t: 'Konektore na svoje aplikacije' }, { t: 'Zakazane zadatke ili automatizacije' },
        { t: 'Ništa od toga', excl: true }
      ] },

    /* grana: redovito */
    { id: 'r_gradnja', d: 1, when: function () { return K('iskustvo') === 'redovito'; },
      q: 'Što ste već izgradili?', type: 'multi', other: true, hint: 'Možete odabrati više odgovora.', opts: [
        { t: 'Projekt s vlastitim uputama i dokumentima' },
        { t: 'Vlastiti Skill' },
        { t: 'Artefakt ili malu aplikaciju' },
        { t: 'Automatizaciju koja radi sama' },
        { t: 'Aplikaciju koja koristi Claude API' },
        { t: 'Još ništa', excl: true }
      ] },
    { id: 'r_gdje', d: 1, when: function () { return K('iskustvo') === 'redovito'; },
      q: 'Gdje ga koristite?', type: 'multi', other: true, hint: 'Možete odabrati više odgovora.', opts: [
        { t: 'Claude u pregledniku ili aplikaciji na mobitelu' },
        { t: 'Claude Code ili terminal' },
        { t: 'Povezan s alatima kao što su Gmail, Drive ili kalendar' },
        { t: 'Preko API-ja u vlastitom softveru' },
        { t: 'Ne znam točno', excl: true }
      ] },

    { id: 'ide', off: 1, d: 1, opt: 1, when: function () { return IN('iskustvo', ['ponekad', 'redovito']); },
      q: 'Što Vam u radu s Claudeom dobro ide?', type: 'text', rows: 3,
      hint: 'Neobavezno. Jedan primjer je dovoljan, na primjer zadatak kojem je skratio vrijeme.' },
    { id: 'ne_ide', d: 1, when: function () { return IN('iskustvo', ['ponekad', 'redovito']); },
      q: 'Što Vam ne ide ili Vas frustrira?', type: 'multi', other: true, hint: 'Možete odabrati više odgovora.', opts: [
        { t: 'Odgovori su preopćeniti' },
        { t: 'Moram stalno objašnjavati isto' },
        { t: 'Ne znam kako ga naučiti svoj stil i pravila' },
        { t: 'Ne vjerujem uvijek odgovorima' },
        { t: 'Ništa posebno, sve ide', excl: true }
      ] },

    /* cilj: od osnovnog do naprednog; ne ovisi o razini iskustva */
    { id: 'cilj', q: 'Što bi Vam u mjesec dana bilo najkorisnije naučiti ili složiti?', type: 'multi', other: true,
      hint: 'Odaberite sve što Vas privlači, od osnova do naprednog.', opts: [
      { t: 'Da mi Claude svaki dan pomaže s mailovima, tekstovima i dokumentima' },
      { t: 'Da ga naučim raditi po mojim uputama i u mom stilu (Projekt ili Skill)' },
      { t: 'Da sam radi poslove koji se ponavljaju, na primjer tjedni izvještaj' },
      { t: 'Da ga povežem s Gmailom, Driveom ili kalendarom' },
      { t: 'Da iz tablice ili dokumenta dobijem gotov izvještaj ili analizu' },
      { t: 'Još ne znam, predloži mi', excl: true }
    ] },
    { id: 'ludo', d: 1, q: 'A što bi bilo baš ludo kad bi uspjelo?', type: 'one', other: true,
      hint: 'Razmišljajte izvan okvira. Odaberite što Vas najviše mami ili upišite vlastitu ideju.', opts: [
      { t: 'Bot koji korisnicima odgovara na upite iz mojih uputa i dokumenata' },
      { t: 'Aplikacija koju opišem riječima, a Claude je napravi (kalkulator, evidencija, nadzorna ploča)' },
      { t: 'Sustav koji svako jutro sam pročita sve novo i pošalje mi sažetak s prijedlozima odgovora' },
      { t: 'Cijeli proces od upita do izvještaja koji radi gotovo bez mene' },
      { t: 'Ne znam, iznenadi me' }
    ] },
    { id: 'zadatak', off: 1, q: 'Oko kojih zadataka želite Claudeovu pomoć?', type: 'text', rows: 4,
      hint: 'Možete navesti više. Napišite što točno radite i što na kraju trebate dobiti. Na primjer: "Svaki dan odgovaram na slične upite klijenata, a svaki tjedan iz tablice pišem izvještaj."' },

    /* njegov posao i potrebe */
    { id: 'vrijeme_jede', d: 1, q: 'Što Vam na poslu oduzima najviše vremena?', type: 'multi', other: true, hint: 'Možete odabrati više odgovora.', opts: [
      { t: 'Odgovaranje na mailove i poruke' },
      { t: 'Pisanje tekstova, ponuda i izvještaja' },
      { t: 'Rad u tablicama i s podacima' },
      { t: 'Čitanje i sažimanje dokumenata' },
      { t: 'Ponavljajući administrativni poslovi' },
      { t: 'Bilješke i zapisnici sa sastanaka' }
    ] },
    { id: 'ponavlja', d: 1, q: 'Koliko se često ponavljaju ti zadaci?', type: 'one', other: true, opts: [
      { t: 'Svaki dan' }, { t: 'Svaki tjedan' }, { t: 'Povremeno' }
    ] },
    { id: 'alati', d: 1, q: 'Koje alate svaki dan koristite za posao?', type: 'multi', other: true, hint: 'Možete odabrati više odgovora.', opts: [
      { t: 'Gmail ili Outlook' },
      { t: 'Excel ili Google Sheets' },
      { t: 'Word ili Google Docs' },
      { t: 'Slack ili Teams' },
      { t: 'Poseban program za posao (CRM, evidencija, narudžbe)' }
    ] },
    { id: 'vjestine', d: 1, q: 'Što od ovoga već radite sami?', type: 'multi', other: true, hint: 'Možete odabrati više odgovora.', opts: [
      { t: 'Formule u Excelu ili Google Sheetsu' },
      { t: 'Makroi ili skripte (VBA, Apps Script)' },
      { t: 'Pisanje koda u bilo kojem jeziku' },
      { t: 'Izrada web stranice ili aplikacije' },
      { t: 'Automatizacije (Zapier, Make i slično)' },
      { t: 'Ništa od toga', excl: true }
    ] },

    /* organizacija učenja */
    { id: 'ucenje', d: 1, q: 'Kako najlakše učite?', type: 'one', other: true, opts: [
      { t: 'Korak po korak pisane upute' },
      { t: 'Video snimke koje gledam kad stignem' },
      { t: 'Probam sam/sama pa pitam kad zapnem' },
      { t: 'Online sastanak u kojem radimo zajedno' }
    ] },
    { id: 'vrijeme', d: 1, q: 'Koliko vremena tjedno možete izdvojiti za učenje?', type: 'one', other: true, opts: [
      { t: 'Do sat vremena' }, { t: 'Jedan do tri sata' }, { t: 'Više od tri sata' }
    ] },
    { id: 'pocetak', d: 1, q: 'Kada biste htjeli početi?', type: 'one', other: true, opts: [
      { t: 'Što prije' }, { t: 'U idućih mjesec dana' }, { t: 'Kasnije, tek istražujem' }
    ] },

    { id: 'jos', d: 1, opt: 1, q: 'Želite li nam još nešto reći?', type: 'text', rows: 3,
      hint: 'Neobavezno. Jesmo li nešto važno preskočili u pitanjima? Napišite to ovdje ili slobodno preskočite.' },

    { id: 'kontakt', contact: true, q: 'Gdje Vam se možemo javiti?' }
  ];

  var A = {};            /* odgovori: id -> { sel:[indeksi], other:'', ask:{indeks:tekst}, text:'' } */
  var MODE = null;       /* 'kratko' ili 'detaljno' */
  var CUR = null;        /* id trenutnog koraka */
  var BUSY = false;
  var root = null;

  function esc(s) { return String(s == null ? '' : s); }
  function stepById(id) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].id === id) return STEPS[i]; return null; }
  function K(id) {
    var s = stepById(id), a = A[id];
    if (!s || !a || !a.sel || !a.sel.length) return null;
    var o = s.opts && s.opts[a.sel[0]];
    return o ? (o.k || null) : null;
  }
  function IN(id, arr) { var k = K(id); return k !== null && arr.indexOf(k) >= 0; }
  function visible(s) {
    if (s.off) return false; /* off:1 = pitanje je isključeno (opisna pitanja), ostaje u kodu */
    if (MODE === 'poruka') return !!s.contact;
    if (s.d && MODE !== 'detaljno') return false;
    return !s.when || s.when();
  }
  function path() { return STEPS.filter(visible); }
  function neighbour(id, dir) {
    var i = STEPS.indexOf(stepById(id));
    for (i += dir; i >= 0 && i < STEPS.length; i += dir) if (visible(STEPS[i])) return STEPS[i];
    return null;
  }

  /* ---------- DOM pomagala ---------- */
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'class') e.className = attrs[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function mount(card) {
    root.innerHTML = '';
    root.appendChild(card);
    try {
      var top = root.getBoundingClientRect().top + window.scrollY - 90;
      if (window.scrollY > top) window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    } catch (e) {}
    var f = root.querySelector('textarea, input[type=text]:not([tabindex]), .kzu-mode button');
    if (f && !(window.matchMedia && window.matchMedia('(pointer:coarse)').matches)) { try { f.focus({ preventScroll: true }); } catch (e) {} }
  }
  var LET = 'ABCDEFGHIJ';

  /* ---------- ekrani ---------- */
  function showMode() {
    CUR = null;
    var card = h('div', { class: 'kzu-card' }, [
      h('h2', { class: 'kzu-q', text: 'Kako Vam je najlakše?' }),
      h('p', { class: 'kzu-hint', text: 'Pitanja se prilagođavaju Vašim odgovorima, pa Vas ne opterećujemo pitanjima koja se Vas ne tiču.' }),
      h('div', { class: 'kzu-mode' }, [
        h('button', { type: 'button', onclick: function () { start('kratko'); } }, [
          h('b', { text: 'Kratki upit' }), h('span', { text: 'Pet pitanja, oko minutu. Dovoljno da Vam se javimo.' })
        ]),
        h('button', { type: 'button', onclick: function () { start('detaljno'); } }, [
          h('b', { text: 'Detaljni upitnik' }), h('span', { text: 'Do osamnaest pitanja, oko pet minuta. Da Vam odmah pripremimo prijedlog po mjeri.' })
        ])
      ]),
      h('p', { class: 'kzu-priv' }, ['Odgovore koristimo samo da Vam odgovorimo. Više u ', h('a', { href: '/privatnost', text: 'Politici privatnosti' }), '.'])
    ]);
    mount(card);
  }
  function start(m) { MODE = m; CUR = path()[0].id; showStep(); }

  function selected(s) { return (A[s.id] && A[s.id].sel) || []; }
  function otherIndex(s) { return s.opts ? s.opts.length : -1; }

  function showStep() {
    var s = stepById(CUR);
    if (s.contact) return showContact();
    var p = path(), n = p.indexOf(s) + 1;
    var card = h('div', { class: 'kzu-card' });
    card.appendChild(h('div', { class: 'kzu-prog' }, [
      h('div', { class: 'kzu-bar' }, [h('i', { style: 'width:' + Math.round(((n - 1) / p.length) * 100) + '%' })]),
      h('span', { class: 'kzu-cnt', text: 'Pitanje ' + n + (MODE === 'detaljno' && !A.iskustvo ? '' : ' od ' + p.length) })
    ]));
    var fs = h('fieldset', null, [h('legend', { text: s.q })]);
    if (s.hint) fs.appendChild(h('p', { class: 'kzu-hint', text: s.hint }));
    var err = h('p', { class: 'kzu-err', role: 'alert' });

    var getVal;
    if (s.type === 'text') {
      var ta = h('textarea', { rows: String(s.rows || 3), 'aria-label': s.q });
      ta.value = (A[s.id] && A[s.id].text) || '';
      fs.appendChild(ta);
      getVal = function () { var v = ta.value.trim(); return v ? { text: v } : null; };
    } else {
      var multi = s.type === 'multi';
      var opts = h('div', { class: 'kzu-opts' });
      var items = s.opts.slice();
      if (s.other) items.push({ t: 'Drugo', other: true });
      var sel = selected(s).slice();
      var extras = {};
      var inputs = [];
      items.forEach(function (o, i) {
        var inp = h('input', { type: multi ? 'checkbox' : 'radio', name: 'o-' + s.id, value: String(i) });
        inp.checked = sel.indexOf(i) >= 0;
        var lab = h('label', { class: 'kzu-opt' + (multi ? ' multi' : '') }, [inp, h('span', { class: 'kzu-let', text: LET.charAt(i) }), h('span', { text: o.t })]);
        opts.appendChild(lab);
        inputs.push({ inp: inp, lab: lab, o: o, i: i });
        if (o.other || o.ask) {
          var box = h('div', { class: 'kzu-extra' });
          var t = h('input', { type: 'text', 'aria-label': o.ask || 'Upišite svoj odgovor', placeholder: o.ask || 'Upišite svoj odgovor' });
          var prev = A[s.id] && (o.other ? A[s.id].other : (A[s.id].ask || {})[i]);
          t.value = prev || '';
          box.appendChild(t);
          box.style.display = inp.checked ? 'block' : 'none';
          extras[i] = { box: box, t: t };
          opts.appendChild(box);
        }
      });
      function sync(changed) {
        if (multi && changed) {
          var co = changed.o;
          if (changed.inp.checked) {
            inputs.forEach(function (x) {
              if (x !== changed && x.inp.checked && (co.excl || x.o.excl)) x.inp.checked = false;
            });
          }
        } else if (!multi) {
          /* radio: ostali se sami odznače */
        }
        inputs.forEach(function (x) {
          x.lab.className = 'kzu-opt' + (multi ? ' multi' : '') + (x.inp.checked ? ' on' : '');
          if (extras[x.i]) extras[x.i].box.style.display = x.inp.checked ? 'block' : 'none';
        });
      }
      inputs.forEach(function (x) {
        x.inp.addEventListener('change', function () {
          sync(x);
          if (extras[x.i] && x.inp.checked) { try { extras[x.i].t.focus(); } catch (e) {} }
        });
      });
      sync(null);
      fs.appendChild(opts);
      getVal = function () {
        var r = { sel: [], other: '', ask: {} };
        inputs.forEach(function (x) {
          if (!x.inp.checked) return;
          r.sel.push(x.i);
          if (x.o.other) r.other = extras[x.i].t.value.trim();
          if (x.o.ask) r.ask[x.i] = extras[x.i].t.value.trim();
        });
        if (!r.sel.length) return null;
        return r;
      };
    }
    card.appendChild(fs);
    card.appendChild(err);

    function go(skip) {
      var v = getVal();
      if (!skip) {
        if (!v && !s.opt) { err.textContent = s.type === 'text' ? 'Upišite kratak odgovor, to nam je važno za preporuku.' : 'Odaberite barem jedan odgovor.'; return; }
        if (v && v.sel && v.sel.indexOf(otherIndex(s)) >= 0 && s.other && !v.other) { err.textContent = 'Upišite svoj odgovor u polje ispod.'; return; }
      }
      if (skip || !v) delete A[s.id]; else A[s.id] = v;
      var nx = neighbour(s.id, 1);
      CUR = nx.id; showStep();
    }
    var back = h('button', { type: 'button', class: 'kzu-btn ghost', text: 'Natrag', onclick: function () {
      var pv = neighbour(s.id, -1);
      if (pv) { CUR = pv.id; showStep(); } else showMode();
    } });
    var next = h('button', { type: 'button', class: 'kzu-btn pri', text: 'Dalje', onclick: function () { go(false); } });
    var nav = h('div', { class: 'kzu-nav' }, neighbour(s.id, -1) ? [next, back] : [next]);
    card.appendChild(nav);
    mount(card);
  }

  function showContact() {
    var p = path(), n = p.length;
    var C = A.kontakt || {};
    var card = h('div', { class: 'kzu-card' });
    var msg = MODE === 'poruka';
    if (!msg) card.appendChild(h('div', { class: 'kzu-prog' }, [
      h('div', { class: 'kzu-bar' }, [h('i', { style: 'width:' + Math.round(((n - 1) / n) * 100) + '%' })]),
      h('span', { class: 'kzu-cnt', text: 'Zadnje pitanje' })
    ]));
    card.appendChild(h('h2', { class: 'kzu-q', text: msg ? 'Ostavite poruku' : 'Gdje Vam se možemo javiti?' }));
    card.appendChild(h('p', { class: 'kzu-hint', text: msg ? 'Napišite što Vas zanima. Javljamo se unutar desetak dana.' : 'Javljamo se unutar desetak dana, s konkretnim prijedlogom prema Vašim odgovorima.' }));
    function fld(label, el, opt) {
      return h('div', { class: 'kzu-fld' }, [h('label', { class: 'kzu-lbl' }, [label, opt ? h('span', { class: 'kzu-opt-tag', text: '(neobavezno)' }) : null]), el]);
    }
    var ime = h('input', { type: 'text', autocomplete: 'name', placeholder: 'Ime i prezime' }); ime.value = C.ime || '';
    var mail = h('input', { type: 'email', autocomplete: 'email', placeholder: 'ime@primjer.hr' }); mail.value = C.mail || '';
    var firma = h('input', { type: 'text', autocomplete: 'organization', placeholder: 'Naziv firme, obrta ili udruge' }); firma.value = C.firma || '';
    var nap = h('textarea', { rows: '3', placeholder: MODE === 'poruka' ? 'Pitanje ili napomena' : 'Nešto što bismo trebali znati prije nego Vam se javimo' }); nap.value = C.nap || '';
    var hp = h('div', { class: 'kzu-hp', 'aria-hidden': 'true' }, [h('input', { type: 'text', tabindex: '-1', autocomplete: 'off', name: '_honey' })]);
    card.appendChild(fld('Ime i prezime', ime));
    card.appendChild(fld('E-mail', mail));
    card.appendChild(fld('Firma ili organizacija', firma, true));
    card.appendChild(fld(msg ? 'Pitanje' : 'Napomena', nap, true));
    card.appendChild(hp);
    var err = h('p', { class: 'kzu-err', role: 'alert' });
    card.appendChild(err);
    var send = h('button', { type: 'button', class: 'kzu-btn pri last', text: msg ? 'Pošalji poruku' : 'Pošalji odgovore' });
    var back = h('button', { type: 'button', class: 'kzu-btn ghost', text: 'Natrag', onclick: function () {
      A.kontakt = { ime: ime.value.trim(), mail: mail.value.trim(), firma: firma.value.trim(), nap: nap.value.trim() };
      var pv = neighbour('kontakt', -1); if (!pv) { showMode(); return; } CUR = pv.id; showStep();
    } });
    send.addEventListener('click', function () {
      if (BUSY) return;
      var d = { ime: ime.value.trim(), mail: mail.value.trim(), firma: firma.value.trim(), nap: nap.value.trim() };
      A.kontakt = d;
      if (hp.querySelector('input').value) { showDone(); return; }
      if (!d.ime) { err.textContent = 'Upišite ime i prezime.'; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.mail)) { err.textContent = 'Upišite ispravnu e-mail adresu.'; return; }
      err.textContent = '';
      submit(d, send, err);
    });
    card.appendChild(h('div', { class: 'kzu-nav' }, [send, back]));
    card.appendChild(h('p', { class: 'kzu-priv' }, ['Podatke koristimo samo da Vam odgovorimo. Više u ', h('a', { href: '/privatnost', text: 'Politici privatnosti' }), '.']));
    mount(card);
  }

  /* ---------- slanje ---------- */
  function answerText(s) {
    var a = A[s.id];
    if (!a) return '';
    if (s.type === 'text') return a.text || '';
    var parts = [];
    a.sel.forEach(function (i) {
      if (s.opts && i < s.opts.length) {
        var o = s.opts[i];
        parts.push(o.ask ? (o.t + (a.ask && a.ask[i] ? ': ' + a.ask[i] : '')) : o.t);
      } else parts.push('Drugo' + (a.other ? ': ' + a.other : ''));
    });
    return parts.join('; ');
  }
  function collect() {
    var rows = [['Način', MODE === 'detaljno' ? 'Detaljni upitnik' : (MODE === 'poruka' ? 'Samo poruka' : 'Kratki upit')]];
    path().forEach(function (s) {
      if (s.contact) return;
      var t = answerText(s);
      if (t) rows.push([s.q, t]);
    });
    return rows;
  }
  function plain(d, rows) {
    return rows.map(function (r) { return r[0] + '\n' + r[1]; }).join('\n\n') +
      '\n\nIme: ' + d.ime + '\nE-mail: ' + d.mail + (d.firma ? '\nFirma: ' + d.firma : '') + (d.nap ? '\n' + (MODE === 'poruka' ? 'Pitanje' : 'Napomena') + ': ' + d.nap : '');
  }
  function showDone() {
    var card = h('div', { class: 'kzu-card' }, [h('div', { class: 'kzu-done' }, [
      h('div', { class: 'kzu-tick' }),
      h('h2', { text: 'Hvala! Odgovori su poslani.' }),
      h('p', { text: 'Prema njima pripremamo konkretan prijedlog, a ne opću ponudu. Javljamo se unutar desetak dana.' })
    ])]);
    card.querySelector('.kzu-tick').innerHTML = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#171412" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 6.5"></polyline></svg>';
    mount(card);
  }
  function submit(d, btn, err) {
    BUSY = true;
    var label = btn.textContent; btn.textContent = 'Šaljem...'; btn.disabled = true;
    var rows = collect();
    var payload = {
      _subject: 'Upitnik: ' + d.ime + (d.firma ? ' (' + d.firma + ')' : ''),
      _replyto: d.mail,
      _template: 'table',
      _captcha: 'false',
      _autoresponse: 'Hvala na javljanju!\n\nZaprimili smo poruku i javljamo Vam se unutar desetak dana.\n\nLijep pozdrav,\nDora - Kužiš\nhttps://kuzis.hr'
    };
    rows.forEach(function (r) { payload[r[0]] = r[1]; });
    payload['Ime'] = d.ime;
    payload['E-mail'] = d.mail;
    if (d.firma) payload['Firma ili organizacija'] = d.firma;
    if (d.nap) payload[MODE === 'poruka' ? 'Pitanje' : 'Napomena'] = d.nap;

    var finished = false;
    function fail() {
      if (finished) return;
      BUSY = false; btn.textContent = label; btn.disabled = false;
      showFallback(d, rows);
    }
    var to = setTimeout(fail, 9000);
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(w3(payload))
    }).then(function (r) { return r.ok ? r.json().then(function (j) { return j && j.success === false ? Promise.reject(400) : j; }) : Promise.reject(r.status); })
      .then(function () { finished = true; clearTimeout(to); BUSY = false; showDone(); })
      .catch(function () { clearTimeout(to); fail(); });
  }

  /* Ako slanje ne uspije: odgovori ostaju na ekranu da ih osoba može kopirati ili otvoriti u Gmailu.
     (mailto: ne radi kad je Gmail samo otvoren u pregledniku, pa se ne koristi.) */
  function showFallback(d, rows) {
    var subject = 'Upitnik: ' + d.ime + (d.firma ? ' (' + d.firma + ')' : '');
    var body = plain(d, rows);
    var full = 'Za: ' + TO + '\nNaslov: ' + subject + '\n\n' + body;
    var card = h('div', { class: 'kzu-card' });
    card.appendChild(h('h2', { class: 'kzu-q', text: 'Slanje nije uspjelo' }));
    card.appendChild(h('p', { class: 'kzu-hint', text: 'Nešto je zapelo i upitnik se nije uspio poslati. Ako koristite Gmail, kliknite gumb "Otvori u Gmailu" i otvorit će se već složen mail sa svim Vašim odgovorima. Inače kliknite "Kopiraj odgovore" i pošaljite ih mailom na ' + TO + '.' }));
    var ta = h('textarea', { rows: '10', readonly: 'readonly', 'aria-label': 'Vaši odgovori' });
    ta.value = full;
    card.appendChild(ta);
    var note = h('p', { class: 'kzu-err', role: 'status' });
    var url = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(TO) + '&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    var tooLong = url.length > 6000;
    if (tooLong) url = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(TO) + '&su=' + encodeURIComponent(subject);
    function okMsg(t) { note.style.color = '#1B6B3A'; note.textContent = t; }
    function copy() {
      function manual() {
        ta.focus(); ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) {}
        if (ok) okMsg('Kopirano. Zalijepite u mail (Ctrl+V).');
        else { note.style.color = ''; note.textContent = 'Označite tekst iznad i kopirajte ga (Ctrl+C).'; }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(full).then(function () { okMsg('Kopirano. Zalijepite u mail (Ctrl+V).'); }, manual);
      } else manual();
    }
    var gm = h('a', { class: 'kzu-btn pri', href: url, target: '_blank', rel: 'noopener', text: 'Otvori u Gmailu',
      style: 'text-decoration:none;display:inline-block;text-align:center' });
    gm.addEventListener('click', function () {
      if (tooLong) { copy(); okMsg('Odgovori su kopirani. U Gmailu ih zalijepite u poruku (Ctrl+V).'); }
    });
    var cp = h('button', { type: 'button', class: 'kzu-btn', text: 'Kopiraj odgovore', onclick: copy });
    var row = h('div', { style: 'display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-start;align-items:center;margin:14px 0 6px' }, [gm, cp]);
    gm.style.margin = '0'; cp.style.margin = '0';
    card.insertBefore(row, ta);
    card.insertBefore(note, ta);
    mount(card);
  }

  /* ---------- pokretanje ---------- */
  function init() {
    root = document.getElementById('kz-upit');
    if (!root || root.getAttribute('data-ready')) return;
    root.setAttribute('data-ready', '1');
    root.innerHTML = '';
    /* 7. 12. 2026: upitnik se odmah otvara kao detaljni; showMode() ostaje u kodu, samo se ne poziva */
    start('detaljno');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* test pomagalo, ne koristi se na stranici */
  window.__kzu = { STEPS: STEPS, A: A, collect: collect };
})();
