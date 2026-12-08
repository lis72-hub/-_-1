// Paste the public HTTPS URL copied from the Bitrix24 CRM form settings.
// Do not use an API webhook or a portal URL that requires authentication.
const bitrix24FormUrl = '';
const dialog = document.getElementById('request-dialog');
const requestButton = document.querySelector('button[data-request]');

if (typeof dialog.showModal === 'function') {
  requestButton.hidden = false;
  requestButton.addEventListener('click', () => dialog.showModal());
  for (const link of document.querySelectorAll('a[href="#request"]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.showModal();
    });
  }
} else {
  const status = document.createElement('p');
  status.textContent = 'В этом браузере окно обратной связи недоступно.';
  requestButton.after(status);
}

if (bitrix24FormUrl.trim()) {
  try {
    const url = new URL(bitrix24FormUrl);
    if (url.protocol === 'https:' && !url.username && !url.password) {
      const link = document.getElementById('crm-link');
      link.href = url.href;
      link.hidden = false;
      document.getElementById('request-status').hidden = true;
      document.getElementById('request-preview').hidden = true;
      document.getElementById('dialog-description').textContent = 'Откройте форму, чтобы оставить контакты и кратко описать задачу.';
      if (requestButton.hidden) requestButton.replaceWith(link);
    }
  } catch {
    // An invalid configuration leaves the unavailable message visible.
  }
}
