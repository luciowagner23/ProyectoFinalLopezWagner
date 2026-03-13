let carrito = JSON.parse(localStorage.getItem('carritoColchones')) || [];

const divCarrito = document.getElementById('items-carrito');
const totalCarrito = document.getElementById('precio-total');
const badgeContador = document.getElementById('contador-carrito');

function actualizarStorage() {
    localStorage.setItem('carritoColchones', JSON.stringify(carrito));
}

function agregarAlCarrito(producto) {
    const yaExiste = carrito.find(item => item.id === producto.id);
    if (yaExiste) {
        yaExiste.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }
    renderCarrito();
    actualizarStorage();
    Toastify({
        text: "Agregado correctamente",
        duration: 1500,
        style: { background: "linear-gradient(to right, #00b09b, #96c93d)" }
    }).showToast();
}

function quitarDelCarrito(id) {
    carrito = carrito.filter(prod => prod.id !== id);
    renderCarrito();
    actualizarStorage();
}

function renderCarrito() {
    divCarrito.innerHTML = "";
    let acumuladoTotal = 0;
    let cantFinal = 0;

    if (carrito.length === 0) {
        divCarrito.innerHTML = '<p class="text-center mt-4">No hay productos elegidos.</p>';
    } else {
        carrito.forEach(item => {
            const tempDiv = document.createElement('div');
            tempDiv.classList.add('border-bottom', 'mb-2', 'pb-2');
            tempDiv.innerHTML = `
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <p class="m-0 fw-bold">${item.nombre}</p>
                        <p class="m-0 small">Cantidad: ${item.cantidad} - $${(item.precio * item.cantidad).toLocaleString('es-AR')}</p>
                    </div>
                    <button class="btn btn-danger btn-sm" onclick="quitarDelCarrito(${item.id})">X</button>
                </div>`;
            divCarrito.appendChild(tempDiv);
            acumuladoTotal += item.precio * item.cantidad;
            cantFinal += item.cantidad;
        });
    }
    totalCarrito.innerText = acumuladoTotal.toLocaleString('es-AR');
    badgeContador.innerText = cantFinal;
}

renderCarrito();