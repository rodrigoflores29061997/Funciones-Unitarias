# Ejercicios Básicos de Pruebas Unitarias con Jest

## 📌 Descripción del proyecto

Este proyecto tiene como objetivo practicar pruebas unitarias utilizando Jest en JavaScript.  
Se implementan funciones básicas y se validan mediante tests para verificar su comportamiento correcto.

---

# 🧠 Funciones implementadas

## 1. calcularDescuento(precio, porcentaje)

### 📌 Descripción
Calcula el precio final aplicando un descuento porcentual.

### 📏 Reglas
- Devuelve el precio con el descuento aplicado.
- Si el porcentaje es menor a 0 o mayor a 100, devuelve:
  - `"Porcentaje inválido"`

### 📊 Casos de prueba

| Entrada | Resultado esperado |
|--------|-------------------|
| (1000, 20) | 800 |
| (500, 0) | 500 |
| (300, 100) | 0 |
| (300, 120) | "Porcentaje inválido" |
| (300, -10) | "Porcentaje inválido" |

---

## 2. validarPassword(password)

### 📌 Descripción
Valida si una contraseña es segura según reglas básicas.

### 📏 Reglas
- Mínimo 8 caracteres
- Debe contener al menos un número
- Devuelve `true` si es válida
- Devuelve `false` si no cumple

### 📊 Casos de prueba

| Entrada | Resultado esperado |
|--------|-------------------|
| "abc12345" | true |
| "abcdef" | false |
| "12345678" | true |

---

## 3. celsiusAFahrenheit(celsius)

### 📌 Descripción
Convierte grados Celsius a Fahrenheit.

### 📏 Fórmula
°F = (°C × 9/5) + 32

### 📊 Casos de prueba

| Entrada | Resultado esperado |
|--------|-------------------|
| 0 | 32 |
| 100 | 212 |
| -40 | -40 |

---

## 4. esMayorDeEdad(edad)

### 📌 Descripción
Verifica si una persona es mayor de edad.

### 📏 Reglas
- Mayor o igual a 18 → `true`
- Menor de 18 → `false`

### 📊 Casos de prueba

| Entrada | Resultado esperado |
|--------|-------------------|
| 18 | true |
| 25 | true |
| 16 | false |

---

## 5. generarNombreCompleto(nombre, apellido)

### 📌 Descripción
Une nombre y apellido en un solo string.

### 📏 Reglas
- Debe incluir un espacio entre nombre y apellido

### 📊 Casos de prueba

| Entrada | Resultado esperado |
|--------|-------------------|
| ("Ana", "Martínez") | "Ana Martínez" |
| ("Luis", "Ramírez") | "Luis Ramírez" |
