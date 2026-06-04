const funciones = require("./funciones.js");

test("calcula descuento normal 20%", () => {
  expect(funciones.calcularDescuento(1000, 20)).toBe(800);
});

test("descuento 0% devuelve mismo precio", () => {
  expect(funciones.calcularDescuento(500, 0)).toBe(500);
});

test("descuento 100% deja precio en 0", () => {
  expect(funciones.calcularDescuento(300, 100)).toBe(0);
});

test("porcentaje inválido mayor a 100", () => {
  expect(funciones.calcularDescuento(300, 120)).toBe("Porcentaje inválido");
});

test("porcentaje inválido negativo", () => {
  expect(funciones.calcularDescuento(300, -10)).toBe("Porcentaje inválido");
});



test("válida: letras y números", () => {
  expect(funciones.validarPassword("abc12345")).toBe(true);
});

test("inválida: solo letras", () => {
  expect(funciones.validarPassword("abcdef")).toBe(false);
});

test("válida: solo números (cumple reglas actuales)", () => {
  expect(funciones.validarPassword("12345678")).toBe(true);
});


test("convierte 0°C a 32°F", () => {
  expect(funciones.celsiusAFahrenheit(0)).toBe(32);
});

test("convierte 100°C a 212°F", () => {
  expect(funciones.celsiusAFahrenheit(100)).toBe(212);
});

test("convierte negativo correctamente", () => {
  expect(funciones.celsiusAFahrenheit(-40)).toBe(-40);
});

test("Primer nombre", () => {
  expect(funciones.generarNombreCompleto("Ana", "Martínez")).toBe("Ana Martínez");
});

test("Segundo nombre", () => {
  expect(funciones.generarNombreCompleto("Luis", "Ramírez")).toBe("Luis Ramírez");
});
