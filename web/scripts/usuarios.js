/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Other/javascript.js to edit this template
 */
export let arregloUsuarios = [];
let detUsuario = [];

document.addEventListener("DOMContentLoaded", () => {
    const rutaActual = window.location.pathname;
    if (rutaActual.includes("usuarios.html")) {
        cargarParaUsuarios();
        // consultarUsuarios();
    } else {
        cargarUsuarioParaOrdenCompra();
    }
});

async function cargarParaUsuarios() {
    consultarUsuarios();
}
async function cargarUsuarioParaOrdenCompra() {
    await consultarUsuarios();
    llenarListaUsuarios();
}

async function consultarUsuarios() {
    let url = "http://localhost:3001/api/usuario";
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

        arregloUsuarios = datos;

        const rutaActual = window.location.pathname;
        if (rutaActual.includes("usuarios.html")) {
            llenarTablaUsuarios();
        }
    } catch (err) {
        console.error("Error en la petición:", err);
        // Datos de prueba para que no se vea vacío si no hay API
        Becarios = [{id: 1, nombre: "Error", apellido: "Al cargar"}];
        fillTableBecarios();
    }
}
window.consultarDetalleUsuario = consultarDetalleUsuario;
async function consultarDetalleUsuario(idUsuario, accion) {
    let url = "http://localhost:3001/api/usuario/" + idUsuario;

    if (isNaN(idUsuario) == false)
    {
        if (idUsuario > 0)
        {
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
                //implementar validacion de controles
                detUsuario = datos;
                if (accion == "agregar" || accion == "editar" || accion == "ver")
                {
                    await llenarTablaDetalleUsuarios();
                    if (accion == "ver") {
                        // validarBloquearControlesDetUsuario(true);
                    } else {
                        //   validarBloquearControlesDetUsuario(false);
                    }

                }
            } catch (err) {
                console.error("Error en la petición:", err);
            }
        } else {
            //validarBloquearControlesDetUsuario(false);       
        }
    }
}

function llenarListaUsuarios() {
    const SeleccionUsuario = document.getElementById("lstUsuarios");
    if (SeleccionUsuario) {
        let contenido = '';
        arregloUsuarios.forEach(datoUsuario => {
            contenido += `<option value="${datoUsuario.idusuario}">${datoUsuario.nombre + " " + datoUsuario.paterno + " " + datoUsuario.materno}</option>`;
        });
        SeleccionUsuario.innerHTML = contenido;
    }
}



async function llenarTablaDetalleUsuarios() {
    document.getElementById("txtIdUsuario").value = detUsuario.idusuario;
    document.getElementById("txtNombre").value = detUsuario.nombre;
    document.getElementById("txtApellidoPaterno").value = detUsuario.paterno;
    document.getElementById("txtApellidoMaterno").value = detUsuario.materno;
    document.getElementById("txtCorreoElectronico").value = detUsuario.correo;
    document.getElementById("txtFechaRegistro").value = detUsuario.fecharegistro;
    document.getElementById("txtEstatus").value = detUsuario.estatus;
}

// formato entrada: YYYY-mm-dd 
window.formatearFecha = formatearFecha;
function formatearFecha(fecha) {
    const d = new Date(fecha);
    const dia = String(d.getUTCDate()).padStart(2, '0');
    const mes = String(d.getUTCMonth() + 1).padStart(2, '0');
    const anio = d.getFullYear();
    return `${dia}/${mes}/${anio}`;
}

function llenarTablaUsuarios() {
    let contenido = '';
    arregloUsuarios.forEach((usr, i) => {


        contenido +=
                '<tr>' +
                '<td>' + usr.nombre + '</td>' +
                '<td>' + usr.paterno + '</td>' +
                '<td>' + usr.materno + '</td>' +
                '<td>' + usr.correo + '</td>' +
                '<td>' + formatearFecha(usr.fecharegistro) + '</td>' +
                '<td>' + usr.estatus + '</td>' +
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
    document.getElementById("t_body_usuarios").innerHTML = contenido;
}

window.guardarUsuario = guardarUsuario;
function guardarUsuario() {
    const rutaActual = window.location.pathname;
    if (rutaActual.includes("usuarios.html")) {
        const idUsr = parseInt(document.getElementById("txtIdUsuario").value || 0);
        if (idUsr > 0) {
            if (validarControlesUsuario()) {
                alert("validación correcta");
                subirDatosControles();
            }
        }
    }
}


function validarControlesUsuario() {
    if (document.getElementById("txtNombre").value == "") {
        let input = document.getElementById("txtNombre");
        input.focus();
        input.selected;
        Swal.fire({title: "", text: "Ingrese un nombre.", icon: "warning", timer: 2500});
        return false;
    }
    if (document.getElementById("txtApellidoPaterno").value == "") {
        let input = document.getElementById("txtApellidoPaterno");
        input.focus();
        input.selected;
        Swal.fire({title: "", text: "Ingrese un apellido.", icon: "warning", timer: 2500});
        return false;
    }
    if (document.getElementById("txtApellidoMaterno").value == "") {
        let input = document.getElementById("txtApellidoMaterno");
        input.focus();
        input.selected;
        Swal.fire({title: "", text: "Ingrese un apellido.", icon: "warning", timer: 2500});
        return false;
    }
    if (document.getElementById("txtCorreoElectronico").value == "") {
        let input = document.getElementById("txtCorreoElectronico");
        input.focus();
        input.selected;
        Swal.fire({title: "", text: "Ingrese un correo.", icon: "warning", timer: 2500});
        return false;
    } else if (!document.getElementById("txtCorreoElectronico").value.includes("@")) {
        let input = document.getElementById("txtCorreoElectronico");
        input.focus();
        input.selected;
        Swal.fire({title: "", text: "Ingrese un correo valido.", icon: "warning", timer: 2500});
        return false;
    }
    return true;
}

async function subirDatosControles() {
    let idUsr = parseInt(document.getElementById("txtIdUsuario").value);
    let parametros = arregloUsuarios.find(u => u.idusuario === idUsr);
    parametros.idusuario = parseInt(document.getElementById("txtIdUsuario").value || 0);
    parametros.nombre = document.getElementById("txtNombre").value;
    parametros.paterno = document.getElementById("txtApellidoPaterno").value;
    parametros.materno = document.getElementById("txtApellidoMaterno").value;
    parametros.correo = document.getElementById("txtCorreoElectronico").value;
    parametros.estatus = document.getElementById("txtEstatus").value;
    parametros.fecharegistro = document.getElementById("txtFechaRegistro").value;


    let url = "http://localhost:3001/api/usuario";
    try {
        let params = {Obj: JSON.stringify(parametros)};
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
            Swal.fire({title: "", text: "Usuario guardado correctamente", icon: "success", timer: 2500});
        }

    } catch (err) {
        console.error("Error en la petición:", err);
    }

}