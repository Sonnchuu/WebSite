import { products, formatPrice } from './products.js';

function createProductCard(product) {
  const wrapper = document.createElement('div');
  wrapper.className =
    'bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300';

  const imageBox = document.createElement('div');
  imageBox.className = 'bg-gray-200 h-64 flex items-center justify-center';

  if (product.image) {
    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.alt || product.name || 'Product image';
    img.className = 'w-full h-64 object-cover';
    imageBox.innerHTML = '';
    imageBox.appendChild(img);
  } else {
    const span = document.createElement('span');
    span.className = 'text-gray-400 font-serif';
    span.textContent = 'Product Image';
    imageBox.appendChild(span);
  }

  const content = document.createElement('div');
  content.className = 'p-5';

  const title = document.createElement('h3');
  title.className = 'font-serif font-bold text-xl mb-2';
  title.textContent = product.name;

  const desc = document.createElement('p');
  desc.className = 'text-gray-600 text-sm mb-4';
  desc.textContent = product.description;

  const footer = document.createElement('div');
  footer.className = 'flex justify-between items-center';

  const priceEl = document.createElement('span');
  priceEl.className = 'font-bold text-lg';
  priceEl.textContent = formatPrice(product.price, product.currency);

  const button = document.createElement('button');
  button.className =
    'bg-black px-4 py-2 rounded-full font-serif font-bold text-amber-50';
  button.textContent = 'Add to Cart';
  button.type = 'button';
  button.dataset.productId = product.id;

  footer.appendChild(priceEl);
  footer.appendChild(button);

  content.appendChild(title);
  content.appendChild(desc);
  content.appendChild(footer);

  wrapper.appendChild(imageBox);
  wrapper.appendChild(content);

  return wrapper;
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  grid.innerHTML = '';
  products.forEach((p) => grid.appendChild(createProductCard(p)));
}

// Render on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderProducts);
} else {
  renderProducts();
}

