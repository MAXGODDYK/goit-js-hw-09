const STORAGE_KEY = 'feedback-form-state';
const form = document.querySelector('.feedback-form');
const formData = { email: '', message: '' };

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  for (const name of Object.keys(formData)) {
    if (typeof saved?.[name] === 'string') {
      formData[name] = saved[name].trim();
      form.elements[name].value = formData[name];
    }
  }
} catch {
  // Unavailable or damaged storage does not prevent using the form.
}

form.addEventListener('input', event => {
  const { name, value } = event.target;
  if (name !== 'email' && name !== 'message') return;

  formData[name] = value.trim();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
  } catch {
    // Keep the in-memory state when the browser disables storage.
  }
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  formData.email = String(data.get('email') ?? '').trim();
  formData.message = String(data.get('message') ?? '').trim();

  if (!formData.email || !formData.message) {
    alert('Fill please all fields');
    return;
  }

  console.log({ ...formData });
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Reset form state even when storage is unavailable.
  }
  Object.assign(formData, { email: '', message: '' });
  form.reset();
});
