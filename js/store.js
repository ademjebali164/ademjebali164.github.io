const games = [
  ['1.jpg', 'The Witcher 3', 'PS4', 90, 30],
  ['2.jpg', 'Dark Souls III', 'PS4', 80, 30],
  ['3.jpg', 'Sekiro Shadows Die Twice', 'PS4', 150, 30],
  ['4.jpeg', 'The Elder Scrolls V: Skyrim', 'PS4', 70, 50],
  ['5.jpg', 'Grand Theft Auto V', 'PS4', 100, 50],
  ['6.jpg', 'Call of Duty 4: Modern Warfare', 'PS3', 40, 70],
  ['7.jpg', 'Assassin’s Creed Brotherhood', 'Xbox 360', 40, 70],
  ['8.jpg', 'The Last of Us Remastered', 'PS4', 80, 50],
  ['9.jpg', 'God of War', 'PS4', 90, 30],
  ['10.jpg', 'Halo Infinite', 'Xbox', 120, 50],
  ['11.jpg', 'Prince of Persia The Two Thrones', 'PC', 30, 90],
  ['12.jpg', 'Need for Speed: Most Wanted', 'GameCube', 60, 70],
];

const cart = new Map();
const find = (selector, root = document) => root.querySelector(selector);
const template = find('.product-template');
const form = find('.checkout');
const message = find('.checkout__message');

function renderCart() {
  const list = find('.cart');
  let total = 0;
  let count = 0;
  list.replaceChildren();

  cart.forEach(({ price, quantity }, name) => {
    const item = document.createElement('li');
    const label = document.createElement('span');
    const remove = document.createElement('button');
    item.className = 'cart__item';
    label.textContent = `${name} × ${quantity} : ${(price * quantity).toFixed(2)} DT`;
    remove.className = 'delete';
    remove.type = 'button';
    remove.setAttribute('aria-label', `Retirer ${name}`);
    remove.addEventListener('click', () => {
      cart.delete(name);
      renderCart();
    });
    item.append(label, remove);
    list.append(item);
    total += price * quantity;
    count += quantity;
  });

  find('.cart__total').textContent = total.toFixed(2);
  find('.cart-count').textContent = count;
  find('.cart__empty').classList.toggle('is-hidden', count > 0);
}

games.forEach(([file, name, platform, oldPrice, discount]) => {
  const product = template.content.cloneNode(true);
  const price = oldPrice * (100 - discount) / 100;
  const image = find('.product__image', product);
  image.src = `images/${file}`;
  image.alt = name;
  find('.product__name', product).textContent = name;
  find('.product__platform', product).textContent = platform;
  find('.product__discount', product).textContent = `-${discount} %`;
  find('.product__old', product).textContent = `${oldPrice} DT`;
  find('.product__price', product).textContent = `${price.toFixed(2)} DT`;
  find('.product__add', product).addEventListener('click', () => {
    const quantity = (cart.get(name)?.quantity ?? 0) + 1;
    cart.set(name, { price, quantity });
    message.classList.add('is-hidden');
    renderCart();
  });
  find('.products').append(product);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const isEmpty = cart.size === 0;
  message.textContent = isEmpty ? 'Ajoutez un jeu au panier avant de commander.' : 'Merci ! Votre commande est enregistrée (démonstration).';
  message.classList.remove('is-hidden');
  if (!isEmpty) {
    cart.clear();
    form.reset();
    renderCart();
  }
});
