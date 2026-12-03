# Retro Magic

Tienda de cartas coleccionables de *Arcane Duel Masters*, hecha con React + Vite y Firebase.

## Cómo correr el proyecto en local

### Requisitos

- Node.js 18 o superior
- npm
- Proyecto de Firebase con Firestore y Authentication habilitados
- API key de Imgbb (para subir imágenes de productos)

### Pasos

1. Clonar el repositorio:

```bash
git clone <url-del-repositorio>
cd <nombre-del-repositorio>
```

2. Instalar dependencias:

```bash
npm install
```

3. Configurar Firebase en `src/firestore/config.js` con los datos de tu proyecto.

4. Crear un archivo `.env` en la raíz con:

```
VITE_API_KEY=<tu-api-key-de-imgbb>
VITE_FIRESTORE_KEY=<tu-api-key-de-firestore>
```

5. Levantar el servidor de desarrollo:

```bash
npm run dev
```

La app queda disponible en la URL que indique Vite en la consola.

6. Para build de producción:

```bash
npm run build
```

## Cómo funciona la página

### Para cualquier visitante

- **Home** (`/`): presentación de la tienda, beneficios, pasos de compra, testimonios, un carrusel con los productos marcados en oferta, y un acceso al catálogo.
- **Productos** (`/products`): listado de cartas disponibles. Al hacer click en una carta se abre su detalle.
- **Detalle** (`/details/:id`): información completa del producto.
- **Carrito** (`/cart`): cartas agregadas, con opción de modificarlas o vaciarlo.
- **Checkout** (`/checkout`): resumen de la compra, aplicación de cupones de descuento y confirmación del pedido.

### Usuarios registrados

- **Registro** (`/register`) y **Login** (`/login`) con email y contraseña.
- Al iniciar sesión, el nav muestra el estado de la cuenta y permite cerrar sesión.

### Administradores

Los usuarios con rol `admin` ven un acceso extra al **Panel** (`/management`), desde donde pueden:

- **Gestión de productos**: crear, editar, eliminar y marcar productos en oferta. Los productos en oferta aparecen en el carrusel del Home.
- **Gestión de cupones**: crear y eliminar cupones de descuento, que luego se aplican en el checkout.

### Datos

- Los productos se guardan en Firestore y las imágenes se suben a Imgbb.
- Los cupones se guardan en Firestore y se buscan por código al momento del checkout.
- Los empleados del equipo se leen desde Firestore mediante `teamService`.
- El rol de cada usuario se determina leyendo su documento en Firestore. Si no es `admin`, se trata como usuario común.
