const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

if (menu && navigation) {
  const compact = window.matchMedia('(max-width: 980px)');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    navigation.hidden = compact.matches && !open;
  }

  function syncLayout() {
    const restoreFocus = compact.matches && navigation.contains(document.activeElement);
    const focusNavigation = !compact.matches && document.activeElement === menu;
    menu.hidden = !compact.matches;
    setMenu(false);

    if (restoreFocus) menu.focus();
    if (focusNavigation) navigation.querySelector('a').focus();
  }

  menu.addEventListener('click', () => setMenu(navigation.hidden));
  compact.addEventListener('change', syncLayout);

  navigation.addEventListener('click', (event) => {
    if (!compact.matches || !event.target.closest('a')) return;

    const anchor = event.target.closest('a');
    const destination = document.getElementById(anchor.hash.slice(1));
    setMenu(false);
    if (destination) {
      if (!destination.hasAttribute('tabindex')) destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && compact.matches && !navigation.hidden) {
      setMenu(false);
      menu.focus();
    }
  });

  syncLayout();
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

  fieldset.disabled = false;
}
