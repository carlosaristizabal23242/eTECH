let cart = [];
let cartCount = 0;
let total = 0;

function addToCart(id, name, price) {
  const existingItem = cart.find(item => item.id === id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id, name, price, quantity: 1 });
  }
  updateCart();
}

function updateCart() {
  cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  document.getElementById('cart-count').textContent = cartCount;
  renderCartItems();
}

function renderCartItems() {
  const cartItemsDiv = document.getElementById('cart-items');
  cartItemsDiv.innerHTML = '';

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = '<p>El carrito está vacío.</p>';
    document.getElementById('total').textContent = '0';
    return;
  }

  cart.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    itemDiv.innerHTML = `
      <div>
        <strong>${item.name}</strong> x${item.quantity}
      </div>
      <div>$${(item.price * item.quantity).toFixed(2)}</div>
    `;
    cartItemsDiv.appendChild(itemDiv);
  });

  document.getElementById('total').textContent = total.toFixed(2);
}

function toggleCart() {
  const cartEl = document.getElementById('cart');
  cartEl.classList.toggle('hidden');
}

function checkout() {
  if (cart.length === 0) {
    alert('Tu carrito está vacío.');
    return;
  }

  const confirm = window.confirm(`¿Deseas proceder con el pago de $${total.toFixed(2)}?`);
  if (confirm) {
    alert('¡Pago realizado con éxito! Gracias por tu compra.');
    cart = [];
    updateCart();
    toggleCart();
  }
}