const products = [

    {
        id: 1,
        name: "Luxury Handbag",
        category: "bags",
        price: 35000,
        icon: "👜",
        color: "red"
    },

    {
        id: 2,
        name: "Travel Backpack",
        category: "bags",
        price: 28000,
        icon: "🎒",
        color: "blue"
    },

    {
        id: 3,
        name: "Classic Sneakers",
        category: "shoes",
        price: 45000,
        icon: "👟",
        color: "green"
    },

    {
        id: 4,
        name: "High Heel Shoes",
        category: "shoes",
        price: 40000,
        icon: "👠",
        color: "purple"
    },

    {
        id: 5,
        name: "Women's Dress",
        category: "clothes",
        price: 30000,
        icon: "👗",
        color: "yellow"
    },

    {
        id: 6,
        name: "Men's Shirt",
        category: "clothes",
        price: 18000,
        icon: "👕",
        color: "blue"
    },

    {
        id: 7,
        name: "Cooking Pot Set",
        category: "kitchen",
        price: 75000,
        icon: "🍳",
        color: "red"
    },

    {
        id: 8,
        name: "Electric Blender",
        category: "kitchen",
        price: 45000,
        icon: "🥤",
        color: "green"
    },

    {
        id: 9,
        name: "Smartphone",
        category: "devices",
        price: 250000,
        icon: "📱",
        color: "purple"
    },

    {
        id: 10,
        name: "Wireless Headphones",
        category: "devices",
        price: 55000,
        icon: "🎧",
        color: "yellow"
    },

    {
        id: 11,
        name: "Smart Watch",
        category: "devices",
        price: 65000,
        icon: "⌚",
        color: "blue"
    },

    {
        id: 12,
        name: "Kitchen Air Fryer",
        category: "kitchen",
        price: 85000,
        icon: "🍟",
        color: "red"
    }
];

let cart = [];

const productContainer =
    document.getElementById("productContainer");

const cartCount =
    document.getElementById("cartCount");

const cartModal =
    document.getElementById("cartModal");

const checkoutModal =
    document.getElementById("checkoutModal");


// DISPLAY PRODUCTS

function displayProducts(list) {

    productContainer.innerHTML = "";

    if (list.length === 0) {

        productContainer.innerHTML =
            "<h2>No products found 😔</h2>";

        return;
    }

    list.forEach(product => {

        const productCard = document.createElement("div");

        productCard.className = "product";

        productCard.innerHTML = `

            <div class="product-image ${product.color}">
                ${product.icon}
            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>
                    Category:
                    ${product.category}
                </p>

                <p class="price">
                    ₦${product.price.toLocaleString()}
                </p>

                <button
                    class="add-cart"
                    onclick="addToCart(${product.id})">

                    Add to Cart 🛒

                </button>

            </div>
        `;

        productContainer.appendChild(productCard);
    });
}


// ADD TO CART

function addToCart(id) {

    const product =
        products.find(item => item.id === id);

    cart.push(product);

    updateCart();

    recommend(product.category);

    alert(product.name + " added to your cart! 🛒");
}


// UPDATE CART

function updateCart() {

    cartCount.textContent = cart.length;

    displayCart();
}


// DISPLAY CART

function displayCart() {

    const cartItems =
        document.getElementById("cartItems");

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

        document.getElementById("cartTotal")
            .textContent = "0";

        return;
    }

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((product, index) => {

        total += product.price;

        const item =
            document.createElement("div");

        item.className = "cart-product";

        item.innerHTML = `

            <div>
                <strong>${product.icon}
                ${product.name}</strong>

                <br>

                ₦${product.price.toLocaleString()}
            </div>

            <button
                class="remove-btn"
                onclick="removeFromCart(${index})">

                Remove

            </button>
        `;

        cartItems.appendChild(item);
    });

    document.getElementById("cartTotal")
        .textContent = total.toLocaleString();
}


// REMOVE ITEM

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}


// SEARCH

