const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// IMPORTANT: Replace this with the academy's verified enquiry email before publishing.
const ACADEMY_EMAIL = 'REPLACE-WITH-OFFICIAL-EMAIL@example.com';

document.getElementById('enquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get('name');
  const phone = form.get('phone');
  const course = form.get('course');
  const message = form.get('message') || 'No additional message';
  const subject = encodeURIComponent(`Course enquiry: ${course}`);
  const body = encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nCourse of interest: ${course}\nMessage: ${message}`
  );

  if (ACADEMY_EMAIL.startsWith('REPLACE-')) {
    document.getElementById('formStatus').textContent =
      'The enquiry form is ready. Add the academy’s official email address in script.js to enable email submission.';
    return;
  }
  window.location.href = `mailto:${ACADEMY_EMAIL}?subject=${subject}&body=${body}`;
});
