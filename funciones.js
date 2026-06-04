function calcularDescuento(precio, porcentaje) {
    if (porcentaje < 0 || porcentaje > 100) {
        return "Porcentaje inválido";
    }

    const descuento = precio * (porcentaje / 100);
    const precioFinal = precio - descuento;

    return precioFinal;
}

function validarPassword(password) {
    if (password.length < 8) {
        return false;
    }
    for (let i = 0; i < password.length; i++) {
        if (password[i] >= "0" && password[i] <= "9") {
            return true;
        }
    }
    return false;
}


function celsiusAFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}



function esMayorDeEdad(edad) {
    if (edad >= 18) {
        return true;
    } else {
        return false;
    }
}

function generarNombreCompleto(nombre, apellido) {
    return nombre + " " + apellido;
}



module.exports.calcularDescuento = calcularDescuento;
module.exports.validarPassword = validarPassword;
module.exports.celsiusAFahrenheit = celsiusAFahrenheit;
module.exports.esMayorDeEdad = esMayorDeEdad;
module.exports.generarNombreCompleto = generarNombreCompleto;