const contenedorCartas = document.getElementById('grilla-productos');
const loaderDiv = document.getElementById('loader');
const errorDiv = document.getElementById('mensaje-error');

let productosStock = [];

async function obtenerCatalogo() {
    try {
        const respuesta = await fetch('data/productos.json');
        if (!respuesta.ok) {
            throw new Error("Fallo en el fetch");
        }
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

    lista.forEach(producto => {
        const divCol = document.createElement('div');
        divCol.className = 'col-12 col-md-6 col-lg-3 mb-4';
        
        divCol.innerHTML = `
            <div class="card h-100 shadow-sm card-producto">
                <img src="${producto.imagen}" class="card-img-top" alt="${producto.nombre}">
                <div class="card-body d-flex flex-column align-items-center text-center">
                    <h6 class="fw-bold">${producto.nombre}</h6>
                    <p class="text-muted small">${producto.categoria}</p>
                    <p class="text-primary fw-bold fs-5 mt-auto">$${producto.precio.toLocaleString('es-AR')}</p>
                </div>
            </div>
        `;

        const btnAgregar = document.createElement('button');
        btnAgregar.className = "btn btn-dark w-100 mt-2";
        btnAgregar.innerText = "Añadir al carrito";
        
        btnAgregar.addEventListener('click', () => {
            agregarAlCarrito(producto);
        });

        divCol.querySelector('.card-body').appendChild(btnAgregar);
        contenedorCartas.appendChild(divCol);
    });
}

obtenerCatalogo();