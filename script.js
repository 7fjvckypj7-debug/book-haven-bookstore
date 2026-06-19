function subscribeAlert() {
    alert("Thank you for subscribing.");
}
function addToCartAlert() {
    alert("Item added to the cart.");
}
function clearCartAlert() {
    alert("Cart cleared.");
}
function processOrderAlert() {
    alert("Thank you for your order.");
}
function messageAlert() {
    alert("Thank you for your message.");
}
let cart = [];

function addToCartStorage(itemName) {
    cart.push(itemName);
    sessionStorage.setItem("shoppingCart", JSON.stringify(cart));
    alert("Item added to the cart.");
}

function viewCartStorage() {
    let storedCart = JSON.parse(sessionStorage.getItem("shoppingCart")) || [];

    if (storedCart.length === 0) {
        alert("Your cart is empty.");
    } else {
        alert("Cart Items: " + storedCart.join(", "));
    }
}

function clearCartStorage() {
    sessionStorage.removeItem("shoppingCart");
    cart = [];
    alert("Cart cleared.");
}

function processOrderStorage() {
    sessionStorage.removeItem("shoppingCart");
    cart = [];
    alert("Thank you for your order.");
}

function saveContactForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    localStorage.setItem("customerName", name);
    localStorage.setItem("customerEmail", email);
    localStorage.setItem("customerMessage", message);

    alert("Thank you for your message.");
}