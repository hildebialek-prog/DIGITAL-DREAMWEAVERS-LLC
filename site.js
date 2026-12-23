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

const productDialog = document.querySelector('.product-dialog');
if (productDialog) {
  const cards = document.querySelectorAll('.product');
  const filters = document.querySelectorAll('.filters button');
  for (const filter of filters) {
    filter.addEventListener('click', () => {
      const category = filter.dataset.category;
      for (const button of filters) button.setAttribute('aria-pressed', String(button === filter));
      for (const card of cards) card.hidden = !!category && category !== card.dataset.category;
    });
  }

  const detail = productDialog.querySelector('.product-detail');
  for (const card of cards) {
    card.querySelector('.product-open').addEventListener('click', () => {
      detail.replaceChildren(card.querySelector('template').content.cloneNode(true));
      const images = detail.querySelector('.product-images');
      const main = card.querySelector('img').cloneNode();
      main.loading = 'eager';
      main.alt = detail.querySelector('h2').textContent + ', view 1';
      main.className = 'product-main';
      images.prepend(main);
      for (const button of images.querySelectorAll('button')) {
        button.addEventListener('click', () => {
          const thumb = button.querySelector('img');
          [main.src, thumb.src] = [thumb.src, main.src];
          [main.alt, thumb.alt] = [thumb.alt, main.alt];
        });
      }
      productDialog.showModal();
      productDialog.scrollTop = 0;
    });
  }
  productDialog.querySelector('.close-product').addEventListener('click', () => productDialog.close());
  productDialog.addEventListener('click', event => {
    if (event.target === productDialog) productDialog.close();
  });
}

const form = document.querySelector('#inquiry');
if (form) {
  const {service, message} = form.elements;
  const params = new URLSearchParams(location.search);
  const selected = params.get('product') || params.get('service');
  if ([...service.options].some(option => option.value === selected)) service.value = selected;
  const isProduct = () => service.selectedOptions[0].closest('#product-options');
  function updateInquiry() {
    form.querySelector('h2').textContent = isProduct() ? 'Request a quote' : 'How can we help?';
    message.placeholder = isProduct() ? 'How many do you need? Include any specifications or preferred colors.' : 'What can we help you with?';
  }
  updateInquiry();
  service.addEventListener('change', updateInquiry);
  message.addEventListener('input', () => message.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!message.value.trim()) {
      message.setCustomValidity('Please enter a message.');
      message.reportValidity();
      return;
    }
    const topic = (isProduct() ? 'Quote request for ' : '') + service.selectedOptions[0].text;
    const {sender, email} = form.elements;
    const body = [message.value.trim(), '', sender.value.trim(), email.value].join('\r\n');
    form.querySelector('[role=status]').textContent =
      'Send the draft in your email app. If it didn’t open, email us directly at ' + form.action.slice(7) + '.';
    location.href = form.action + '?subject=' + encodeURIComponent(topic) + '&body=' + encodeURIComponent(body);
  });
}
