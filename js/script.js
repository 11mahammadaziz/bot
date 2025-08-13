// Слайдер
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if (i === index) slide.classList.add('active');
  });
}

document.querySelector('.next').addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});

document.querySelector('.prev').addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});

// Корзина
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', () => {
    const productId = button.dataset.id;
    alert(`Товар ${productId} добавлен в корзину`);
  });
});



// Фильтрация по цене
document.getElementById('priceRange').addEventListener('input', (e) => {
  const value = e.target.value;
  document.getElementById('priceValue').textContent = value;
  filterProducts();
});

// Сортировка
document.getElementById('sort').addEventListener('change', () => {
  filterProducts();
});

// Фильтрация по категории
document.querySelectorAll('[name="category"]').forEach(checkbox => {
  checkbox.addEventListener('change', () => {
    filterProducts();
  });
});

function filterProducts() {
  const maxPrice = parseInt(document.getElementById('priceRange').value);
  const sort = document.getElementById('sort').value;
  const selectedCategories = Array.from(document.querySelectorAll('[name="category"]:checked')).map(cb => cb.value);

  const products = document.querySelectorAll('.product-card');

  products.forEach(product => {
    const price = parseInt(product.querySelector('.price').textContent.replace(/\D/g, ''));
    const category = product.dataset.category;

    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(category);
    const matchesPrice = price <= maxPrice;

    if (matchesCategory && matchesPrice) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });

  // Сортировка
  if (sort === 'price_asc') {
    sortProducts((a, b) => getPrice(a) - getPrice(b));
  } else if (sort === 'price_desc') {
    sortProducts((a, b) => getPrice(b) - getPrice(a));
  }
}

function getPrice(product) {
  return parseInt(product.querySelector('.price').textContent.replace(/\D/g, ''));
}

function sortProducts(comparator) {
  const container = document.querySelector('.product-grid');
  const products = Array.from(container.querySelectorAll('.product-card'));

  products.sort((a, b) => comparator(a, b));

  products.forEach(product => container.appendChild(product));
}


// Темная тема
document.querySelector('.theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const icon = document.querySelector('.theme-toggle i');
  icon.classList.toggle('fa-moon');
  icon.classList.toggle('fa-sun');
});

// Валидация формы
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert('Заполните все поля');
    return;
  }

  if (!validateEmail(email)) {
    alert('Введите корректный email');
    return;
  }

  alert('Сообщение отправлено!');
  document.getElementById('contactForm').reset();
});

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// AOS
AOS.init({
  duration: 1000,
  once: true,
});






// Подсчет общей суммы
function updateTotal(input) {
  const row = input.closest('tr');
  const price = parseInt(row.dataset.price);
  const quantity = parseInt(input.value);
  const totalCell = row.querySelector('.item-total');

  const total = price * quantity;
  totalCell.textContent = `${total.toLocaleString()} ₽`;

  recalculateCart();
}

// Изменение количества
function changeQuantity(btn, delta) {
  const row = btn.closest('tr');
  const input = row.querySelector('input[type="number"]');
  let current = parseInt(input.value);
  current = Math.max(1, current + delta);
  input.value = current;
  updateTotal(input);
}

// Удаление товара
function removeItem(btn) {
  const row = btn.closest('tr');
  row.remove();
  recalculateCart();
}

// Пересчет общей суммы
function recalculateCart() {
  const items = document.querySelectorAll('.cart-item');
  let total = 0;
  items.forEach(item => {
    const price = parseInt(item.dataset.price);
    const quantity = parseInt(item.querySelector('input').value);
    total += price * quantity;
  });

  document.getElementById('totalPrice').textContent = `${total.toLocaleString()} ₽`;
  document.getElementById('cartCount').textContent = items.length;
}

// Оформление заказа
function checkout() {
  const itemCount = document.querySelectorAll('.cart-item').length;
  if (itemCount === 0) {
    alert('Корзина пуста.');
    return;
  }
  alert('Заказ оформлен!');
}

