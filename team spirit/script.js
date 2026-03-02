let cart = [];

const catalogPage = document.getElementById('catalogPage');
const cartPage = document.getElementById('cartPage');
const profilePage = document.getElementById('profilePage');
const cartList = document.getElementById('cartList');
const total = document.getElementById('total');
const count = document.getElementById('count');

function hideAll(){
  catalogPage.style.display='none';
  cartPage.style.display='none';
  profilePage.style.display='none';
}

function showCatalog(){
  hideAll();
  catalogPage.style.display='block';
}

function openCart(){
  hideAll();
  cartPage.style.display='block';
  renderCart();
}

function showProfile(){
  hideAll();
  profilePage.style.display='block';
}

function toggleTheme(){
  document.body.dataset.theme =
    document.body.dataset.theme === 'dark' ? 'light' : 'dark';
}

function addToCart(name, price){
  cart.push({name, price});
  count.innerText = cart.length;
}

function renderCart(){
  cartList.innerHTML = '';
  let sum = 0;

  cart.forEach(item=>{
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `<span>${item.name}</span><b>${item.price} ₽</b>`;
    cartList.appendChild(div);
    sum += item.price;
  });

  total.innerText = sum;
}

function checkout(){
  alert('Заказ оформлен!');
  cart = [];
  count.innerText = 0;
  renderCart();
}

showCatalog();