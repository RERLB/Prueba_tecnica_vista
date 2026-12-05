/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Other/javascript.js to edit this template
 */

let arregloOrdenCompra = [];



import { arregloUsuarios } from './usuarios.js';
import { arregloProductos } from './productos.js';

document.addEventListener("DOMContentLoaded", () => {
    const rutaActual = window.location.pathname;
    if (rutaActual.includes("ordendecompra.html")) {
        cargarParaOrdenDeCompra();
    }
});

async function cargarParaOrdenDeCompra() {
    await consultarTablaOrdenDeCompra();
}

async function consultarTablaOrdenDeCompra() {
    let url = "http://localhost:3001/api/orden";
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

        arregloOrdenCompra = Array.isArray(datos) ? datos : [datos];

        llenarTablaOrdenCompra();
        calcularGranTotal();
    } catch (err) {
        console.error("Error en la petición:", err);
    }
}

window.GuardarOrdenCompra = GuardarOrdenCompra;
async function GuardarOrdenCompra()
{
    let usuarioSeleccionado = parseInt(document.getElementById("lstUsuarios").value);
    let productoSeleccionado = parseInt(document.getElementById("lstProductos").value);
    let cantidad = parseInt(document.getElementById("txtCantidad").value);
    let precioUnitario = parseInt(document.getElementById("txtPrecioUnitario").value);
    let url = "http://localhost:3001/api/orden";
    let OrdenCompraobj = {};
    try {

        const usuarioCompleto = arregloUsuarios.find(u => u.idusuario === usuarioSeleccionado);
        const productoCompleto = arregloProductos.find(p => p.idproducto === productoSeleccionado);

        OrdenCompraobj = {idorden: 0, usuario: usuarioCompleto, producto: productoCompleto, cantidad: cantidad, preciounitario: precioUnitario};
        let params = {Obj: JSON.stringify(OrdenCompraobj)};
        let resp = await fetch(url, {
            method: "POST",
            headers: {'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'},
            body: new URLSearchParams(params)
        });
        let datos = await resp.json();
        // console.log("datos : " + datos);

        if (datos.error || datos.exception) {
            console.error("Error del servidor:", datos.error || datos.exception);
            return;
        } else {
            consultarTablaOrdenDeCompra();
        }

    } catch (err) {
        console.error("Error en la petición:", err);
    }
}



function llenarTablaOrdenCompra() {
    let contenido = '';
    arregloOrdenCompra.forEach((ordenCom, i) => {


        contenido +=
                '<tr>' +
                '<td>' + ordenCom.idorden + '</td>' +
                '<td>' + ordenCom.usuario.nombre + '</td>' +
                '<td>' + ordenCom.producto.nombre + '</td>' +
                '<td>' + ordenCom.producto.categoria + '</td>' +
                '<td>' + ordenCom.cantidad + '</td>' +
                '<td>' + ordenCom.preciounitario + '</td>' +
                '<td>' + calcularImporteTotal(ordenCom.cantidad, ordenCom.preciounitario) + '</td>' +
                '<td>' + formatearFecha(ordenCom.fecha) + '</td>' +
                '<td>' +
                '<a href="#" class="me-3" onclick="consultarDetalleUsuario(' + i + ',' + "'editar'" + ');">' +
                '<i class="fas fa-pen text-info">  </i>' +
                '</a>' +
                '<a href="#" class="me-3" onclick="consultarDetalleUsuario(' + i + ',' + "'ver'" + ');">' +
                '<i class="fa-solid fa-eye">   </i>' +
                '</a>' +
                '<a href="#" class="me-3" onclick="consultarDetalleUsuario(' + i + ',' + "'eliminar'" + ');">' +
                '<i class="fa-solid fa-trash">   </i>' +
                '</a>' +
                '</td>' +
                '</tr>';
    });
    document.getElementById("t_formulario_compra").innerHTML = contenido;
}

function calcularImporteTotal(cantidad, precioUnitario) {
    return cantidad * precioUnitario;
}

function calcularGranTotal() {
    let granTotal = 0;
    let granTotalSmartphones = 0;


        granTotal = arregloOrdenCompra.reduce((total, obj) => {
            const importeTotal = Number(obj.cantidad * obj.preciounitario) || 0;
            return total + importeTotal;
        }, 0);
        
       const objFiltro = arregloOrdenCompra.filter(obj => obj.producto.categoria === 'Smartphone');
       granTotalSmartphones = objFiltro.reduce((total, obj) => {
           const importeTotal = Number(obj.cantidad * obj.preciounitario) || 0;
           return total + importeTotal;
       },0 );

    document.getElementById("lblGranTotal").textContent = '$'+ granTotal;
    document.getElementById("lblTotalSmartPhones").textContent = '$' + granTotalSmartphones;
    
}
