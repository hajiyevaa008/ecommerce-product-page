const $ = (selector, root = document) => root.querySelector(selector);

function initGallery(gallery) {
  const image = $('.main-image', gallery);
  const thumbs = gallery.querySelectorAll('.thumbnail');
  let index = 0;
  function show(i) {
    index = (i + thumbs.length) % thumbs.length;
    image.src = `./images/image-product-${index + 1}.jpg`;
    image.alt = `Sneaker, photo ${index + 1}`;
    thumbs.forEach((t, n) => t.classList.toggle('active', n === index));
  }
  thumbs.forEach((t, n) => t.addEventListener('click', () => show(n)));
  $('.prev', gallery).addEventListener('click', () => show(index - 1));
  $('.next', gallery).addEventListener('click', () => show(index + 1));
  return { show, current: () => index };
}

const pageGallery = $('.gallery');
const lightbox = document.createElement('dialog');
lightbox.className = 'lightbox';
lightbox.setAttribute('aria-label', 'Product images');
lightbox.innerHTML = '<button type="button" class="close" aria-label="Close"><img src="./images/icon-close.svg" alt=""></button>';
lightbox.append(pageGallery.cloneNode(true));
document.body.append(lightbox);

const main = initGallery(pageGallery);
const large = initGallery($('.gallery', lightbox));
const desktop = matchMedia('(min-width: 900px)');

$('.main-image', pageGallery).addEventListener('click', () => {
  if (!desktop.matches) return;
  large.show(main.current());
  lightbox.showModal();
});
$('.close', lightbox).addEventListener('click', () => lightbox.close());
desktop.addEventListener('change', () => lightbox.close());

const nav = $('.nav');
const menuToggle = $('.menu-toggle');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', open);
}
menuToggle.addEventListener('click', () => setMenu(true));
$('.menu-close').addEventListener('click', () => setMenu(false));
nav.addEventListener('click', e => {
  if (e.target === nav && e.clientX > 250) setMenu(false);
});

const cart = $('.cart');
const cartToggle = $('.cart-toggle');
const badge = $('.cart-badge');
const content = $('.cart-content');
const quantityValue = $('.quantity-value');
let quantity = 0;
let inCart = 0;

function setCart(open) {
  cart.hidden = !open;
  cartToggle.setAttribute('aria-expanded', open);
}
function setQuantity(value) {
  quantity = Math.max(0, value);
  quantityValue.textContent = quantity;
}
function renderCart() {
  badge.hidden = inCart === 0;
  badge.textContent = inCart;
  content.innerHTML = inCart === 0 ? '<p>Your cart is empty.</p>' : `
    <div class="cart-item">
      <img src="./images/image-product-1-thumbnail.jpg" alt="">
      <div>
        <p>Fall Limited Edition Sneakers</p>
        <p>$125.00 x ${inCart} <strong>$${(125 * inCart).toFixed(2)}</strong></p>
      </div>
      <button type="button" class="delete" aria-label="Remove item"><img src="./images/icon-delete.svg" alt=""></button>
    </div>
    <button type="button" class="add-to-cart">Checkout</button>`;
}

cartToggle.addEventListener('click', () => setCart(cart.hidden));
$('.minus').addEventListener('click', () => setQuantity(quantity - 1));
$('.plus').addEventListener('click', () => setQuantity(quantity + 1));
$('.actions .add-to-cart').addEventListener('click', () => {
  if (quantity === 0) return;
  inCart += quantity;
  setQuantity(0);
  renderCart();
});
content.addEventListener('click', e => {
  if (!e.target.closest('.delete')) return;
  inCart = 0;
  renderCart();
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  setMenu(false);
  setCart(false);
});