let btnRegistrar = document.getElementById("btnRegistrar");

let txtNombre = document.getElementById("txtNombre");
let txtUsuario = document.getElementById("txtUsuario");
let txtPass = document.getElementById("txtPass");
let txtConfirmar = document.getElementById("txtConfirmar");

function validarCamposVacios() {
    let error = false; 

    if (txtNombre.value === "") {
        txtNombre.classList.add("input-error");
        error = true;
    } else {
        txtNombre.classList.remove("input-error");
    }

    if (txtUsuario.value === "") {
        txtUsuario.classList.add("input-error");
        error = true;
    } else {
        txtUsuario.classList.remove("input-error");
    }

    if (txtPass.value === "") {
        txtPass.classList.add("input-error");
        error = true;
    } else {
        txtPass.classList.remove("input-error");
    }

    if (txtConfirmar.value === "") {
        txtConfirmar.classList.add("input-error");
        error = true;
    } else {
        txtConfirmar.classList.remove("input-error");
    }

    return error;
}

function ejecutarRegistro() {
    if (validarCamposVacios() === true) {
        Swal.fire({
            title: "Campos vacíos",
            text: "Por favor revise los campos resaltados",
            icon: "warning",
            confirmButtonText: "Aceptar"
        });
    } 
    else if (txtPass.value !== txtConfirmar.value) {
        txtPass.classList.add("input-error");
        txtConfirmar.classList.add("input-error");

        Swal.fire({
            title: "Error",
            text: "Las contraseñas no coinciden",
            icon: "warning",
            confirmButtonText: "Aceptar"
        });
    } 
    else {
        Swal.fire({
            title: "Éxito",
            text: "Usuario registrado correctamente",
            icon: "success",
            confirmButtonText: "Aceptar"
        });
    }
}

btnRegistrar.addEventListener("click", ejecutarRegistro);