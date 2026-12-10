
let cart = [];  

function addToCart(name, price) {
    cart.push({ name: name, price: price });
    alert("Added: " + name + "\nPrice: " + price + " dt");
}

function confirmOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    window.location.href = "confirmorder.html"; 
}
