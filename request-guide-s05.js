;
(() => {
'use strict';
const config = {
  "n": 5,
  "title": "Que vérifier avant de vous abonner ?",
  "intro": "Repérez qui vous facturera, ce que vous paierez sur la durée et les conditions pour mettre fin au contrat.",
  "choices": [
    [
      "Identifier le vendeur",
      "Comment savoir quelle entreprise me facturera cet abonnement de streaming ?",
      "Comparez le nom affiché dans le panier avec celui des conditions de vente. Une boutique d’applications peut gérer la facturation."
    ],
    [
      "Calculer le coût total",
      "Quels frais dois-je inclure pour comparer cette offre à un autre abonnement ?",
      "Comparez les deux offres sur les mêmes dates. Ajoutez les frais de départ et les mois au tarif normal après la promotion."
    ],
    [
      "Prévoir la résiliation",
      "Comment repérer la date limite de résiliation et les sommes qui resteraient dues ?",
      "Cherchez la durée minimale, le préavis et le mode de renouvellement dans les conditions proposées avant la souscription."
    ]
  ],
  "detail": [
    "Durée d’utilisation envisagée",
    "Un mois ou moins",
    "Quelques mois",
    "Un an ou plus",
    "Je ne sais pas encore"
  ],
  "reply": "Pouvez-vous m’indiquer un guide qui m’aidera à vérifier ces points dans les conditions de vente ?",
  "id": "S05",
  "host": "bestiptv-vip.com",
  "path": "/",
  "lang": "fr",
  "dynamic": false,
  "ui": [
    "Facultatif",
    "Relire le message",
    "Continuer sur WhatsApp",
    "Vous pourrez modifier le message dans WhatsApp avant de l’envoyer."
  ]
};
const styles = "#request-guide a.rg-guides{display:inline-flex;min-height:44px;background:transparent;color:#075d52;width:fit-content;padding:6px 1px;text-decoration:underline;text-underline-offset:3px;font-size:14px}#request-guide a.rg-guides:hover{color:#003f33} #request-guide, #request-guide * { box-sizing:border-box; letter-spacing:normal; text-transform:none; text-align:start; min-width:0; }\n#request-guide { color-scheme:light; font:400 16px/1.48 system-ui,-apple-system,\"Segoe UI\",sans-serif; display:grid; grid-template-columns:repeat(auto-fit,minmax(min(345px,100%),1fr)); max-width:1080px; width:calc(100% - 24px); margin:24px auto; padding:0; color:#152e36; background:#fff; border:1px solid #c9ded8; border-radius:20px; overflow-wrap:anywhere; isolation:isolate; box-shadow:0 12px 35px #0f39350d; }\n#request-guide .rg-pane { display:flex; flex-direction:column; gap:13px; padding:clamp(17px,2.4vw,32px); justify-content:center; border-radius:20px; }\n#request-guide .rg-check { background:#f0f9f5; }\n#request-guide h2 { color:#102f35; font:730 clamp(23px,2.25vw,30px)/1.16 system-ui,sans-serif; text-wrap:balance; margin:0; padding:0; }\n#request-guide p { color:#38545c; font:400 15px/1.5 system-ui,sans-serif; padding:0; margin:0; }\n#request-guide .rg-choices { display:grid; gap:7px; margin-top:3px; }\n#request-guide button,#request-guide select,#request-guide a { display:flex; align-items:center; gap:10px; cursor:pointer; padding:10px 13px; margin:0; border:1px solid #c1d3d5; border-radius:10px; background:#fff; color:#15343d; font:620 15px/1.35 system-ui,sans-serif; width:100%; min-height:46px; }\n#request-guide button::before { content:''; flex-shrink:0; height:15px; width:15px; border:1.5px solid #6b8c90; border-radius:50%; box-sizing:border-box; }\n#request-guide button[aria-pressed=true] { border-color:#007260; background:#e9f8f2; color:#005a49; }\n#request-guide button[aria-pressed=true]::before { border:4.5px solid #006653; background:#fff; }\n#request-guide button:hover,#request-guide select:hover { border-color:#006653; }\n#request-guide :focus-visible { outline:3px solid #1d58bb; outline-offset:3px; }\n#request-guide .rg-tip { border-left:3px solid #1b8c70; padding-left:13px; color:#1e4440; }\n#request-guide .rg-fields { display:grid; gap:9px; }\n#request-guide label { display:grid; gap:4px; font:650 14px/1.35 system-ui,sans-serif; color:#142f38; }\n#request-guide select { display:block; font-size:16px; font-weight:400; appearance:auto; padding:9px 10px; height:auto; text-overflow:ellipsis; }\n#request-guide a { background:#006653; color:white; justify-content:center; text-align:center; font-size:16px; min-height:50px; border:0; text-decoration:none; }\n#request-guide a::after { content:'→'; font-size:21px; line-height:1; color:inherit; }\n#request-guide a:hover { background:#004c3d; }\n#request-guide details,#request-guide .rg-note { display:block; color:#3e5a56; background:none; border:none; margin:0; padding:0; font:400 13px/1.42 system-ui,sans-serif; }\n#request-guide summary { display:list-item; color:#075d52; cursor:pointer; font:620 14px/1.45 system-ui,sans-serif; list-style:disclosure-closed inside; }\n#request-guide details[open] summary { list-style-type:disclosure-open; }\n#request-guide .rg-preview { font-size:14px; white-space:pre-line; padding:11px 0 0; color:#143431; }\n@media(max-width:450px){#request-guide{width:calc(100% - 16px); margin:16px auto} #request-guide .rg-pane{padding:15px;gap:11px}}\n";
function renderRequestGuide(c, mount, destination, css, demo = false) {
  const root = css ? mount.attachShadow({mode:'open'}) : mount;
  function element(parent, tag, klass, text) {
    const node = document.createElement(tag);
    if (klass) node.className = klass;
    if (text) node.textContent = text;
    parent.append(node);
    return node;
  }
  if (css) element(root, 'style', '', css);
  const section = element(root, 'section');
  section.id = 'request-guide';
  section.lang = c.lang;
  section.setAttribute('aria-labelledby', 'rg-heading');
  const left = element(section, 'div', 'rg-pane');
  element(left, 'h2', '', c.title).id = 'rg-heading';
  element(left, 'p', '', c.intro);
  const list = element(left, 'div', 'rg-choices');
  list.setAttribute('role','group');
  list.setAttribute('aria-labelledby','rg-heading');
  const help = element(left, 'a', 'rg-guides', "Les 40 guides Fire TV et Downloader");
  help.href = "/aide-fire-tv/code-downloader-zuno-5032723.html";
  const right = element(section, 'div', 'rg-pane rg-check');
  const tip = element(right, 'p', 'rg-tip');
  tip.setAttribute('aria-live','polite');
  const guide = c.n === 24;
  let index = 0;
  function signal(event) {
    if (demo) return;
    window.dispatchEvent(new CustomEvent('iptv-inquiry', {
      detail:{source:c.id,variant:'B',event,intent:index+1}
    }));
  }
  const buttons = c.choices.map(([label], i) => {
    const button = element(list, 'button', '', label);
    button.type = 'button';
    button.addEventListener('click', () => { index=i; update(); signal('choose'); });
    return button;
  });
  const fields = [];
  let preview;
  if (!guide) {
    const holder = element(right,'div','rg-fields');
    for (const [label, ...options] of [c.device, c.detail].filter(Boolean)) {
      const field = element(holder,'label','',label);
      const select = element(field, 'select');
      element(select,'option','',c.ui[0]).value = '';
      for (const option of options) element(select,'option','',option);
      fields.push({label, select});
      select.addEventListener('change', update);
    }
    const details = element(right,'details');
    element(details,'summary','',c.ui[1]);
    preview = element(details,'p','rg-preview');
  }
  const action = element(right,'a','rg-action');
  if (!guide) {
    action.rel = 'noopener noreferrer';
    action.referrerPolicy = 'no-referrer';
    element(right,'p','rg-note',c.ui[3]);
  }
  action.addEventListener('click', e => {
    if (demo) { e.preventDefault(); return; }
    signal(guide ? 'open_guide' : 'open_whatsapp');
  });
  function update() {
    buttons.forEach((b,i) => b.setAttribute('aria-pressed',String(i===index)));
    const choice = c.choices[index];
    tip.textContent = choice[2];
    let href;
    if (guide) {
      action.textContent = choice[1];
      href = choice[3];
    } else {
      action.textContent = c.ui[2];
      const message = [choice[1]];
      for (const {label,select} of fields) {
        if (select.value) message.push(label+' — '+select.value);
      }
      message.push(c.reply,'['+c.id+'-B-'+(index+1)+' · '+c.host+']');
      const body = message.join('\n');
      preview.textContent = body;
      href = 'https://wa.me/'+destination+'?text='+encodeURIComponent(body);
    }
    action.href = demo ? '#apercu' : href;
    if (demo) action.dataset.example = guide ? href : preview.textContent;
  }
  update();
  if (!demo && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { observer.disconnect(); signal('visible'); }
    });
    observer.observe(mount);
    return () => observer.disconnect();
  }
  return () => {};
}
// The footer is still being parsed when the home guide runs.
const contact = document.currentScript?.dataset.contact;
function requestDestination() {
  const match = contact?.match(/^https:\/\/wa\.me\/([1-9][0-9]{6,14})$/);
  if (match) return match[1];
  const phones = new Set();
  for (const link of document.querySelectorAll('a[href^="https://wa.me/"], a[href^="https://api.whatsapp.com/"]')) {
    if (link.closest('#iptv-request-mount')) continue;
    const url = new URL(link.href);
    const number = url.hostname==='wa.me' ? url.pathname.slice(1) : url.searchParams.get('phone');
    if (number && /^[1-9][0-9]{6,14}$/.test(number)) phones.add(number);
  }
  return phones.size === 1 ? [...phones][0] : null;
}
function startRequestGuide(c, css) {
  const host = location.hostname.replace(/^www\./,'');
  if (host !== c.host.replace(/^www\./,'') && !['localhost','127.0.0.1','[::1]'].includes(host) && !host.endsWith('.vercel.app')) return;
  let mount, stop, scheduled = false;
  function check() {
    scheduled = false;
    const active = (location.pathname.replace(/\/+$/,'') || '/') === c.path &&
      document.documentElement.lang.toLowerCase().split('-')[0] === c.lang.toLowerCase().split('-')[0];
    if (mount && (!active || !mount.isConnected)) {
      if (stop) stop();
      mount.remove();
      mount = null;
    }
    if (!active || mount || document.getElementById('iptv-request-mount')) return;
    const h = document.querySelector('h1');
    if (!h) return;
    const after = c.n===7 ? h.parentElement.querySelector('.reseller-actions') :
      h.closest(c.n===5 ? 'header.intro' : c.n===45 ? '.nf-hero' : 'section');
    if (!after) return;
    const number = c.n===24 ? '' : requestDestination();
    if (c.n!==24 && !number) return;
    mount = document.createElement('div');
    mount.id = 'iptv-request-mount';
    stop = renderRequestGuide(c,mount,number,css);
    after.after(mount);
  }
  function queueCheck() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(check);
  }
  check();
  if (c.dynamic) {
    new MutationObserver(queueCheck).observe(document.documentElement,{
      subtree:true,childList:true,attributes:true,attributeFilter:['lang']
    });
    window.addEventListener('popstate',queueCheck);
    window.addEventListener('pageshow',queueCheck);
  }
}
if (!contact && document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded',() => startRequestGuide(config,styles),{once:true});
} else {
  startRequestGuide(config,styles);
}
})();
