let products = [
    { id: "1", title: "Mobile", price: 12345, quantity: 10, category: "Electronics" },
    { id: "2", title: "Headphone", price: 345, quantity: 15, category: "Electronics" },
    { id: "3", title: "T-Shirt", price: 945, quantity: 20, category: "Clothing" },
];

let cart = [];
const shipping_charges = 100;
const discount = 5;
let editID = null;

const renderProductsElmt = document.querySelector("#renderProducts");
const titleElmt = document.querySelector("#title");
const categoryElmt = document.querySelector("#category");
const priceElmt = document.querySelector("#price");
const quantityElmt = document.querySelector("#quantity");
const addUpdateBTN = document.getElementById("add-and-update");
const cartRenderElmt = document.querySelector("#cartList");
const amtDetailsElmt = document.querySelector("#amtDetails");

function saveToLocal(prodList = products) {
    localStorage.setItem("B104-6", JSON.stringify(prodList));
}
function getFromLocal() {
    return JSON.parse(localStorage.getItem("B104-6")) || [];
}
function saveCartToLocal(cartList = cart) {
    localStorage.setItem("cart_B104-6", JSON.stringify(cartList));
}
function getCartFromLocal() {
    return JSON.parse(localStorage.getItem("cart_B104-6")) || [];
}

function updateCartBadge() {
    const badge = document.querySelector("#cartLength");
    if (badge) {
        badge.textContent = getCartFromLocal().length;
    }
}

function clearForm() {
    if (titleElmt) titleElmt.value = "";
    if (categoryElmt) categoryElmt.value = "";
    if (priceElmt) priceElmt.value = "";
    if (quantityElmt) quantityElmt.value = "";
    editID = null;
    if (addUpdateBTN) addUpdateBTN.textContent = "Add New Product";
}

