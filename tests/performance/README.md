
---

## 2️⃣ README para **pruebas de Performance**

```markdown
# Pruebas de Performance - Double V Partners

Este repositorio contiene los **tests de performance y carga** para la API de la tienda de prueba.  
Las pruebas están escritas en **JavaScript**, utilizando **k6** como herramienta de testing de carga.

## 📌 Configuración de la Aplicación

URL de la API para pruebas:  
`https://fakestoreapi.com`

### Prerrequisitos
- [Node.js (>=18)](https://nodejs.org/) y npm
- k6 instalado: [https://k6.io/docs/getting-started/installation/](https://k6.io/docs/getting-started/installation/)
- Opcional: herramienta para convertir resultados a HTML (como `k6-summary-html`)

### Ejecutar las pruebas
```bash
k6 run tests/performance/load-test.js
