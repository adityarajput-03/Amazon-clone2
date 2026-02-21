let cart = [];
let total = 0;

// Add to cart
function addToCart(name, price) {
    let existingProduct = cart.find(item => item.name === name);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
}

// Remove item
function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
    updateCart();
}

// Update cart UI
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";
    total = 0;
    let itemCount = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        itemCount += item.quantity;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.name} (x${item.quantity}) - ₹${item.price * item.quantity}
            <button onclick="removeItem('${item.name}')">Remove</button>
        `;
        cartItems.appendChild(li);
    });

    cartCount.textContent = itemCount;
    cartTotal.textContent = total;
}


function filterOptions() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const productName = card.querySelector("h4").textContent.toLowerCase();

        if (productName.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}


function toggleCart() {
        let box = document.getElementById("cartBox");
        box.style.display = box.style.display == "block" ? "none" : "block";
    }

