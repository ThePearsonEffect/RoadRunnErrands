import './style.css'

const CONFIG = {
  businessName: 'RoadRunnerErrands',
  ownerName: 'Miss Mary',
  ownerPhone: '(931) 338-9380',
  ownerPhoneClean: '9313389380',
  ownerEmail: 'runner@example.com',
  serviceArea: 'Your City + 10 miles',
  pricing: {
    perErrand: '$20–$30',
    extraMiles: '$0.75/mi',
    shoppingTime: '$10 per 15 min',
    monthlyRetainer: '$149'
  }
};

document.getElementById('currentYear').textContent = new Date().getFullYear();

const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  nav.classList.toggle('active');
});

nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    navToggle.classList.remove('active');
    nav.classList.remove('active');
  }
});

function buildRequestMessage() {
  const fullName = document.getElementById('fullName').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const errandType = document.getElementById('errandType').value;
  const details = document.getElementById('details').value.trim();
  const preferredDate = document.getElementById('preferredDate').value;
  const preferredTime = document.getElementById('preferredTime').value;

  const message = `New errand request from: ${fullName || '(not provided)'}
Phone: ${phone || '(not provided)'}
Email: ${email || '(none)'}
Type: ${errandType}
Date: ${preferredDate || '(any)'}
Time: ${preferredTime || '(any)'}
Details:
${details || '(no additional details)'}`;

  return message;
}

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const message = buildRequestMessage();
  const subject = 'Errand request';
  const mailtoLink = `mailto:${CONFIG.ownerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  window.location.href = mailtoLink;
});

const textInsteadBtn = document.getElementById('textInstead');
textInsteadBtn.addEventListener('click', () => {
  const message = buildRequestMessage();
  const smsLink = `sms:${CONFIG.ownerPhoneClean}${navigator.userAgent.includes('iPhone') ? '&' : '?'}body=${encodeURIComponent(message)}`;

  window.location.href = smsLink;
});

const formInputs = document.querySelectorAll('#contactForm input, #contactForm select, #contactForm textarea');
formInputs.forEach(input => {
  input.addEventListener('input', () => {
    const message = buildRequestMessage();
    const smsLink = `sms:${CONFIG.ownerPhoneClean}${navigator.userAgent.includes('iPhone') ? '&' : '?'}body=${encodeURIComponent(message)}`;
    textInsteadBtn.setAttribute('data-sms-link', smsLink);
  });
});
