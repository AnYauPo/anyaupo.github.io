(() => {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const timestamp = form.querySelector('[name="ts"]');
  timestamp.value = String(Date.now());
  // Older browsers keep the ordinary POST fallback.
  if (typeof fetch !== 'function' || typeof FormData !== 'function') return;
  const button = form.querySelector('[type="submit"]');
  const result = document.querySelector('#contact-result');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const body = new FormData(form);
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    result.classList.remove('hint-error', 'hint-ok');
    result.textContent = 'Sending…';
    try {
      await fetch(form.action, { method: 'POST', body, mode: 'no-cors' });
      result.classList.add('hint-ok');
      result.textContent = "Thanks, we'll reply soon.";
      form.reset();
      timestamp.value = String(Date.now());
    } catch (error) {
      result.classList.add('hint-error');
      result.textContent = 'Something went wrong. Please email hello@anyaupo.com.';
    } finally {
      button.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
})();
