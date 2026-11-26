const productos = [
    {
        id: 1,
        nombre: "Conjunto Deportivo Zafira",
        categoria: "sets",
        precio: 180,
        badge: "Más vendido",
        tallas: ["CH", "M", "G", "EG"],
        imagen: "img/conjuntos.jpeg"
    },
    {
        id: 2,
        nombre: "Conjunto Deportivo Zafira",
        categoria: "sets",
        precio: 180,
        badge: "Más vendido",
        tallas: ["CH", "M", "G", "EG"],
        imagen: "img/conjuntos2.jpeg"
    },
    {
        id: 3,
        nombre: "Conjunto Deportivo Zafira",
        categoria: "sets",
        precio: 180,
        badge: "Más vendido",
        tallas: ["CH", "M", "G", "EG"],
        imagen: "img/conjuntos3.jpeg"
    },
    {
        id: 4,
        nombre: "Mallas Deportivas Zafira",
        categoria: "leggings",
        precio: 290,
        badge: "Nuevo",
        tallas: ["CH", "M", "G"],
        imagen: "img/Leggins .jpeg"
    },
    {
        id: 5,
        nombre: "Leggins Deportivos Zafira",
        categoria: "leggings",
        precio: 290,
        badge: "",
        tallas: ["CH", "M", "G"],
        imagen: "img/legginsa.jpeg"
    },
    {
        id: 6,
        nombre: "Short Deportivo Rosa",
        categoria: "leggings",
        precio: 290,
        badge: "Edición Zafira",
        tallas: ["CH", "M", "G", "EG"],
        imagen: "img/Post2.jpeg"
    },
    {
        id: 7,
        nombre: "Short Deportivo Brilla Morado",
        categoria: "leggings",
        precio: 290,
        badge: "Edición Zafira",
        tallas: ["CH", "M", "G", "EG"],
        imagen: "img/Post3.jpeg"
    },
    {
        id: 8,
        nombre: "Short Deportivo Brilla Gris",
        categoria: "leggings",
        precio: 290,
        badge: "Edición Zafira",
        tallas: ["CH", "M", "G", "EG"],
        imagen: "img/short1.jpeg"
    },
    {
        id: 9,
        nombre: "Mallas Deportivas Zafira",
        categoria: "leggings",
        precio: 290,
        badge: "Edición Zafira",
        tallas: ["CH", "M", "G", "EG"],
        imagen: "img/Mallas.jpeg"
    }
];

let carrito = [];
let tallasSeleccionadas = {};
let categoriaActual = "todos";
let textoBusqueda = "";

const productsContainer = document.getElementById("products-container");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
const cartCount = document.getElementById("cart-count");
const cartModal = document.getElementById("cart-modal");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalPrice = document.getElementById("cart-total-price");

function seleccionarTalla(productoId, talla, botonElemento) {
    tallasSeleccionadas[productoId] = talla;
    const contenedorTallas = botonElemento.parentElement;
    contenedorTallas.querySelectorAll(".size-btn").forEach(btn => {
        btn.classList.remove("selected");
    });
    botonElemento.classList.add("selected");
}

