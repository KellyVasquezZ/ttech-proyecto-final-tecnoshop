// Obtener productos por el código de la categoría
function getProductsByCategory(categoryCode = "") {
    if (categoryCode === null || categoryCode == "") {
        return product_list;
    } else {
        return product_list.filter(product => product.category_code === categoryCode);
    }
}

// Obtener un producto por el código
function getProductByCode(productCode = "") {
    return product_list.find(product => product.code === productCode)
}

// Mostrar carrito de compras
function showShoppingCart() {
    let cart_products = document.getElementById("cart_products");
    cart_products.innerHTML = "";
    let totalValue = 0;

    shoppingCart = getShoppingCart();

    shoppingCart.forEach((element, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            <div class="d-flex justify-content-between align-items-center p-2">
                <div class="row">
                    <p class="my-0">${element.name}</p>
                    <small>$${element.price.toLocaleString("es-CO")}</small>
                </div>
                <a class="btn btn-outline-danger btn-sm" onclick="removeProduct('${index}')">
                    <i class="fa fa-times"></i>
                </a>
            </div>
        `;
        cart_products.appendChild(li);
        totalValue = totalValue + element.price;
    });
    let total_sale = document.getElementById("total_sale");
    total_sale.innerText = totalValue.toLocaleString("es-CO");
}

// Obtener carrito de compras
function getShoppingCart() {
    let shoppingCart = [];
    const str = localStorage.getItem("shoppingCart");
    if (str) {
        shoppingCart = JSON.parse(str);
    }
    return shoppingCart;
}

// Agregar un producto al carrito de compras
function addProduct(product, showCart = true) {
    shoppingCart = getShoppingCart();
    shoppingCart.push(product);
    localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
    if (showCart === true) {
        showShoppingCart();
    }
}

// Remover un producto del carrito de compras
function removeProduct(index) {
    shoppingCart = getShoppingCart();
    shoppingCart.splice(index, 1);
    localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
    showShoppingCart();
}

// Vaciar carrito de compras
function emptyShoppingCart() {
    shoppingCart = [];
    localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
    showShoppingCart();
}