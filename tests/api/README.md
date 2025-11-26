# Pruebas de Automatización de API

Este repositorio contiene pruebas automatizadas para la **API de FakeStore**.  
Las pruebas están escritas en **TypeScript** utilizando **Playwright** para requests HTTP y **Playwright Test Runner** para aserciones.

## 📌 Configuración de la API a Probar

Estas pruebas están diseñadas para ejecutarse contra la API pública **[FakeStoreAPI](https://fakestoreapi.com/)**.  
No requiere instalación adicional, pero sí conexión a internet.

### Prerrequisitos

- [Node.js (>=18)](https://nodejs.org/) y npm
- Playwright instalado en el proyecto:  
```bash
npm install @playwright/test
Instalación de dependencias
Copy code
npm install
Ejecutar los tests
Copy code
npx playwright test tests/api
# 🧪 Casos de prueba sugeridos
Obtener todos los productos (GET /products) y validar código 200 y estructura de datos.

Obtener un producto específico (GET /products/:id) y validar que el ID coincida.

Obtener productos por categoría (GET /products/category/:category) y validar que todos pertenezcan a la categoría.

Crear un nuevo producto (POST /products) y validar que se genere un ID.

Actualizar un producto existente (PUT /products/:id) y validar los cambios.

Eliminar un producto (DELETE /products/:id) y validar que se devuelva código 200 o 204.
