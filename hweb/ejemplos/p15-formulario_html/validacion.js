const form = document.getElementById("formularioTenis");
const divErrores = document.getElementById("errores");

const inputNombre = document.getElementById("form-name");
const inputEmail = document.getElementById("form-email");
const inputTel = document.getElementById("form-tel");
const inputStory = document.getElementById("form-story");
const selectSize = document.getElementById("form-size");

// Eventos focus y blur como apoyo en campos clave
inputNombre.addEventListener("focus", function () {
    this.style.backgroundColor = "#fffdf5";
});

inputNombre.addEventListener("blur", function () {
    this.style.backgroundColor = "";
    if (this.value.trim() === "") {
        this.style.borderColor = "red";
    } else {
        this.style.borderColor = "";
    }
});

inputTel.addEventListener("blur", function () {
    const limpio = this.value.trim();
    if (!/^\d{10}$/.test(limpio)) {
        this.style.borderColor = "red";
    } else {
        this.style.borderColor = "";
    }
});

function validarFormulario() {
    let errores = [];

    // a. Nombre: obligatorio, máximo 100 caracteres
    const nombre = inputNombre.value.trim();
    if (nombre === "") {
        errores.push("El campo <strong>Nombre</strong> es obligatorio.");
    } else if (nombre.length > 100) {
        errores.push("El campo <strong>Nombre</strong> no puede exceder los 100 caracteres.");
    }

    // b. E-mail: obligatorio, máximo 50 caracteres y formato válido
    const email = inputEmail.value.trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        errores.push("El campo <strong>Dirección de E-mail</strong> es obligatorio.");
    } else if (email.length > 50) {
        errores.push("El campo <strong>Dirección de E-mail</strong> no puede exceder los 50 caracteres.");
    } else if (!regexEmail.test(email)) {
        errores.push("Ingresa una <strong>Dirección de E-mail</strong> válida.");
    }

    // c. Número Telefónico: obligatorio y solo 10 dígitos
    const tel = inputTel.value.trim();
    if (tel === "") {
        errores.push("El campo <strong>Número Telefónico</strong> es obligatorio.");
    } else if (!/^\d{10}$/.test(tel)) {
        errores.push("El <strong>Número Telefónico</strong> debe contener exactamente 10 dígitos numéricos.");
    }

    // d. Historia: opcional, máximo 250 caracteres
    const story = inputStory.value;
    if (story.length > 250) {
        errores.push("El campo <strong>Mis tenis son tan feos porque...</strong> admite máximo 250 caracteres.");
    }

    // e. Color: debe estar seleccionado uno por defecto
    const colorSeleccionado = document.querySelector('input[name="color"]:checked');
    if (!colorSeleccionado) {
        errores.push("Debes seleccionar un <strong>Color</strong> para el tenis.");
    }

    // f. Características: al menos una opción seleccionada
    const caracteristicasMarcadas = document.querySelectorAll('input[name="features[]"]:checked');
    if (caracteristicasMarcadas.length === 0) {
        errores.push("Debes seleccionar al menos una <strong>Característica</strong>.");
    }

    // g. Talla: no puede quedar en "seleccionar" (vacío)
    const talla = selectSize.value;
    if (talla === "" || talla === "seleccionar") {
        errores.push("Debes seleccionar una <strong>Talla</strong> numérica válida.");
    }

    return errores;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const errores = validarFormulario();

    if (errores.length > 0) {
        divErrores.innerHTML =
            "<p><strong>Corrige lo siguiente antes de enviar:</strong></p><ul>" +
            errores.map(err => "<li>" + err + "</li>").join("") +
            "</ul>";
        divErrores.style.color = "#8b0000";
        divErrores.style.border = "1px solid #8b0000";
        divErrores.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
        divErrores.innerHTML = "";
        divErrores.style.border = "none";
        form.submit();
    }
});

// Limpiar mensajes de error al restablecer el formulario
form.addEventListener("reset", function () {
    divErrores.innerHTML = "";
    divErrores.style.border = "none";
    inputNombre.style.borderColor = "";
    inputTel.style.borderColor = "";
});