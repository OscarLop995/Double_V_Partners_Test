## 3️⃣ README para **tests de UI**

```markdown
# Pruebas de UI - Double V Partners

Este repositorio contiene los **tests automatizados de interfaz** para la tienda de prueba.  
Las pruebas están escritas en **TypeScript**, utilizando **Playwright** con **Page Object Model (POM)**.

URL de la tienda: `https://opencart.abstracta.us`

## 📌 Configuración de la Aplicación

### Prerrequisitos
- [Node.js (>=18)](https://nodejs.org/) y npm
- Playwright: `npm install -D @playwright/test`
- TypeScript: `npm install -D typescript`
- Ejecutar `npx playwright install` para instalar navegadores y dependencias

### Ejecutar las pruebas
# 🧪 Posibles Casos de Prueba de UI
Registro de usuario con datos aleatorios

Inicio de sesión con usuario registrado

Restablecimiento de contraseña

Navegación a "Laptops & Notebooks" → "Show all"

Agregar MacBook Pro al carrito

Buscar tablet Samsung Galaxy y agregar al carrito

Eliminar MacBook Pro del carrito

Aumentar cantidad de tablet Samsung Galaxy

Checkout completo hasta la confirmación de la orden

Validación de mensajes de éxito y visibilidad de elementos clave

```bash
npx playwright test


