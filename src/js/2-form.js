const STORAGE_KEY = 'feedback-form-state';
const form = document.querySelector('.feedback-form');
const formState = { email: '', message: '' };

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  for (const name of Object.keys(formState)) {
    if (typeof saved?.[name] === 'string') {
      formState[name] = saved[name].trim();
      form.elements[name].value = formState[name];
    }
  }
} catch {
  // Unavailable or damaged storage does not prevent using the form.
}

form.addEventListener('input', event => {
  const { name, value } = event.target;
  if (name !== 'email' && name !== 'message') return;

  formState[name] = value.trim();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
  } catch {
    // Keep the in-memory state when the browser disables storage.
  }
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  formState.email = String(data.get('email') ?? '').trim();
  formState.message = String(data.get('message') ?? '').trim();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log({ ...formState });
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Reset form state even when storage is unavailable.
  }
  Object.assign(formState, { email: '', message: '' });
  form.reset();
});
