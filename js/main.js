const contenedorCartas = document.getElementById('grilla-productos');
const loaderDiv = document.getElementById('loader');
const errorDiv = document.getElementById('mensaje-error');
const vaciarBtn = document.getElementById('btn-vaciar');
const finalizarBtn = document.getElementById('btn-comprar');

let productosStock = [];

async function obtenerCatalogo() {
    try {
        const respuesta = await fetch('data/productos.json');
        if (!respuesta.ok) throw new Error("Error fetch");
        productosStock = await respuesta.json();
        crearCards(productosStock);
    } catch (err) {
        errorDiv.classList.remove('d-none');
    } finally {
        loaderDiv.style.display = 'none';
    }
}

function crearCards(lista) {
    contenedorCartas.innerHTML = "";
    lista.forEach(p => {
        const divCol = document.createElement('div');
        divCol.className = 'col-12 col-md-6 col-lg-3 mb-4';
        divCol.innerHTML = `
            <div class="card h-100 shadow-sm card-producto">
                <img src="${p.imagen}" class="card-img-top" alt="${p.nombre}">
                <div class="card-body d-flex flex-column">
                    <h6 class="fw-bold">${p.nombre}</h6>
                    <p class="text-muted" style="font-size: 0.8rem">${p.categoria}</p>
                    <p class="text-primary fw-bold mt-auto">$${p.precio.toLocaleString('es-AR')}</p>
                    <button class="btn btn-dark btn-agregar mt-3" data-id="${p.id}">Añadir al carrito</button>
                </div>
            </div>`;
        contenedorCartas.appendChild(divCol);
    });

    document.querySelectorAll('.btn-agregar').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idClick = parseInt(e.target.getAttribute('data-id'));
            const seleccionado = productosStock.find(item => item.id === idClick);
            agregarAlCarrito(seleccionado);
        });
    });
}

vaciarBtn.addEventListener('click', () => {
    if (carrito.length > 0) {
        Swal.fire({
            title: '¿Querés vaciar el carrito?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, borrar todo',
            cancelButtonText: 'No, cancelar'
        }).then((res) => {
            if (res.isConfirmed) {
                carrito = [];
                actualizarStorage();
                renderCarrito();
                Swal.fire('Vaciado', 'El carrito se limpió.', 'success');
            }
        });
    }
});

finalizarBtn.addEventListener('click', () => {
    if (carrito.length === 0) {
        Swal.fire('Oops!', 'Tu carrito está vacío.', 'info');
        return;
    }
    Swal.fire({
        title: '¡Compra confirmada!',
        text: `Gracias Lucio, pronto enviaremos tu pedido a Padua.`,
        icon: 'success'
    }).then(() => {
        carrito = [];
        actualizarStorage();
        renderCarrito();
        bootstrap.Offcanvas.getInstance(document.getElementById('offcanvasCarrito')).hide();
    });
});

obtenerCatalogo();