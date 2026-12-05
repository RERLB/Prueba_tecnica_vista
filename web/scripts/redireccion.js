/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Other/javascript.js to edit this template
 */


window.cargarOrdenesCompra = async function() {
    const direccion = window.location.pathname.substring(0, window.location.pathname.indexOf('/', 1));
window.location.href = direccion + "/modulos/ordendecompra.html";
};

window.cargarUsuarios = async function() {
    const direccion = window.location.pathname.substring(0, window.location.pathname.indexOf('/', 1));
window.location.href = direccion + "/modulos/usuarios.html";
};

window.cargarProductos = async function() {
    const direccion = window.location.pathname.substring(0, window.location.pathname.indexOf('/', 1));
window.location.href = direccion + "/modulos/productos.html";
};


