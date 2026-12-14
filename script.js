// CampusVibe - interactive features for the college event portal
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

// Filter event cards by category.
const filterButtons = document.querySelectorAll('.filter-btn');
const eventCards = document.querySelectorAll('.event-card');
const emptyState = document.getElementById('emptyState');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    let visibleCount = 0;

    eventCards.forEach(card => {
      const shouldShow = category === 'all' || card.dataset.category === category;
      card.hidden = !shouldShow;
      if (shouldShow) visibleCount++;
    });
    emptyState.hidden = visibleCount !== 0;
  });
});

// Clicking an event's register link pre-selects it in the form.
document.querySelectorAll('.register-event').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('eventSelect').value = button.dataset.event;
    document.getElementById('register').scrollIntoView({ behavior: 'smooth' });
  });
});

// Demo registration: validate and store entries in this browser's localStorage.
const registrationForm = document.getElementById('registrationForm');
const formMessage = document.getElementById('formMessage');

registrationForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!registrationForm.reportValidity()) return;

  const formData = new FormData(registrationForm);
  const registration = {
    name: formData.get('fullName').trim(),
    email: formData.get('email').trim(),
    phone: formData.get('phone').trim(),
    college: formData.get('college').trim(),
    event: formData.get('event'),
    submittedAt: new Date().toISOString()
  };

  const registrations = JSON.parse(localStorage.getItem('campusVibeRegistrations') || '[]');
  registrations.push(registration);
  localStorage.setItem('campusVibeRegistrations', JSON.stringify(registrations));

  formMessage.textContent = `Thank you, ${registration.name}! Your demo registration for ${registration.event} has been saved in this browser.`;
  formMessage.className = 'form-message success';
  registrationForm.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
