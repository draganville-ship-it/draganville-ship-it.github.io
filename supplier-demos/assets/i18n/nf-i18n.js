/* Northfield demos — French (FR-CA) layer.
   English stays the source. When the language is French this script translates
   what the pages render (text, labels, e-mail drafts) from the dictionaries in
   fr-*.js, and reformats prices, numbers and dates. Loaded on every demo page. */
(function () {
  var KEY = 'nf-lang';
  var qs = new URLSearchParams(location.search).get('lang');
  var stored = null; try { stored = localStorage.getItem(KEY); } catch (e) {}
  var lang = (qs === 'fr' || qs === 'en') ? qs : (stored === 'fr' || stored === 'en') ? stored : ((navigator.language || '').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en');
  if (qs === 'fr' || qs === 'en') { try { localStorage.setItem(KEY, lang); } catch (e) {} }
  var FR = lang === 'fr';
  var D = window.NF_FR_DICT || {};
  var BUILD = /\/build\//.test(location.pathname);
  var Dl = {}; Object.keys(D).forEach(function (k) { var l = k.toLowerCase(); if (!(l in Dl)) Dl[l] = D[k]; });
  var NB = ' ';

  /* ---------- number, price and date formats ---------- */
  var MON = { Jan: 'janv.', Feb: 'févr.', Mar: 'mars', Apr: 'avr.', May: 'mai', Jun: 'juin', Jul: 'juill.', Aug: 'août', Sep: 'sept.', Oct: 'oct.', Nov: 'nov.', Dec: 'déc.' };
  var MONL = { January: 'janvier', February: 'février', March: 'mars', April: 'avril', May: 'mai', June: 'juin', July: 'juillet', August: 'août', September: 'septembre', October: 'octobre', November: 'novembre', December: 'décembre' };
  var DAYS = { Monday: 'lundi', Tuesday: 'mardi', Wednesday: 'mercredi', Thursday: 'jeudi', Friday: 'vendredi', Saturday: 'samedi', Sunday: 'dimanche' };
  var MONRE = 'January|February|March|April|May|June|July|August|September|October|November|December';
  function time(h, m, ap) { h = +h % 12 + (/p/i.test(ap) ? 12 : 0); return h + NB + 'h' + (m && m !== '00' ? NB + m : ''); }
  function fmt(s) {
    if (!/\d/.test(s)) return s;
    return s
      .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? (\d{1,2}), (\d{4})/g, function (_, m, d, y) { return (d === '1' ? '1er' : d) + ' ' + (MONL[_.split(' ')[0]] || MON[m]) + ' ' + y; })
      .replace(new RegExp('\\b(' + MONRE + ') (\\d{4})\\b', 'g'), function (_, m, y) { return MONL[m] + ' ' + y; })
      .replace(/(\d{1,2})(?::(\d{2}))? ?(a\.m\.|p\.m\.)( ET| MT)?/g, function (_, h, m, ap, tz) { return time(h, m, ap) + (tz ? ' (' + (tz === ' ET' ? 'HE' : 'HR') + ')' : ''); })
      .replace(/\$(\d{1,3}(?:,\d{3})*|\d+)(\.\d{2})?/g, function (_, i, d) { return i.replace(/,/g, NB) + (d ? ',' + d.slice(1) : '') + NB + '$'; })
      .replace(/(\d),(\d{3})(?!\d)/g, '$1' + NB + '$2')
      .replace(/(\d)\.(\d+)(?=\s?(?:cm|mm|kg|g\b|in\b|oz|po\b|%|\$))/g, '$1,$2')
      .replace(/(\d)%/g, '$1' + NB + '%')
      .replace(/(\d) in\b/g, '$1 po');
  }

  /* ---------- grammar helpers ---------- */
  var NOUN = { 'case': ['caisse', 'caisses'], box: ['boîte', 'boîtes'], dozen: ['douzaine', 'douzaines'], pack: ['paquet', 'paquets'], pair: ['paire', 'paires'], 'hard hat': ['casque', 'casques'], shield: ['écran', 'écrans'], product: ['produit', 'produits'], result: ['résultat', 'résultats'], line: ['ligne', 'lignes'], unit: ['unité', 'unités'], page: ['page', 'pages'], each: ['unité', 'unités'], item: ['article', 'articles'] };
  function noun(w, plural) { w = w.toLowerCase().replace(/^boxs$/, 'box').replace(/^boxes$/, 'box').replace(/s$/, ''); if (w === 'ca') w = 'case'; var n = NOUN[w] || NOUN[w + 's']; return n ? n[plural ? 1 : 0] : null; }
  var NOUNRE = 'cases?|box(?:es|s)?|dozens?|packs?|pairs?|hard hats?|shields?|products?|results?|lines?|units?|pages?|items?';
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function low(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function isUp(s) { return /[A-Z]/.test(s) && s === s.toUpperCase() && /[A-Z]{3}/.test(s); }

  /* things that are the same in both languages */
  var PASS = [
    /^[^A-Za-zÀ-ÿ]*$/,
    /^[A-Z0-9][A-Z0-9 .,\-\/:+%×–—()#\[\]]*$/,                       // item numbers, ratings, sizes
    /^(?:[\d\s.,×½¾–+\-−°()\/]|cm|mm|kg|g|oz|in|V|°C|dB|·)+$/,          // measurements
    /^p\. ?\d+(?: →)?$/, /^“.*”$/, /^\S+@\S+$/, /^[\w.-]+\.ca$/,
    /^(?:Mississauga|Laval|Calgary)(?:, (?:ON|QC|AB))?(?: [A-Z]\d[A-Z] \d[A-Z]\d)?$/,
    /^(?:Unit 4 – 2280 Argentia Road|1875 boul\. Industriel|Bay 9 – 4410 72 Avenue SE)(?:, .*)?$/,
    /^(?:Dana Kowalczyk|Freepik|Northfield|NORTHFIELD|SAFETY SUPPLY|Northfield Safety Supply(?: Inc\.)?|Visa|Mastercard|PVC|HDPE|PET|Doc\. PSS-[\w-]+|NF[PS]-[\w]+|Q-\d{4}-\d+)$/,
    /^Website quote form <.*>$/,
    new RegExp('^(?:' + MONRE + ') \\d{4}$')
  ];
  function pass(s) { for (var i = 0; i < PASS.length; i++) if (PASS[i].test(s)) return true; return false; }

  var PAT = [
    [new RegExp('^([\\d,.]+(?:[–-][\\d,.]+|\\+)?) (' + NOUNRE + ')( total)?$', 'i'), function (m) { var n = noun(m[2], m[1] !== '1'); return n && m[1] + ' ' + n + (m[3] ? ' au total' : ''); }],
    [/^(case|box|dozen|pack) of (\d+)(?: (hard hats|pairs|shields))?$/i, function (m) { var u = noun(m[1]), w = m[3] ? ' ' + noun(m[3], true) : ''; var r = u + ' de ' + m[2] + w; return /^[A-Z]/.test(m[1]) ? cap(r) : r; }],
    [/^Sold by the (case|box|dozen|pack) of (\d+) (hard hats|pairs|shields)$/, function (m) { return 'Vendu à la ' + noun(m[1]).replace('paquet', 'paquet') + ' de ' + m[2] + ' ' + noun(m[3], true); }],
    [/^(case|box|dozen|pack) = (\d+) (hard hats|pairs|shields)$/, function (m) { return noun(m[1]) + ' = ' + m[2] + ' ' + noun(m[3], true); }],
    [/^(\$[\d.,]+)(?: \/ (\w+))? at (\d+)\+ (\w+)$/, function (m) { return m[1] + (m[2] ? ' / ' + noun(m[2]) : '') + ' à partir de ' + m[3] + ' ' + noun(m[4], true); }],
    [/^(\$[\d.,]+) \/ (each|pair|dozen|case|box|pack|unit)$/, function (m) { return m[1] + ' / ' + noun(m[2]); }],
    [/^(\$[\d.,]+) \+ (.+)$/, function (m) { var r = T(m[2]); return r && m[1] + ' + ' + r; }],
    [/^\/ (each|pair|dozen|case|box|pack|unit)$/, function (m) { return '/ ' + noun(m[1]); }],
    [/^Per (each|pair|dozen|case|box|pack|unit)$/, function (m) { return 'Par ' + noun(m[1]); }],
    [/^Qty \((cases|boxs|boxes|dozens|packs)(?: of (\d+))?\)$/, function (m) { return 'Qté (' + noun(m[1], true) + (m[2] ? ' de ' + m[2] : '') + ')'; }],
    [/^Quantity \((cases|boxs|boxes|dozens|packs|units)\)$/, function (m) { return 'Quantité (' + noun(m[1], true) + ')'; }],
    [/^Price, (\d+[–-]\d+) (\w+)$/, function (m) { return 'Prix, ' + m[1] + ' ' + noun(m[2], true); }],
    [/^(\d+) of (\d+) selected$/, function (m) { return m[1] + ' sur ' + m[2] + ' sélectionnés'; }],
    [/^(\d+) of (\d+) (colours|lenses|lenss|sizes|visors) in stock$/, function (m) { return m[1] + ' ' + ({ colours: 'couleurs', lenses: 'lentilles', lenss: 'lentilles', sizes: 'tailles', visors: 'visières' })[m[3]] + ' sur ' + m[2] + ' en stock'; }],
    [/^Compare (\d+) products$/, function (m) { return 'Comparer ' + m[1] + ' produits'; }],
    [/^Request a quote for all (\d+)$/, function (m) { return 'Demander une soumission pour les ' + m[1]; }],
    [/^Request a quote for both$/, function () { return 'Demander une soumission pour les deux'; }],
    [/^Add (\d+) more to compare$/, function (m) { return 'Ajoutez-en ' + m[1] + ' de plus pour comparer'; }],
    [/^Shop (\d+) products? →$/, function (m) { return 'Voir ' + (m[1] === '1' ? 'le produit' : 'les ' + m[1] + ' produits') + ' →'; }],
    [/^Results for “(.*)”$/, function (m) { return 'Résultats pour « ' + m[1] + ' »'; }],
    [/^See all results for “(.*)”$/, function (m) { return 'Voir tous les résultats pour « ' + m[1] + ' »'; }],
    [/^No quick matches — search all for “(.*)”$/, function (m) { return 'Aucune suggestion — rechercher « ' + m[1] + ' » partout'; }],
    [/^No products match “(.*)”$/, function (m) { return 'Aucun produit ne correspond à « ' + m[1] + ' »'; }],
    [/^(\S+) added to your quote list$/, function (m) { return m[1] + ' ajouté à votre liste de soumission'; }],
    [/^Compatible with (.+)\.$/, function (m) { var r = T(m[1]); return r && 'Compatible avec : ' + r + '.'; }],
    [/^View (.+)$/, function (m) { var r = T(m[1]); return r && 'Voir : ' + r; }],
    [/^(Height|Length|Width) (\d+ mm)$/, function (m) { return ({ Height: 'Hauteur', Length: 'Longueur', Width: 'Largeur' })[m[1]] + ' ' + m[2]; }],
    [/^(NSS-[\w-]+)-\[(colour|lens|size|visor)\]$/, function (m) { return m[1] + '-[' + ({ colour: 'couleur', lens: 'lentille', size: 'taille', visor: 'visière' })[m[2]] + ']'; }],
    [/^Mfr\. part # (\S+)$/, function (m) { return 'Nº de pièce du fabricant' + NB + ': ' + m[1]; }],
    [/^(.+), white, orange, red and blue$/, function (m) { var r = T(m[1]); return r && r + ', blanc, orange, rouge et bleu'; }],
    [/^(NSS-[\w-]+) (?![—·])([^—·]+)$/, function (m) { var r = T(m[2]); return r && r + ' ' + m[1]; }],
    [/^(\d+) products from the online catalog$/, function (m) { return m[1] + ' produits du catalogue en ligne'; }],
    [/^Please send the certificate of conformity for (NSS-\S+) — (.+)\.$/, function (m) { var r = T(m[2]); return r && 'Veuillez m’envoyer le certificat de conformité pour ' + m[1] + ' — ' + r + '.'; }],
    [/^Rev\. (\w)$/, function (m) { return 'Rév. ' + m[1]; }],
    [/^Page (\d+) of (\d+)$/, function (m) { return 'Page ' + m[1] + ' de ' + m[2]; }],
    [/^(Section|Option) (\d+)$/, function (m) { return m[0]; }],
    [/^ETA (.+)$/, function (m) { return 'Arrivée prévue : ' + m[1]; }],
    [/^Back-ordered · ETA (.+)$/, function (m) { return 'En rupture de stock · arrivée prévue : ' + m[1]; }],
    [/^Ship to (.+)$/, function (m) { return 'Livraison au ' + m[1]; }],
    [/^New quote request (Q-[\d-]+) — (.+)$/, function (m) { return 'Nouvelle demande de soumission ' + m[1] + ' — ' + m[2]; }],
    [/^Thanks, (.+)\. A copy of your request has been sent to$/, function (m) { return 'Merci, ' + m[1] + '. Une copie de votre demande a été envoyée à'; }],
    [new RegExp('^(?:(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), )?(' + MONRE + ') (\\d{1,2}) by (noon|\\d+ [ap]\\.m\\.) ET$'), function (m) { return (m[1] ? DAYS[m[1]] + ' ' : '') + (m[3] === '1' ? '1er' : m[3]) + ' ' + MONL[m[2]] + ' avant ' + (m[4] === 'noon' ? 'midi' : m[4]) + ' (HE)'; }],
    [/^(today|tomorrow) by (noon|\d+ [ap]\.m\.) ET$/, function (m) { return (m[1] === 'today' ? 'aujourd’hui' : 'demain') + ' avant ' + (m[2] === 'noon' ? 'midi' : m[2]) + ' (HE)'; }],
    [/^Reply within one business day\. Received (.+)$/, function (m) { return 'Réponse dans un délai d’un jour ouvrable. Reçue le ' + m[1]; }],
    [/^Your rep confirms availability at the closest distribution centre and prices freight to (.+)\.$/, function (m) { return 'Votre représentant confirme la disponibilité au centre de distribution le plus proche et établit le prix du transport vers ' + m[1] + '.'; }],
    [/^Your rep confirms availability at the closest distribution centre and books a pick-up time at (.+)\.$/, function (m) { return 'Votre représentant confirme la disponibilité au centre de distribution le plus proche et fixe une heure de ramassage à ' + m[1] + '.'; }],
    [/^Note: (.*)$/, function (m) { return 'Note : ' + m[1]; }],
    [/^Unopened (\w+) may be returned within 30 days with an RMA number\.$/, function (m) { return 'Les ' + noun(m[1], true) + ' non ouvert' + (/dozen|case|box/.test(m[1]) ? 'es' : 's') + ' peuvent être retourné' + (/dozen|case|box/.test(m[1]) ? 'es' : 's') + ' dans les 30 jours avec un numéro d’autorisation de retour.'; }],
    [/^The (.+) is rated$/, function (m) { var r = T(m[1]); return r && 'Le modèle « ' + r + ' » est classé'; }],
    [/^Photos show (\w+)\. Everything except the (\w+) is identical\.$/, function (m) { var c = T(cap(m[1])), o = T(cap(m[2])); return c && o && 'Les photos montrent le modèle ' + low(c) + '. Tout est identique, sauf : ' + low(o) + '.'; }],
    [/^shown in (\w+)$/, function (m) { var c = T(cap(m[1])); return c && 'modèle ' + low(c) + ' illustré'; }],
    [/^Shown in (\w+)\.$/, function (m) { var c = T(cap(m[1])); return c && 'Modèle ' + low(c) + ' illustré.'; }],
    [/^Shown in (\w+)\. Construction is identical in all colours\.$/, function (m) { var c = T(cap(m[1])); return c && 'Modèle ' + low(c) + ' illustré. La fabrication est identique dans toutes les couleurs.'; }],
    [/^((?:CSA|ANSI|EN)[\w\/ .\-+;:,()—]*)$/, function (m) { return m[1].replace(/\bType\b/g, 'type').replace(/\bCLASS\b/g, 'CLASSE').replace(/\bClass\b/g, 'classe').replace(/\bTYPE\b/g, 'TYPE'); }],
    [/^([\d½¾−+][^A-Za-z]*(?:°C)?) to ([\d½¾−+].*)$/, function (m) { return m[1] + ' à ' + m[2]; }],
    [/^(\d+ g \(\d+ oz\)) with suspension$/, function (m) { return m[1] + ' avec la coiffe'; }],
    [/^(\d+)% (restocking.*)$/, function (m) { var r = T('% ' + m[2]); return r && m[1] + NB + r; }],
    [/^(.+) \((\d+)\)$/, function (m) { var r = Tp(m[1]); return r && r + ' (' + m[2] + ')'; }],
    [/^Hello (.+),$/, function (m) { return 'Bonjour,'; }]
  ];

  var cache = {};
  function T(s) { if (s in cache) return cache[s]; var r = T0(s); cache[s] = r; return r; }
  function Tp(s) { var t = s.trim(); if (!t) return s; var r = T(t); if (r == null && pass(t)) r = t; return r == null ? null : s.replace(t, function () { return r; }); }
  function join(s, sep, out) { var parts = s.split(sep), res = []; for (var i = 0; i < parts.length; i++) { var r = Tp(parts[i]); if (r == null) return null; res.push(r); } return res.join(out || sep); }
  function T0(s) {
    var r, m, i;
    if (s in D) return D[s];
    if (/\.$/.test(s) && (r = D[s.slice(0, -1)]) != null) return r + '.';
    if (isUp(s) && (r = Dl[s.toLowerCase()]) != null) return r.toUpperCase();
    if ((r = D[cap(s)]) != null) return low(r);
    if ((r = D[low(s)]) != null) return cap(r);
    if ((r = Dl[s.toLowerCase()]) != null) return r;
    for (i = 0; i < PAT.length; i++) if ((m = PAT[i][0].exec(s))) { r = PAT[i][1](m); if (r != null) return r; }
    if ((m = /^([·—,;:]) (.+)$/.exec(s))) { r = Tp(m[2]); if (r != null) return m[1] + ' ' + r; }
    if ((m = /^(.+) ([·—→*:])$/.exec(s))) { r = Tp(m[1]); if (r != null) return r + (m[2] === ':' ? NB : ' ') + m[2]; }
    if ((m = /^(.+):$/.exec(s))) { r = Tp(m[1]); if (r != null) return r + NB + ':'; }
    if ((m = /^← (.+)$/.exec(s))) { r = Tp(m[1]); if (r != null) return '← ' + r; }
    var seps = [' | ', ' — ', ' · '];
    for (i = 0; i < seps.length; i++) if (s.indexOf(seps[i]) > 0) { r = join(s, seps[i]); if (r != null) return r; }
    if (s.indexOf(': ') > 0) { i = s.indexOf(': '); var a = Tp(s.slice(0, i)), b = Tp(s.slice(i + 2)); if (a != null && b != null) return a + NB + ': ' + b; }
    if ((m = /^\((.+)\)$/.exec(s))) { r = Tp(m[1]); if (r != null) return '(' + r + ')'; }
    if ((m = /^(.+) \((.+)\)$/.exec(s))) { var x = Tp(m[1]), y = Tp(m[2]); if (x != null && y != null) return x + ' (' + y + ')'; }
    if (s.indexOf(', ') > 0) { i = s.lastIndexOf(', '); var c = Tp(s.slice(0, i)), d = Tp(s.slice(i + 2)); if (c != null && d != null && !(pass(s.slice(0, i)) && pass(s.slice(i + 2)))) return c + ', ' + (/^[A-Z][a-z]/.test(d) && !/^[A-Z][a-z]/.test(s.slice(i + 2)) ? low(d) : d); }
    return null;
  }
  function tr(s) { // full string, keeps surrounding white space
    var t = s.replace(/\s+/g, ' ').trim(); if (!t) return s;
    var r = T(t); var out = fmt(r == null ? t : r);
    if (out === t) return s;
    return (/^\s/.test(s) ? ' ' : '') + out + (/\s$/.test(s) ? ' ' : '');
  }
  function mail(href) { // translate an e-mail draft
    try {
      var i = href.indexOf('?'); if (i < 0) return href;
      var out = href.slice(0, i) + '?' + href.slice(i + 1).split('&').map(function (kv) {
        var j = kv.indexOf('='), k = kv.slice(0, j), v = decodeURIComponent(kv.slice(j + 1));
        v = v.split('\n').map(function (line) {
          var m = /^(\s*)(.*?)(\s*)$/.exec(line); if (!m[2]) return line;
          var body = m[2], r = T(body);
          if (r == null && (m = /^(.*?)(:\s*_*\s*)$/.exec(body))) { var a = T(m[1]); if (a != null) r = a + NB + m[2]; }
          if (r == null) { var parts = body.split(/( {3,})/), ok = true, res = parts.map(function (p) { if (/^ +$/.test(p) || !p) return p; var mm = /^(.*?)(:\s*_*\s*)$/.exec(p), q = mm ? T(mm[1]) : Tp(p); if (q == null) { ok = false; return p; } return mm ? q + NB + mm[2] : q; }); if (ok) r = res.join(''); }
          if (r == null && (m = /^(.*?): (.+)$/.exec(body))) { var pre = T(m[1]); if (pre != null) r = pre + NB + ': ' + (T(m[2]) || m[2]); }
          return line.replace(body, function () { return fmt(r == null ? body : r); });
        }).join('\n');
        return k + '=' + encodeURIComponent(v);
      }).join('&');
      return out;
    } catch (e) { return href; }
  }

  /* ---------- DOM pass ---------- */
  var ATTR = ['placeholder', 'aria-label', 'title', 'alt'];
  var done = new WeakMap(), busy = false;
  function text(n) {
    var p = n.parentNode; if (!p || /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(p.nodeName)) return;
    var v = n.nodeValue; if (done.get(n) === v) return;
    var r = tr(v); if (r !== v) n.nodeValue = r; done.set(n, r);
  }
  function el(e) {
    if (/^(SCRIPT|STYLE|TEXTAREA)$/.test(e.nodeName) || (e.hasAttribute && e.hasAttribute('data-noi18n'))) return;
    for (var i = 0; i < ATTR.length; i++) { var a = ATTR[i], v = e.getAttribute && e.getAttribute(a); if (v) { var r = tr(v); if (r !== v) e.setAttribute(a, r); } }
    if (e.nodeName === 'A') { var h = e.getAttribute('href') || ''; if (/(?:spec\/NSS-[\w-]+|Northfield-Safety-Supply-Catalog-2027)(?<!-fr)\.pdf$/.test(h)) { h = h.replace(/\.pdf$/, '-fr.pdf'); e.setAttribute('href', h); }
      else if (BUILD && /^https:\/\/draganville-ship-it\.github\.io\/supplier-demos\//.test(h) && !/\.pdf$|lang=/.test(h)) { h += (h.indexOf('?') < 0 ? '?' : '&') + 'lang=fr'; e.setAttribute('href', h); } if (/^mailto:.*\?/.test(h) && !e.__nfm) { var nh = mail(h); e.__nfm = 1; if (nh !== h) e.setAttribute('href', nh); } }
    if (e.nodeName === 'INPUT' && /^(submit|button)$/.test(e.type) && e.value) { var rv = tr(e.value); if (rv !== e.value) e.value = rv; }
    // search highlights split a phrase into pieces: translate the whole phrase
    if (e.querySelector && e.firstElementChild && e.firstElementChild.nodeName === 'MARK' || (e.children && e.children.length && [].every.call(e.childNodes, function (c) { return c.nodeType === 3 || c.nodeName === 'MARK'; }))) {
      var whole = T(e.textContent.replace(/\s+/g, ' ').trim()); if (whole != null) { e.textContent = fmt(whole); return; }
    }
    for (var c = e.firstChild; c; c = c.nextSibling) { if (c.nodeType === 3) text(c); else if (c.nodeType === 1) el(c); }
  }
  function title() { var t = document.title, r = tr(t); if (r !== t) document.title = r; }
  function run(root) { if (busy) return; busy = true; try { if (root.nodeType === 3) text(root); else if (root.nodeType === 1) el(root); title(); } finally { busy = false; } }

  /* ---------- language switch ---------- */
  function setLang(l) { try { localStorage.setItem(KEY, l); } catch (e) {} var u = new URL(location.href); u.searchParams.delete('lang'); location.replace(u.toString()); if (u.toString() === location.href) location.reload(); }
  function addSwitch() {
    if (document.getElementById('nfLang') || /\/build\//.test(location.pathname)) return;
    var host = document.querySelector('.util-r') || document.querySelector('header.top .tlinks') || document.querySelector('header.bar');
    var w = document.createElement('span'); w.id = 'nfLang'; w.setAttribute('data-noi18n', ''); w.setAttribute('role', 'group'); w.setAttribute('aria-label', 'Langue / Language');
    w.innerHTML = '<button type="button" data-l="fr" lang="fr" aria-pressed="' + FR + '">FR</button><button type="button" data-l="en" lang="en" aria-pressed="' + !FR + '">EN</button>';
    w.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && b.dataset.l !== lang) setLang(b.dataset.l); });
    if (!document.getElementById('nfLangCss')) {
      var st = document.createElement('style'); st.id = 'nfLangCss';
      st.textContent = '#nfLang{display:inline-flex;border:1px solid rgba(255,255,255,.45);border-radius:3px;overflow:hidden;flex:none;margin-left:10px;vertical-align:middle}#nfLang button{font:700 11.5px/1 inherit;font-family:inherit;letter-spacing:.04em;padding:6px 8px;border:0;background:transparent;color:#fff;cursor:pointer;min-width:32px}#nfLang button[aria-pressed=true]{background:#fff;color:#14284b}#nfLang.float{position:fixed;right:12px;top:12px;z-index:90;background:#14284b;border-color:#14284b;box-shadow:0 2px 8px rgba(0,0,0,.2)}header.bar #nfLang{margin:0}@media (max-width:420px){header.bar #nfLang button{min-width:25px;padding:6px 4px;font-size:11px}header.bar .b{padding:0 8px}header.bar .pg{padding:4px 7px}header.bar .brand{gap:6px}header.bar .brand b{font-size:12.5px;letter-spacing:.03em}}';
      document.head.appendChild(st);
    }
    if (host && host.matches('header.bar')) { var sp = host.querySelector('.sp'); host.insertBefore(w, sp ? sp.nextSibling : null); }
    else if (host) host.appendChild(w);
    else if (document.body) { w.className = 'float'; document.body.appendChild(w); }
  }

  /* ---------- search in French ---------- */
  function hay(o) { // French words for a product or part, so French searches find it
    if (!FR || !o) return '';
    var out = [], push = function (v) { if (typeof v === 'string') { var r = T(v); if (r) out.push(r); } else if (Array.isArray(v)) v.forEach(push); };
    ['name', 'short', 'lede', 'applications', 'series', 'pack', 'optLabel'].forEach(function (k) { push(o[k]); });
    push(o.badges); push(o.features); (o.options || []).forEach(function (x) { push(x.name); }); (o.specs || []).forEach(function (g) { push(g[0]); (g[1] || []).forEach(push); });
    return ' ' + out.join(' ').toLowerCase();
  }

  window.NF_I18N = { lang: lang, fr: FR, t: function (s) { if (!FR) return s; var r = T(s); return fmt(r == null ? s : r); }, raw: T, pass: pass, apply: function (root) { if (FR) run(root || document.documentElement); }, hay: hay, mail: function (h) { return FR ? mail(h) : h; } };
  document.documentElement.setAttribute('data-lang', lang);

  function boot() {
    addSwitch();
    if (!FR) return;
    document.documentElement.lang = 'fr-CA';
    run(document.documentElement);
    new MutationObserver(function (ms) {
      if (busy) return;
      for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (m.type === 'characterData') run(m.target); else if (m.type === 'attributes') { if (m.target.nodeType === 1) { if (m.attributeName === 'href') m.target.__nfm = 0; run(m.target); } } else for (var j = 0; j < m.addedNodes.length; j++) run(m.addedNodes[j]); }
      if (!document.getElementById('nfLang')) addSwitch();
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR.concat(['href', 'value']) });
  }
  if (FR) { // avoid a flash of English while the page renders
    var hide = document.createElement('style'); hide.textContent = 'body{visibility:hidden}'; document.documentElement.appendChild(hide);
    var show = function () { if (hide.parentNode) hide.parentNode.removeChild(hide); };
    setTimeout(show, 1500);
    document.addEventListener('DOMContentLoaded', function () { setTimeout(function () { boot(); show(); }, 0); });
  } else {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 0); });
    new MutationObserver(function () { if (document.body && !document.getElementById('nfLang')) addSwitch(); }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
