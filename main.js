const formulario_registro = document.getElementById("miFormulario");

const formulario_robo = document.getElementById("miFormulario_robo");


if(formulario_registro){
    formulario_registro.addEventListener("submit", function (event) {
        let valido = true;
        const nombre = formulario_registro.elements["nombre"];
        const apellidos = formulario_registro.elements["apellidos"];
        const edad = formulario_registro.elements["edad"];
        const hombre = formulario_registro.elements["hombre"];
        const mujer = formulario_registro.elements["mujer"];
        const parte_del_club = formulario_registro.elements["parte_del_club"];    
        const email = formulario_registro.elements["email"];
        const telefono = formulario_registro.elements["telefono"];


        if (nombre.value.length < 3) {
            alert("El nombre debe tener al menos 3 caracteres.");
            valido = false;
        }

        if (apellidos.value.trim().split(" ").length < 2) { //quitamos espacios al inicio y al final y convertimos en un array de palabras.
            alert("Debe haber minimo dos apellidos.");
            valido = false;
        }

        if (edad.value < 18 || edad.value > 100) {
            alert("La edad debe estar comprendida entre 18 y 100");
            valido = false;
        }

        if ((!hombre.checked && !mujer.checked) || (hombre.checked && mujer.checked)) { //Si ambos generos están sin seleccionar o ambos están seleccionados
            alert("Selecciona un género");
            valido = false;
        }

        if (!parte_del_club.checked) {
            alert("DEBES sentirte parte del club para continuar");
            valido = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            alert("Por favor, ingresa un email válido.");
            valido = false;
        }

        const telefonoRegex = /^[1-9]\d{8}$/;
        if (!telefonoRegex.test(telefono.value)) {
            alert("Por favor, ingresa un telefono válido.");
            valido = false;
        }

        if (!valido) {
            event.preventDefault();
        }
    });
}

if(formulario_robo){
    formulario_robo.addEventListener("submit", function (event) {
        let valido = true;
        const fecha = formulario_robo.elements["fecha"];
        const hora = formulario_robo.elements["hora"];
        const color = formulario_robo.elements["color"];
        const precio = formulario_robo.elements["precio"];
        const tipo_de_bicicleta = formulario_robo.elements["tipo_de_bicicleta"];
        const accesorios = formulario_robo.elements["accesorios"];    
        const marca = formulario_robo.elements["marca"];

        console.log(fecha.value); //devuelve un STRING con formato de fecha; NO una fecha.
        if (!fecha.value || new Date(fecha.value) > new Date()) { //debe haber fecha y no puede ser mas adelante de hoy
            alert("Debe haber fecha de robo y no puede ser futura");
            valido = false;
        }

        console.log(hora.value); //devuelve un STRING con formato de hora; NO una hora.
        if (!hora.value) { 
            alert("Indica la hora del robo, porfavor");
            valido = false;
        }

        console.log(color.value)
        if (!color.value) {
            alert("Elige un color por favor.");
            valido = false;
        }

        if (precio.value < 0 || precio.value > 1000){
            alert("El precio no es correcto.");
            valido = false;
        }

        console.log(tipo_de_bicicleta.value)
        if (!tipo_de_bicicleta.value){
            alert("Debes elegir un tipo de bicicleta.");
            valido = false;
        }

        console.log(accesorios.value)
        if (!accesorios.value){
            alert("Debes elegir al menos un accesorio.");
            valido = false;        
        }
    
        console.log(marca.value)
        if (!marca.value){
            alert("Debes elegir una marca de bicicleta.");
            valido = false;
        }

        if (!valido) {
            event.preventDefault();
        }
    });
}