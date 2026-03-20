let carrito = JSON.parse(localStorage.getItem('carritoColchones')) || [];

const divCarrito = document.getElementById('items-carrito');
const totalCarrito = document.getElementById('precio-total');
const badgeContador = document.getElementById('contador-carrito');
const vaciarBtn = document.getElementById('btn-vaciar');
const finalizarBtn = document.getElementById('btn-comprar');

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
        text: "Agregado al carrito",
        duration: 1500,
        gravity: "bottom",
        style: { background: "linear-gradient(to right, #00b09b, #96c93d)" }
    }).showToast();
}

function sumarCantidad(id) {
    const prod = carrito.find(item => item.id === id);
    if (prod) {
        prod.cantidad++;
        renderCarrito();
        actualizarStorage();
    }
}

function restarCantidad(id) {
    const prod = carrito.find(item => item.id === id);
    if (prod) {
        if (prod.cantidad > 1) {
            prod.cantidad--;
        } else {
            quitarDelCarrito(id);
        }
        renderCarrito();
        actualizarStorage();
    }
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
        divCarrito.innerHTML = '<p class="text-center mt-4 text-muted">El carrito está vacío.</p>';
    } else {
        carrito.forEach(item => {
            const tempDiv = document.createElement('div');
            tempDiv.className = 'border-bottom mb-2 pb-2 d-flex justify-content-between align-items-center';
            
            const infoDiv = document.createElement('div');
            infoDiv.innerHTML = `
                <p class="m-0 fw-bold" style="font-size: 0.9rem;">${item.nombre}</p>
                <p class="m-0 small text-primary">$${(item.precio * item.cantidad).toLocaleString('es-AR')}</p>
            `;

            const controlesDiv = document.createElement('div');
            controlesDiv.className = 'd-flex align-items-center gap-2';

            const btnMenos = document.createElement('button');
            btnMenos.className = 'btn btn-sm btn-outline-secondary';
            btnMenos.innerText = '-';
            btnMenos.addEventListener('click', () => restarCantidad(item.id));

            const spanCant = document.createElement('span');
            spanCant.className = 'fw-bold';
            spanCant.innerText = item.cantidad;

            const btnMas = document.createElement('button');
            btnMas.className = 'btn btn-sm btn-outline-secondary';
            btnMas.innerText = '+';
            btnMas.addEventListener('click', () => sumarCantidad(item.id));

            const btnBorrar = document.createElement('button');
            btnBorrar.className = 'btn btn-sm btn-danger ms-2';
            btnBorrar.innerText = 'X';
            btnBorrar.addEventListener('click', () => quitarDelCarrito(item.id));

            controlesDiv.append(btnMenos, spanCant, btnMas, btnBorrar);
            tempDiv.append(infoDiv, controlesDiv);
            divCarrito.appendChild(tempDiv);
            
            acumuladoTotal += item.precio * item.cantidad;
            cantFinal += item.cantidad;
        });
    }

    totalCarrito.innerText = acumuladoTotal.toLocaleString('es-AR');
    badgeContador.innerText = cantFinal;
}

vaciarBtn.addEventListener('click', () => {
    if (carrito.length > 0) {
        Swal.fire({
            title: '¿Vaciar el carrito?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, vaciar',
            cancelButtonText: 'Cancelar'
        }).then((res) => {
            if (res.isConfirmed) {
                carrito = [];
                actualizarStorage();
                renderCarrito();
            }
        });
    }
});

finalizarBtn.addEventListener('click', () => {
    if (carrito.length === 0) {
        Swal.fire('Oops!', 'No hay productos en tu pedido.', 'info');
        return;
    }

    const nombre = document.getElementById('form-nombre').value.trim();
    const apellido = document.getElementById('form-apellido').value.trim();
    const tel = document.getElementById('form-tel').value.trim();
    const direccion = document.getElementById('form-direccion').value.trim();
    const pago = document.getElementById('form-pago').value;

    if (!nombre || !apellido || !tel || !direccion || !pago) {
        Swal.fire('Datos incompletos', 'Por favor completá todos los datos de envío y pago.', 'warning');
        return;
    }

    let detalleTicket = `<div class="text-start mt-3 border-top pt-3">
        <p><b>A nombre de:</b> ${nombre} ${apellido}<br>
        <b>Enviando a:</b> ${direccion} (Tel: ${tel})<br>
        <b>Medio de pago:</b> ${pago}</p>
        <hr>
        <h6>Resumen de productos:</h6><ul class="list-unstyled">`;
        
    let totalCosto = 0;
    carrito.forEach(prod => {
        detalleTicket += `<li>${prod.cantidad}x ${prod.nombre} - $${(prod.precio * prod.cantidad).toLocaleString('es-AR')}</li>`;
        totalCosto += prod.precio * prod.cantidad;
    });

    detalleTicket += `</ul><hr><h5 class="text-end">Total a pagar: $${totalCosto.toLocaleString('es-AR')}</h5></div>`;

    Swal.fire({
        title: '¡Compra Exitosa!',
        html: detalleTicket,
        icon: 'success',
        confirmButtonText: 'Cerrar y volver al inicio'
    }).then(() => {
        carrito = [];
        actualizarStorage();
        renderCarrito();
        
        document.getElementById('form-nombre').value = "";
        document.getElementById('form-apellido').value = "";
        document.getElementById('form-tel').value = "";
        document.getElementById('form-direccion').value = "";
        document.getElementById('form-pago').value = "";

        bootstrap.Offcanvas.getInstance(document.getElementById('offcanvasCarrito')).hide();
    });
});

renderCarrito();