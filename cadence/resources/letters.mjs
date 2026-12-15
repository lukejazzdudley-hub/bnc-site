const form = document.querySelector('#letters-form');
const status = document.querySelector('#letters-status');
const button = form.querySelector('button');
const preview = location.origin !== 'https://brandnamechanges.com';
const enabled = form.dataset.enabled === 'true';
if (preview) button.textContent = 'Preview signup';
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (preview) {
    status.textContent = 'Preview only. No email was sent or saved.';
    return;
  }
  if (!enabled || button.disabled) return;
  button.disabled = true;
  status.textContent = 'Requesting your confirmation link…';
  try {
    const response = await fetch(form.action, {
      method: 'POST', body: new URLSearchParams(new FormData(form)),
      credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(12000)
    });
    if (response.status === 202) {
      form.reset();
      status.textContent = 'If this is a new signup, check your inbox and confirm your address to join.';
    } else if (response.status === 429) {
      status.textContent = 'Please wait an hour before requesting another link.';
    } else {
      status.textContent = 'Signup is unavailable. Please check the address and try again later.';
    }
  } catch {
    status.textContent = 'We couldn’t check your request. Check your connection and try again.';
  } finally {
    button.disabled = false;
  }
});
if (preview || enabled) {
  document.querySelector('#letters-unavailable').hidden = true;
  form.hidden = false;
}
