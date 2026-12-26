'use strict';

const year = document.querySelector('[data-current-year]');
if (year) year.textContent = String(new Date().getFullYear());

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const value = button.dataset.copy;
    const feedback = button.parentElement.querySelector('.copy-feedback');
    if (!value || !feedback) return;
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard indisponível');
      await navigator.clipboard.writeText(value);
      feedback.textContent = 'Endereço copiado.';
    } catch {
      feedback.textContent = `Copie manualmente: ${value}`;
    }
  });
});