function mostrarProductos() {
    productsContainer.innerHTML = "";

    const filtrados = productos.filter(p => {
        const coincideCategoria = categoriaActual === "todos" || p.categoria === categoriaActual;
        const coincideTexto = p.nombre.toLowerCase().includes(textoBusqueda.toLowerCase()) ||
                              p.categoria.toLowerCase().includes(textoBusqueda.toLowerCase());
        return coincideCategoria && coincideTexto;
    });

    if (filtrados.length === 0) {
        productsContainer.innerHTML = `<p class="no-results">No encontramos prendas con "${textoBusqueda}". Intenta con otra palabra.</p>`;
        return;
    }

    filtrados.forEach(prod => {
        const tallaActiva = tallasSeleccionadas[prod.id] || prod.tallas[0];
        tallasSeleccionadas[prod.id] = tallaActiva;

        const badgeHTML = prod.badge ? `<span class="product-badge">${prod.badge}</span>` : "";

        const botonesTallasHTML = prod.tallas.map(talla => `
            <button 
                type="button" 
                class="size-btn ${talla === tallaActiva ? "selected" : ""}" 
                onclick="seleccionarTalla(${prod.id}, '${talla}', this)">
                ${talla}
            </button>
        `).join("");

        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
            ${badgeHTML}
            <img src="${prod.imagen}" alt="${prod.nombre}" class="product-img">
            <div class="product-info">
                <span class="product-category">${prod.categoria}</span>
                <h3 class="product-title">${prod.nombre}</h3>
                <p class="product-price">$${prod.precio} MXN</p>
                <div class="size-selector" aria-label="Seleccionar talla">
                    ${botonesTallasHTML}
                </div>
                <button class="add-btn" onclick="agregarAlCarrito(${prod.id})">Agregar a mi bolsa</button>
            </div>
        `;
        productsContainer.appendChild(card);
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".filter-btn.active").classList.remove("active");
        btn.classList.add("active");
        categoriaActual = btn.dataset.filter;
        mostrarProductos();
    });
});

if (searchInput) {
    searchInput.addEventListener("input", (e) => {
        textoBusqueda = e.target.value.trim();
        mostrarProductos();
    });
}

function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    const tallaElegida = tallasSeleccionadas[id] || producto.tallas[0];

    if (producto) {
        carrito.push({
            ...producto,
            talla: tallaElegida
        });
        actualizarCarrito();
    }
}

function actualizarCarrito() {
    cartCount.textContent = carrito.length;
    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (carrito.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-msg">
                <i class="fa-solid fa-bag-shopping"></i>
                Tu bolsa está vacía. ¡Elige tus prendas favoritas de ZAFIRA SPORT!
            </div>
        `;
        cartTotalPrice.textContent = "0";
        return;
    }

    carrito.forEach((item, index) => {
        total += item.precio;
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
            <img src="${item.imagen}" alt="${item.nombre}" class="cart-item-img">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.nombre}</div>
                <div class="cart-item-meta">
                    <span class="cart-size-pill">Talla ${item.talla}</span>
                    <span class="cart-item-price">$${item.precio} MXN</span>
                </div>
            </div>
            <button type="button" class="cart-remove-btn" onclick="eliminarDelCarrito(${index})" title="Quitar prenda">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        cartItemsContainer.appendChild(div);
    });

    cartTotalPrice.textContent = total;
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

// Abrir y cerrar Bolsa de Compras
document.getElementById("cart-btn").addEventListener("click", () => {
    cartModal.classList.add("is-open");
});

document.getElementById("close-cart").addEventListener("click", () => {
    cartModal.classList.remove("is-open");
});

// Abrir y cerrar Guía de Tallas
const sizeGuideModal = document.getElementById("size-guide-modal");
const openSizeGuideBtn = document.getElementById("open-size-guide");
const closeSizeGuideBtn = document.getElementById("close-size-guide");

if (openSizeGuideBtn && sizeGuideModal && closeSizeGuideBtn) {
    openSizeGuideBtn.addEventListener("click", () => {
        sizeGuideModal.classList.add("is-open");
    });

    closeSizeGuideBtn.addEventListener("click", () => {
        sizeGuideModal.classList.remove("is-open");
    });
}

window.addEventListener("click", (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove("is-open");
    }
    if (sizeGuideModal && e.target === sizeGuideModal) {
        sizeGuideModal.classList.remove("is-open");
    }
});

// Enviar pedido por WhatsApp
document.getElementById("checkout-btn").addEventListener("click", () => {
    if (carrito.length === 0) {
        alert("Tu bolsa está vacía.");
        return;
    }
    const lista = carrito.map(i => `- ${i.nombre} [Talla ${i.talla}] ($${i.precio} MXN)`).join("%0A");
    const total = cartTotalPrice.textContent;
    const mensaje = `Hola ZAFIRA SPORT, quiero hacer este pedido:%0A${lista}%0ATotal: $${total} MXN`;
    window.open(`https://wa.me/523521560374?text=${mensaje}`, "_blank");
});

mostrarProductos();
actualizarCarrito();

// Acordeón de Preguntas Frecuentes
document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
        const item = btn.parentElement;
        item.classList.toggle("active");
    });
});
