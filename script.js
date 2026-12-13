// 1. The cart is a list variable(understand variables like boxex containg items, here cart is variable and our item is the product and its prices). It starts empty.
let cart = [];

// 2. Find the spots on the page we want to change.
const itemsList = document.getElementById("cart-items");
const totalSpan = document.getElementById("cart-total");

// 3. this one find ur buttons and then listen to them when they are clicked.
const buttons = document.querySelectorAll("button");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    cart.push({ name: name, price: price });
    showCart();
  });
});

// 4. Redraw the cart on the page.
function showCart() {
  itemsList.innerHTML = "";
  let total = 0;

  cart.forEach(function (item, index) {
    const li = document.createElement("li");
    li.textContent = item.name + " - ₹" + item.price + " ";

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      cart.splice(index, 1);
      showCart();
    });

    li.appendChild(removeBtn);
    itemsList.appendChild(li);
    total += item.price;
  });

  totalSpan.textContent = total;
}



// everything might seem TOUGH tough, but dw  i got ts