function renderProducts() {
    const prods = getFromLocal();
    const searchInput = document.querySelector("#searchInput");
    const filterCategory = document.querySelector("#filterCategory");

    const searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const selectedCat = filterCategory ? filterCategory.value : "All";

    const filteredProds = prods.filter((prod) => {
        const matchesTitle = prod.title.toLowerCase().includes(searchText);
        const matchesCategory = selectedCat === "All" || prod.category === selectedCat;
        return matchesTitle && matchesCategory;
    });

    if (filteredProds.length === 0) {
        renderProductsElmt.innerHTML = `<div class="col-12 text-center text-secondary py-4">No matching products found.</div>`;
        return;
    }

    renderProductsElmt.innerHTML = filteredProds.map((prod) => `
        <div class="col-sm-12 col-md-6 col-lg-3 mb-3">
            <div class="card text-bg-secondary h-100">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${prod.title}
                        <span>(${prod.quantity})</span>
                    </h5>
                    <div>
                        <span class="badge text-bg-warning">${prod.category}</span>
                    </div>
                    <p class="card-text mt-2">Price : ₹ <i>${prod.price}</i></p>
                    <div class="mt-auto">
                        <button class="btn btn-success btn-sm" onclick="EditProduct('${prod.id}')">Edit</button>
                        <button class="btn btn-danger btn-sm" onclick="deleteProd('${prod.id}')">Delete</button>
                        <button class="btn btn-primary btn-sm" onclick="addToCart('${prod.id}')" ${prod.quantity < 1 ? "disabled" : ""}>
                            ${prod.quantity < 1 ? "Out of Stock" : "Add To Cart"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

function EditProduct(ID) {
    const prods = getFromLocal();
    const prodForUpdate = prods.find((p) => p.id == ID);
    titleElmt.value = prodForUpdate.title;
    categoryElmt.value = prodForUpdate.category;
    priceElmt.value = prodForUpdate.price;
    quantityElmt.value = prodForUpdate.quantity;

    editID = ID;
    addUpdateBTN.textContent = "Update Product";
}

function AddAndUpdate() {
    if (!titleElmt.value.trim() || !categoryElmt.value || !priceElmt.value || !quantityElmt.value) {
        alert("Please fill in all product fields.");
        return;
    }

    const prods = getFromLocal();
    if (editID !== null) {
        const index = prods.findIndex((p) => p.id == editID);
        prods[index].title = titleElmt.value.trim();
        prods[index].category = categoryElmt.value;
        prods[index].price = Number(priceElmt.value);
        prods[index].quantity = Number(quantityElmt.value);
        saveToLocal(prods);
        renderProducts();
        clearForm();
    } else {
        const newProduct = {
            id: String(Date.now()),
            title: titleElmt.value.trim(),
            category: categoryElmt.value,
            price: Number(priceElmt.value),
            quantity: Number(quantityElmt.value)
        };
        prods.push(newProduct);
        saveToLocal(prods);
        renderProducts();
        clearForm();
    }
}

if (addUpdateBTN) {
    addUpdateBTN.addEventListener("click", AddAndUpdate);
}

function deleteProd(ID) {
    const prods = getFromLocal();
    const index = prods.findIndex((p) => p.id == ID);
    prods.splice(index, 1);
    saveToLocal(prods);
    renderProducts();
}

function addToCart(ID) {
    const prodFromLocal = getFromLocal();
    const prodForCart = prodFromLocal.find((p) => p.id == ID);

    if (!prodForCart) {
        alert("Product not found");
        return;
    }
    if (prodForCart.quantity < 1) {
        alert("Product Not Available");
        return;
    }

    const cartFrmLocal = getCartFromLocal();
    const index = cartFrmLocal.findIndex((p) => p.prod_id == ID);

    if (index === -1) {
        cartFrmLocal.push({
            prod_id: prodForCart.id,
            prod_title: prodForCart.title,
            prod_price: Number(prodForCart.price),
            prod_quantity: 1
        });
    } else {
        if (cartFrmLocal[index].prod_quantity >= prodForCart.quantity) {
            alert("Maximum available stock reached!");
            return;
        }
        cartFrmLocal[index].prod_quantity += 1;
    }

    saveCartToLocal(cartFrmLocal);
    updateCartBadge();
    alert(`${prodForCart.title} added to cart!`);
}

function changeQty(ID, delta) {
    const cartFrmLocal = getCartFromLocal();
    const prods = getFromLocal();
    const index = cartFrmLocal.findIndex((p) => p.prod_id == ID);
    const product = prods.find((p) => p.id == ID);

    if (index === -1) return;

    const newQty = cartFrmLocal[index].prod_quantity + delta;
    if (newQty < 1) {
        removeFromCart(ID);
        return;
    }
    if (product && newQty > product.quantity) {
        alert("Cannot exceed available stock!");
        return;
    }

    cartFrmLocal[index].prod_quantity = newQty;
    saveCartToLocal(cartFrmLocal);
    renderCart();
    updateCartBadge();
}

function removeFromCart(ID) {
    let cartFrmLocal = getCartFromLocal();
    cartFrmLocal = cartFrmLocal.filter((p) => p.prod_id != ID);
    saveCartToLocal(cartFrmLocal);
    renderCart();
    updateCartBadge();
}

function checkoutOrder() {
    const cartFrmLocal = getCartFromLocal();
    if (cartFrmLocal.length === 0) return;

    const prods = getFromLocal();
    cartFrmLocal.forEach((cartItem) => {
        const prodIndex = prods.findIndex((p) => p.id == cartItem.prod_id);
        if (prodIndex !== -1) {
            prods[prodIndex].quantity = Math.max(0, prods[prodIndex].quantity - cartItem.prod_quantity);
        }
    });

    saveToLocal(prods);
    saveCartToLocal([]);
    renderCart();
    updateCartBadge();
    alert("Order placed successfully! Thank you for shopping with us.");
}

function renderCart() {
    const cartFrmLocal = getCartFromLocal();

    if (cartFrmLocal.length === 0) {
        cartRenderElmt.innerHTML = `<tr><td colspan="6" class="text-center">Your cart is empty</td></tr>`;
        amtDetailsElmt.innerHTML = `<p class="mb-0">Add products from the Home page to see price details.</p>`;
        return;
    }

    cartRenderElmt.innerHTML = cartFrmLocal.map((p, i) => `
        <tr>
            <th scope="row">${i + 1}</th>
            <td>${p.prod_title}</td>
            <td>₹ ${p.prod_price}</td>
            <td>
                <button class="btn btn-sm btn-outline-dark" onclick="changeQty('${p.prod_id}', -1)">-</button>
                <span class="mx-2">${p.prod_quantity}</span>
                <button class="btn btn-sm btn-outline-dark" onclick="changeQty('${p.prod_id}', 1)">+</button>
            </td>
            <td>₹ ${p.prod_quantity * p.prod_price}</td>
            <td>
                <button class="btn btn-sm btn-danger" onclick="removeFromCart('${p.prod_id}')">Remove</button>
            </td>
        </tr>
    `).join("");

    const amtOfAllProducts = cartFrmLocal.reduce((sum, p) => sum + (p.prod_price * p.prod_quantity), 0);
    const discountedPrice = (amtOfAllProducts * discount) / 100;
    const totalAmount = amtOfAllProducts - discountedPrice + shipping_charges;

    amtDetailsElmt.innerHTML = `
        <div>
            <h5>Price Details</h5>
            <hr>
            <p>Subtotal: ₹ <del>${amtOfAllProducts}</del></p>
            <p class="text-success">Discount (${discount}%): - ₹ ${discountedPrice}</p>
            <p>Shipping Charges: ₹ ${shipping_charges}</p>
            <hr>
            <h5>Total Amount: ₹ ${totalAmount}</h5>
            <div class="d-grid mt-3">
                <button class="btn btn-success btn-lg" onclick="checkoutOrder()">Place Order</button>
            </div>
        </div>
    `;
}

window.addEventListener("DOMContentLoaded", () => {
    if (!localStorage.getItem("B104-6")) {
        saveToLocal(products);
    }
    if (!localStorage.getItem("cart_B104-6")) {
        saveCartToLocal([]);
    }

    if (renderProductsElmt) {
renderProducts();
}
if (cartRenderElmt) {
renderCart();
}
updateCartBadge();
});