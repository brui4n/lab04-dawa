# semana04-dawa-2 · Node.js + Express + EJS

Proyecto web dinámico con motor de plantillas EJS y Bootstrap 5.

## Requisitos

- Node.js v18+
- npm v9+

## Instalación y uso

```bash
# 1. Clonar / entrar al directorio
cd semana04-dawa-2

# 2. Instalar dependencias
npm install

# 3. Levantar servidor en modo desarrollo (con nodemon)
npm run dev

# 4. Levantar servidor en modo producción
npm start
```

El servidor quedará disponible en: **http://localhost:3000**

## Rutas disponibles

| Ruta          | Descripción         |
|---------------|---------------------|
| `/`           | Página de Inicio    |
| `/nosotros`   | Página Nosotros     |
| `/servicios`  | Página Servicios    |
| `/contactenos`| Página Contáctenos  |

## Estructura del proyecto

```
semana04-dawa-2/
├── main.js                  ← Servidor principal
├── routes/
│   └── rutas.js             ← Definición de rutas
├── views/
│   ├── partials/
│   │   ├── header.ejs       ← Navbar reutilizable
│   │   └── footer.ejs       ← Footer reutilizable
│   └── pages/
│       ├── index.ejs
│       ├── nosotros.ejs
│       ├── servicios.ejs
│       ├── contactenos.ejs
│       └── 404.ejs
└── public/
    ├── css/style.css        ← Estilos personalizados
    └── js/main.js           ← Scripts del cliente
```

## Dependencias

| Paquete    | Versión  | Uso                        |
|------------|----------|----------------------------|
| express    | ^5.2.1   | Framework del servidor     |
| ejs        | ^3.1.10  | Motor de plantillas        |
| nodemon    | ^3.1.14  | Recarga automática (dev)   |
