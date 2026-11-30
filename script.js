const COMPANY_EMAIL = ''; // À renseigner avec une adresse réelle avant la mise en ligne.

document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open', !expanded);
  });
}

document.querySelectorAll('[data-mail-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    if (!COMPANY_EMAIL) {
      status.textContent = 'Le formulaire est prêt, mais l’adresse e-mail de Rosa Paysage n’est pas encore configurée. Renseignez COMPANY_EMAIL dans script.js pour activer l’envoi.';
      status.classList.add('is-error');
      return;
    }
    const data = new FormData(form);
    const subjectPrefix = form.dataset.subjectPrefix || 'Message';
    const customSubject = data.get('subject') || '';
    const subject = `${subjectPrefix}${customSubject ? ` — ${customSubject}` : ''}`;
    const body = [...data.entries()].map(([key, value]) => `${key}: ${value}`).join('\n\n');
    window.location.href = `mailto:${encodeURIComponent(COMPANY_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Votre application de messagerie devrait s’ouvrir avec le message préparé. Pensez à l’envoyer.';
    status.classList.remove('is-error');
  });
});
