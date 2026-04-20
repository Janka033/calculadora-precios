# Calculadora de Precios — Dropshipping Colombia

Calculadora de precios para dropshipping basada en la metodología de Iván Caicedo.

## Requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado y corriendo
- [VS Code](https://code.visualstudio.com/) (opcional pero recomendado)

## Correr con Docker (recomendado)

```bash
# 1. Construir y levantar
docker-compose up --build

# 2. Abrir en el navegador
http://localhost:3000

# 3. Detener
docker-compose down
```

## Correr en modo desarrollo (sin Docker)

Requiere Node.js 18+:

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Fórmulas usadas

| Campo | Fórmula |
|---|---|
| CPA costeado | CPA Ads ÷ (% ajuste / 100) |
| Costos totales | Proveedor + Flete dev. + Admin + Fulfillment + CPA costeado |
| Precio de venta | Costos totales ÷ (1 - % utilidad) |
| Utilidad ($) | Precio de venta − Costos totales |
| Precio de comparación | Precio de venta ÷ % comparación |
