const translations = {
  fr: {
    slogan: 'Par l’Afrique, pour l’Afrique.',
    home: 'BAZARA',
    about: 'Qui sommes-nous ?',
    teamNav: 'Responsables',
    details: 'Détails',
    contacts: 'Contacts',
    whatWeDo: 'Ce que nous faisons',
    whatWeDoCopy:
      'Nous développons une plateforme qui a pour objectif de centraliser le commerce en ligne à Madagascar, en permettant aux commerçants et aux particuliers d’acheter et de vendre facilement leurs produits . Elle vise à simplifier la recherche de produits pour les acheteurs, tout en offrant aux vendeurs une meilleure visibilité et des opportunités de mise en avant de leurs offres.',
    identity:
      'BAZARA est une initiative africaine née à Madagascar, portée par une équipe qui croit au potentiel économique du continent.',
    mission: 'Notre but',
    missionCopy:
      'Accompagner les commerçants et les particuliers en facilitant les échanges commerciaux à Madagascar. À terme, nous souhaitons étendre BAZARA à d’autres pays du continent et favoriser les échanges entre les pays africains eux-mêmes.',
    founders: 'Les cofondateurs',
    ceo: 'Cofondateur · CEO',
    architect: 'Cofondateur · Chief Architect',
    associate: 'Associé',
    market: 'Marché',
    marketCopy:
      'Achat et vente entre particuliers et petits commerçants. Publication d’annonces, messagerie, négociation et remise des articles.',
    payment: 'Paiement',
    paymentCopy:
      'Intégration prévue de moyens de paiement locaux,le Mobile Money, avec l’objectif de protéger les transactions jusqu’à la confirmation de la remise, aisin que la possibilité de paiement pas carte.',
    app: 'Application',
    inProgress: 'En préparation.',
    demo: 'Découvrir la version de démonstration.',
    drop: 'Date de drop',
    announced: 'À annoncer.',
    contactCopy: 'Les coordonnées de contact de BAZARA seront bientôt disponibles.',
    back: 'Retour',
    startHint: 'Cliquer ou défiler pour continuer',
    next: 'Continuer',
    menu: 'Ouvrir ou fermer le menu',
    startAria: 'BAZARA, continuer la présentation',
  },
  en: {
    slogan: 'For Africa, by Africa.',
    home: 'BAZARA',
    about: 'Who are we?',
    teamNav: 'Team',
    details: 'Details',
    contacts: 'Contact',
    whatWeDo: 'What we do',
    whatWeDoCopy:
      'We are building a marketplace for individuals and small businesses to publish listings, connect and trade more easily.',
    identity:
      'BAZARA is an African initiative born in Madagascar, led by a team that believes in the continent’s potential.',
    mission: 'Our goal',
    missionCopy:
      'To support Africa’s growth by facilitating trade in Madagascar. In the future, we aim to expand BAZARA to other African countries and encourage trade between African countries themselves.',
    founders: 'The co-founders',
    ceo: 'Co-founder · CEO',
    architect: 'Co-founder · Chief Architect',
    associate: 'Associate',
    market: 'Marketplace',
    marketCopy:
      'Buying and selling between individuals and small businesses. Listings, messaging, negotiation and handover of items.',
    payment: 'Payment',
    paymentCopy:
      'We plan to integrate local payment methods, including Mobile Money, with the aim of protecting transactions until handover is confirmed.',
    app: 'Application',
    inProgress: 'In development.',
    demo: 'Explore the demonstration version.',
    drop: 'Launch date',
    announced: 'To be announced.',
    contactCopy: 'BAZARA contact details will be available soon.',
    back: 'Back',
    startHint: 'Click or scroll to continue',
    next: 'Continue',
    menu: 'Open or close the menu',
    startAria: 'BAZARA, continue the presentation',
  },
  mg: {
    slogan: 'Ho an’i Afrika, ataon’i Afrika.',
    home: 'BAZARA',
    about: 'Iza moa izahay?',
    teamNav: 'Tompon’andraikitra',
    details: 'Antsipiriany',
    contacts: 'Fifandraisana',
    whatWeDo: 'Ny zavatra ataonay',
    whatWeDoCopy:
      'Mamolavola sehatra hividianana sy hivarotana eo amin’ny olon-tsotra sy ny mpivarotra madinika izahay, mba hahafahan’izy ireo mametraka dokambarotra, mifandray ary mifanakalo mora kokoa.',
    identity:
      'BAZARA dia tetikasa afrikanina niainga teto Madagasikara, tarihin’ny ekipa mino ny hery sy ny fahafahan’i Afrika.',
    mission: 'Ny tanjonay',
    missionCopy:
      'Hanohana ny fivoaran’i Afrika amin’ny fanamorana ny fifanakalozana ara-barotra eto Madagasikara. Amin’ny hoavy, mikasa ny hanitatra an’i BAZARA any amin’ny firenena afrikanina hafa izahay ary hampiroborobo ny fifanakalozana ara-barotra eo amin’ireo firenena ireo.',
    founders: 'Ny mpiara-manorina',
    ceo: 'Mpiara-manorina · CEO',
    architect: 'Mpiara-manorina · Chief Architect',
    associate: 'Mpiara-miombon’antoka',
    market: 'Tsena',
    marketCopy:
      'Fividianana sy fivarotana eo amin’ny olon-tsotra sy ny mpivarotra madinika. Fametrahana dokambarotra, fifampiresahana, fifampiraharahana ary fanolorana entana.',
    payment: 'Fandoavam-bola',
    paymentCopy:
      'Kasaina hampidirina ny fomba fandoavam-bola eto an-toerana, anisan’izany ny Mobile Money, mba hiarovana ny fifanakalozana mandra-panamafisana ny fanolorana ny entana.',
    app: 'Fampiharana',
    inProgress: 'Eo am-pamolavolana.',
    demo: 'Jereo ny dika fanandramana.',
    drop: 'Daty fanombohana',
    announced: 'Hambara.',
    contactCopy: 'Hampahafantarina eto ny fomba hifandraisana amin’ny BAZARA.',
    back: 'Miverina',
    startHint: 'Tsindrio na ahodino ny pejy raha hanohy',
    next: 'Hanohy',
    menu: 'Sokafy na akatona ny menio',
    startAria: 'BAZARA, tohizo ny fampisehoana',
  },
};
const presentation = document.getElementById('presentation');
const tabs = [...document.querySelectorAll('[data-panel]')];
const drawer = document.getElementById('drawer');
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const intro = document.querySelector('.intro');
const introTrack = document.getElementById('intro-track');
const header = document.querySelector('.site-header');
const slogan = document.getElementById('slogan');
const pageTargets = {
  about: document.getElementById('panel-about'),
  responsables: document.getElementById('team'),
  details: document.getElementById('panel-details'),
  contacts: document.getElementById('panel-contacts'),
};
let lang = 'fr',
  current = 0,
  selected = 'about',
  pointerHover = false,
  pinned = false;
