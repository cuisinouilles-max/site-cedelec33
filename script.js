const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

if (header && menu && navigation) {
  const servicesMenu = navigation.querySelector('.services-menu');
  const servicesToggle = servicesMenu.querySelector('summary');
  const compact = window.matchMedia('(max-width: 980px)');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    navigation.hidden = compact.matches && !open;
    if (!open) servicesMenu.open = false;
  }

  function syncLayout() {
    const restoreFocus = compact.matches && navigation.contains(document.activeElement);
    const focusNavigation = !compact.matches && document.activeElement === menu;
    const focusServices = !compact.matches && servicesMenu.open
      && servicesMenu.contains(document.activeElement);
    menu.hidden = !compact.matches;
    setMenu(false);

    if (restoreFocus) menu.focus();
    if (focusNavigation) navigation.querySelector('a').focus();
    if (focusServices) servicesToggle.focus();
  }

  menu.addEventListener('click', () => setMenu(navigation.hidden));
  header.querySelector('.mobile-quote').addEventListener('click', () => setMenu(false));
  compact.addEventListener('change', syncLayout);

  navigation.addEventListener('click', (event) => {
    const anchor = event.target.closest('a');
    if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const destination = anchor.getAttribute('href').startsWith('#')
      ? document.getElementById(anchor.hash.slice(1))
      : null;
    if (compact.matches) setMenu(false);
    else servicesMenu.open = false;
    if (destination) {
      if (!destination.hasAttribute('tabindex')) destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (servicesMenu.open) {
      servicesMenu.open = false;
      servicesToggle.focus();
    } else if (compact.matches && !navigation.hidden) {
      setMenu(false);
      menu.focus();
    }
  });

  document.addEventListener('focusin', (event) => {
    if (!servicesMenu.contains(event.target)) servicesMenu.open = false;
    if (compact.matches && !navigation.hidden && !header.contains(event.target)) setMenu(false);
  });

  document.addEventListener('click', (event) => {
    if (!servicesMenu.contains(event.target)) servicesMenu.open = false;
    if (compact.matches && !navigation.hidden && !header.contains(event.target)) {
      const restoreFocus = navigation.contains(document.activeElement);
      setMenu(false);
      if (restoreFocus) menu.focus();
    }
  });

  header.classList.add('menu-ready');
  syncLayout();

  const links = [...navigation.querySelectorAll('a[href^="#"]:not(.button)')];
  const targets = links.map((link) => document.getElementById(link.hash.slice(1)));
  const backToTop = document.querySelector('.back-to-top');
  let active = links.find((link) => link.hasAttribute('aria-current'));
  let frame = 0;

  function updateScrollState() {
    frame = 0;
    const readingLine = header.offsetHeight + Math.min(window.innerHeight * .24, 140);
    let current = links[0];

    for (const [index, target] of targets.entries()) {
      if (target.getBoundingClientRect().top > readingLine) break;
      current = links[index];
    }

    if (current && current !== active) {
      active?.removeAttribute('aria-current');
      current.setAttribute('aria-current', 'location');
      active = current;
    }

    backToTop.hidden = window.scrollY < window.innerHeight * .7
      && document.activeElement !== backToTop;
  }

  function scheduleScrollUpdate() {
    if (!frame) frame = window.requestAnimationFrame(updateScrollState);
  }

  backToTop.addEventListener('click', () => document.getElementById('accueil').focus({ preventScroll: true }));
  backToTop.addEventListener('blur', scheduleScrollUpdate);
  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
  window.addEventListener('resize', scheduleScrollUpdate);
  window.addEventListener('pageshow', scheduleScrollUpdate);
  scheduleScrollUpdate();
}

if ('IntersectionObserver' in window
    && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('section-enter');
      reveal.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -48px' });

  for (const content of document.querySelectorAll('main .section > .wrap')) {
    reveal.observe(content);
  }
}

const form = document.querySelector('#devis');

if (form) {
  const status = document.querySelector('#form-status');
  const fieldset = form.querySelector('fieldset');
  const textFields = ['nom', 'commune', 'projet'];
  const phone = form.elements.telephone;

  function checkRequiredText(field) {
    field.setCustomValidity(field.value && !field.value.trim() ? 'Renseignez ce champ.' : '');
  }

  function checkPhone() {
    const count = phone.value.replace(/[^0-9]/g, '').length;
    phone.setCustomValidity(phone.value && (count < 7 || count > 15)
      ? 'Saisissez un numéro comprenant de 7 à 15 chiffres.'
      : '');
  }

  form.addEventListener('input', (event) => {
    status.textContent = '';
    if (textFields.includes(event.target.name)) checkRequiredText(event.target);
    if (event.target === phone) checkPhone();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    for (const name of textFields) checkRequiredText(form.elements[name]);
    checkPhone();
    if (!form.reportValidity()) return;

    status.textContent = 'Votre saisie est valide. Aucune demande n’a été envoyée.';
  });

  const sector = new URLSearchParams(window.location.search).get('secteur');
  const select = form.elements.secteur;
  if (sector && [...select.options].some((option) => option.value === sector)) {
    select.value = sector;
  }

  fieldset.disabled = false;
}