document
    .getElementById("searchBtn")
    .addEventListener("click", searchProducts);


document
    .getElementById("searchInput")
    .addEventListener("keyup", function(event) {

        if (event.key === "Enter") {
            searchProducts();
        }

    });


function searchProducts() {

    const search =
        document.getElementById("searchInput")
            .value
            .toLowerCase()
            .trim();

    if (!search) {

        displayProducts(products);

        document.getElementById(
            "recommendationText"
        ).textContent =
            "Search for something you like and we'll recommend products for you.";

        return;
    }

    const results =
        products.filter(product =>

            product.name
                .toLowerCase()
                .includes(search)

            ||

            product.category
                .toLowerCase()
                .includes(search)
        );

    displayProducts(results);

    makeRecommendation(search);
}


// CATEGORY FILTER

document
    .querySelectorAll(".category-btn")
    .forEach(button => {

        button.addEventListener("click", function() {

            document
                .querySelectorAll(".category-btn")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            this.classList.add("active");

            const category =
                this.dataset.category;

            if (category === "all") {

                displayProducts(products);

            } else {

                const filtered =
                    products.filter(product =>
                        product.category === category
                    );

                displayProducts(filtered);
            }
        });
    });


// RECOMMENDATIONS

function makeRecommendation(search) {

    let category = "";

    if (
        search.includes("shoe") ||
        search.includes("sneaker") ||
        search.includes("heel")
    ) {
        category = "shoes";
    }

    else if (
        search.includes("bag") ||
        search.includes("backpack")
    ) {
        category = "bags";
    }

    else if (
        search.includes("shirt") ||
        search.includes("dress") ||
        search.includes("cloth")
    ) {
        category = "clothes";
    }

    else if (
        search.includes("pot") ||
        search.includes("kitchen") ||
        search.includes("blender") ||
        search.includes("air fryer")
    ) {
        category = "kitchen";
    }

    else if (
        search.includes("phone") ||
        search.includes("headphone") ||
        search.includes("watch") ||
        search.includes("device")
    ) {
        category = "devices";
    }

    if (category) {

        recommend(category);

    } else {

        document.getElementById(
            "recommendationText"
        ).textContent =
            "We couldn't find an exact match, but check out our featured products!";
    }
}


function recommend(category) {

    const recommendations =
        products.filter(product =>
            product.category === category
        );

    if (recommendations.length > 0) {

        document.getElementById(
            "recommendationText"
        ).innerHTML =
            `Because you're interested in <strong>${category}</strong>,
             you may also like:
             <strong>${recommendations
                 .slice(0, 3)
                 .map(item => item.name)
                 .join(", ")}</strong>.`;
    }
}


// CART BUTTON

document
    .getElementById("cartBtn")
    .addEventListener("click", function() {

        cartModal.style.display = "block";

    });


function closeCart() {

    cartModal.style.display = "none";

}


// CHECKOUT

function openCheckout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    const total =
        cart.reduce(
            (sum, product) =>
                sum + product.price,
            0
        );

    document.getElementById(
        "paymentTotal"
    ).textContent =
        total.toLocaleString();

    cartModal.style.display = "none";

    checkoutModal.style.display = "block";
}


function closeCheckout() {

    checkoutModal.style.display = "none";

}


// PAYMENT FORM

document
    .getElementById("paymentForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        alert(
            "🎉 Order placed successfully! " +
            "Thank you for shopping with Favour Store."
        );

        cart = [];

        updateCart();

        checkoutModal.style.display = "none";

        this.reset();
    });


// CLOSE MODALS WHEN CLICKING OUTSIDE

window.addEventListener("click", function(event) {

    if (event.target === cartModal) {

        cartModal.style.display = "none";
    }

    if (event.target === checkoutModal) {

        checkoutModal.style.display = "none";
    }
});


// SCROLL TO PRODUCTS

function scrollToProducts() {

    document
        .querySelector("main")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// INITIAL DISPLAY

displayProducts(products);