function tr(key) {
  return translations[lang][key] || translations.fr[key] || key;
}
function updateLabels() {
  document.getElementById('start').setAttribute('aria-label', tr('startAria'));
  menuToggle.setAttribute('aria-label', tr('menu'));
  const label =
    current === 0
      ? 'BAZARA'
      : current === 1
        ? tr('slogan')
        : tr(selected === 'responsables' ? 'teamNav' : selected === 'about' ? 'mission' : selected);
  document.getElementById('status').textContent = label;
}
function applyLanguage(code) {
  if (!translations[code]) return;
  lang = code;
  document.documentElement.lang = code;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = tr(el.dataset.i18n);
  });
  document
    .querySelectorAll('[data-lang]')
    .forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === code)));
  document.title = 'BAZARA — ' + tr('slogan');
  updateLabels();
  scheduleScrollState();
  try {
    localStorage.setItem('bazara-language', code);
  } catch {}
}
document
  .querySelectorAll('[data-lang]')
  .forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));
function syncMenu() {
  const expanded = pointerHover || pinned;
  drawer.dataset.expanded = String(expanded);
  sidebar.inert = !expanded;
  sidebar.setAttribute('aria-hidden', String(!expanded));
  menuToggle.setAttribute('aria-expanded', String(expanded));
}
function closeMenu() {
  pointerHover = false;
  pinned = false;
  if (sidebar.contains(document.activeElement)) document.activeElement.blur();
  syncMenu();
}
drawer.addEventListener('pointerenter', (e) => {
  if (e.pointerType === 'mouse') {
    pointerHover = true;
    syncMenu();
  }
});
drawer.addEventListener('pointerleave', (e) => {
  if (e.pointerType === 'mouse') {
    pointerHover = false;
    syncMenu();
  }
});
menuToggle.addEventListener('click', () => {
  if (pinned) closeMenu();
  else {
    pinned = true;
    syncMenu();
  }
});
document.addEventListener('pointerdown', (e) => {
  if (!drawer.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMenu();
    menuToggle.focus();
  }
});
function activate(name) {
  tabs.forEach((t) => {
    if (t.dataset.panel === name) t.setAttribute('aria-current', 'page');
    else t.removeAttribute('aria-current');
  });
}
// Navigation never intercepts wheel, touch or keyboard scrolling. All sections
// remain in the document; the menu simply scrolls to the corresponding anchor.
function updateScrollState() {
  const marker = header.getBoundingClientRect().bottom + 32;
  let page = 'home';
  Object.entries(pageTargets).forEach(([name, target]) => {
    if (target.getBoundingClientRect().top <= marker) page = name;
  });
  const step = page !== 'home' ? 2 : window.scrollY > 8 ? 1 : 0;
  const changed = step !== current || page !== selected;
  current = step;
  selected = page;
  presentation.dataset.step = String(step);
  // The slogan fades in on the first small scroll and out when returning to zero.
  slogan.setAttribute('aria-hidden', String(step === 0));
  if (changed) {
    activate(page);
    updateLabels();
  }
}
let scrollFrame = 0;
function scheduleScrollState() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    updateScrollState();
  });
}
window.addEventListener('scroll', scheduleScrollState, { passive: true });
window.addEventListener('resize', scheduleScrollState, { passive: true });
function scrollBehavior() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
}
function goToPage(name) {
  closeMenu();
  if (name === 'home') window.scrollTo({ top: 0, behavior: scrollBehavior() });
  else pageTargets[name]?.scrollIntoView({ block: 'start', behavior: scrollBehavior() });
}
tabs.forEach((tab) => tab.addEventListener('click', () => goToPage(tab.dataset.panel)));
intro.addEventListener('click', (e) => {
  if (window.getSelection()?.toString()) return;
  if (window.scrollY <= 8) {
    const pause = Math.max(16, (introTrack.offsetHeight - intro.offsetHeight) * 0.35);
    window.scrollTo({ top: pause, behavior: scrollBehavior() });
  } else {
    goToPage('about');
  }
});
try {
  const saved = localStorage.getItem('bazara-language');
  if (saved && translations[saved]) lang = saved;
} catch {}
applyLanguage(lang);
syncMenu();
updateScrollState();
