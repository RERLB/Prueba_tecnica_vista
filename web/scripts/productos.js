/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Other/javascript.js to edit this template
 */
export let arregloProductos = [];


document.addEventListener("DOMContentLoaded", () => {
    const rutaActual = window.location.pathname;
    if (rutaActual.includes("productos.html")) {
        cargarParaProductos();

    }else{
        cargarProductoParaOrdenCompra();
    }
});

async function cargarParaProductos(){
    consultarProductos();
}

async function cargarProductoParaOrdenCompra(){
   await consultarProductos();
    await llenarListaProductos();
}


async function consultarProductos() {
    let url = "http://localhost:3001/api/producto";
    try {
        let resp = await fetch(url, {
            method: "GET",
            headers: {'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'}
        });
        let datos = await resp.json();
        if (datos.error || datos.exception) {
            console.error("Error del servidor:", datos.error || datos.exception);
            return;
        }

        arregloProductos = datos;
        
        const rutaActual = window.location.pathname;
        if (rutaActual.includes("productos.html")) {
            llenarTablaProductos();
        }else{
            llenarListaProductos();
        }
        
    } catch (err) {
        console.error("Error en la petición:", err);
        // Datos de prueba para que no se vea vacío si no hay API
        Becarios = [{id: 1, nombre: "Error", apellido: "Al cargar"}];
        fillTableBecarios();
    }
}

function llenarListaProductos() {
    const SeleccionProductos = document.getElementById("lstProductos");
    if (SeleccionProductos) {
        let contenido = '';
        arregloProductos.forEach(datoProducto => {
            contenido += `<option value="${datoProducto.idproducto}">${datoProducto.nombre}</option>`;
        });
        SeleccionProductos.innerHTML = contenido;
    }
}

