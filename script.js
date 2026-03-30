document.getElementById('demoForm')?.addEventListener('submit', function (event) {
  event.preventDefault();
  const note = document.getElementById('formNote');
  note.textContent = 'Demo submitted. In a live build this would route to Bizco\'s preferred lead capture flow or Calendly booking step.';
  note.style.color = '#0d7a5f';
});
