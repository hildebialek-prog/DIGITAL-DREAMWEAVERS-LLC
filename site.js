const toggle = document.querySelector('.toggle');
const navigation = document.querySelector('#navigation');
const dropdown = navigation.querySelector('details');

const gallery = document.querySelector('.gallery');
if (gallery) {
  const frames = gallery.querySelectorAll('img');
  const [previous, next] = gallery.querySelectorAll('button');
  let current = 0;
  function changePhoto(direction) {
    frames[current].hidden = true;
    current = (current + direction + frames.length) % frames.length;
    const active = frames[current];
    active.hidden = false;
    gallery.querySelector('.caption').textContent = active.dataset.caption;
    gallery.querySelector('.count').textContent =
      [current + 1, frames.length].map(n => String(n).padStart(2, '0')).join(' / ');
  }
  previous.addEventListener('click', () => changePhoto(-1));
  next.addEventListener('click', () => changePhoto(1));
}

function menu(open) {
  navigation.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  if (!open) dropdown.open = false;
}

toggle.addEventListener('click', () => menu(!navigation.classList.contains('open')));
document.addEventListener('click', event => {
  if (!dropdown.contains(event.target)) dropdown.open = false;
  if (!event.target.closest('nav, .toggle') || event.target.closest('a')) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (dropdown.open) {
    dropdown.open = false;
    dropdown.querySelector('summary').focus();
  } else if (navigation.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('nav, .toggle')) menu(false);
  if (!dropdown.contains(event.target)) dropdown.open = false;
});
window.matchMedia('(max-width: 900px)').addEventListener('change', () => menu(false));

const form = document.querySelector('#inquiry');
if (form) {
  const {service, message} = form.elements;
  const selected = new URLSearchParams(location.search).get('service');
  if ([...service.options].some(option => option.value === selected)) service.value = selected;
  message.addEventListener('input', () => message.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!message.value.trim()) {
      message.setCustomValidity('Please enter a message.');
      message.reportValidity();
      return;
    }
    const topic = service.selectedOptions[0].text;
    const {sender, email} = form.elements;
    const body = [message.value.trim(), '', sender.value.trim(), email.value].join('\r\n');
    form.querySelector('[role=status]').textContent =
      'Send the draft in your email app. If it didn’t open, email us directly at ' + form.action.slice(7) + '.';
    location.href = form.action + '?subject=' + encodeURIComponent(topic) + '&body=' + encodeURIComponent(body);
  });
}
