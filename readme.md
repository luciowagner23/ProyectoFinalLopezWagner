# Colchones del Rey - Proyecto Final JS
**Alumno:** Lucio Lopez Wagner
**Curso:** JavaScript - Coderhouse

## 📌 Notas para el tutor
Buenas! Dejo un par de aclaraciones rápidas para cuando corrijan el TP:

1. **Live Server:**  abran el index.html usando la extensión Live Server de VS Code. Como uso fetch() para llamar al .json local.... si lo abren con doble clic normal les va a tirar error de CORS 
2. **Archivos JS:** Dividí la lógica en dos archivos para no armar demasiado código: js/main.js (maneja el DOM y carga los productos) y js/carrito.js (todo lo del storage y la matemática del carrito).
3. **Imágenes:** Metí las fotos descargadas en la carpeta /assets así no dependo de links de internet que a veces se caen y te rompen el diseño.
4. **Checkout:** El formulario con los datos de envío ya lo dejé completado con mis datos. Lo hice así (como sugería la consigna) para que no pierdan tiempo tipeando cuando prueben que ande la compra.
5. **Validación:** Le metí una traba rápida para que no te deje darle a "Finalizar Compra" si el carrito está vacío.
6. **Alertas y Consola:** Borré todos los console.log que usé para ir probando el código... También volé los alerts nativos feos y metí los avisos con SweetAlert2 y Toastify para que quede mejor