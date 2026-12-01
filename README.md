# Capacitacion Backend — BookHub API

API backend de práctica desarrollada con **Node.js, TypeScript, Express y MongoDB**. Incluye autenticación de usuarios y gestión de una biblioteca personal de libros.

## Estado actual

Según el código del repositorio, la funcionalidad principal está implementada:

- [x] Registro, inicio de sesión y perfil de usuario.
- [x] Hash de contraseñas con bcrypt y autenticación con JWT.
- [x] CRUD de libros asociados al usuario autenticado.
- [x] Validación de creación y actualización de libros con Zod.
- [x] Importación de libros y recomendaciones mediante Google Books.
- [x] Registro de peticiones HTTP con Winston en consola y en `app.log` (incluye método, ruta, estado y duración).

**Pendiente para dar por cerrado el proyecto:** no hay pruebas automatizadas configuradas. El script `npm test` en `package.json` es todavía el marcador predeterminado de npm y termina con error; sí existe el chequeo de tipos `npm run typecheck`.

Los usuarios y libros se guardan en MongoDB. El token JWT expira después de una hora. Todas las rutas de libros y el perfil requieren autenticación.
 
---
 
## Lo que necesitas antes de empezar
 
- **Node.js** 20 o más reciente. Para comprobarlo, escribe `node -v` en la terminal.
- **Git**, para clonar el repositorio.
- **Postman**, si quieres probar los endpoints con las peticiones que ya preparé.
- Una instancia de **MongoDB** (por ejemplo, una cuenta gratuita en MongoDB Atlas). La aplicación necesita conectarse a la base de datos para iniciar.
---
 
## Cómo ponerlo en marcha
 
### 1. Clona el repositorio
 
```bash
git clone https://github.com/RODknight22/capacitacion.git
cd capacitacion
```
 
### 2. Instala las dependencias
 
```bash
npm install
```
 
npm lee el `package.json` y descarga todo lo que el proyecto necesita (Express, Mongoose, etc.) en la carpeta `node_modules`. Esa carpeta no se sube a Git porque cualquiera la puede regenerar con este mismo comando.
 
### 3. Crea tu archivo `.env`
 
En la raíz del proyecto, crea un archivo llamado `.env` con esta línea:
 
```env
MONGODB_URI=mongodb+srv://TU_USUARIO:TU_CONTRASEÑA@TU_CLUSTER.mongodb.net/capacitacion
JWT_SECRET=una_clave_secreta_larga_y_segura
```
 
Sustituye los valores de ejemplo por tu URI de MongoDB y una clave JWT larga y privada. En Atlas, la URI está en **Connect → Drivers**.
 
> Este archivo guarda tus credenciales, por eso está en el `.gitignore` y **nunca** se sube a GitHub. Cada quien crea el suyo.
 
### 4. Comprueba los tipos y arranca el servidor
 
```bash
npm run typecheck
npx tsx src/index.ts
```
 
El chequeo de tipos debe terminar sin errores. Si la conexión con MongoDB funciona, el servidor escucha en `http://localhost:3000`:
 
```
Servidor ejecutandose en http://localhost:3000
```
 
Para detenerlo, pulsa `Ctrl + C`.
 
### 5. (Opcional) Prueba MongoDB
 
```bash
npx tsx src/test-db.ts
```
 
Este script guarda un documento de prueba en la base de datos, lo consulta y cierra la conexión. Ten en cuenta que el documento creado no se elimina automáticamente.
 
---
 
## Endpoints disponibles
 
Todas las rutas empiezan por `http://localhost:3000`.
 
| Método | Ruta | Qué hace | Qué le mandas |
|---|---|---|---|
| `POST` | `/auth/signup` | Registra un usuario nuevo | Body JSON con `usuario`, `email` y `password` |
| `POST` | `/auth/login` | Comprueba email y contraseña | Body JSON con `email` y `password` |
| `GET` | `/auth/profile` | Devuelve los datos del usuario autenticado | Header `Authorization: Bearer TU_TOKEN` |
| `POST` | `/books` | Crea un libro para el usuario autenticado | Token y body JSON |
| `GET` | `/books` | Lista los libros del usuario autenticado | Token |
| `GET` | `/books/:id` | Consulta un libro del usuario autenticado | Token |
| `PUT` | `/books/:id` | Actualiza parcialmente un libro | Token y body JSON |
| `DELETE` | `/books/:id` | Elimina un libro | Token |
| `POST` | `/books/import` | Busca un título en Google Books y lo guarda | Token y body JSON con `title` |
| `GET` | `/books/recommendations` | Recomienda libros según el último libro completado | Token |
 
**Ejemplo de registro:**
 
```json
{
  "usuario": "Pepe",
  "email": "pepe@correo.com",
  "password": "123"
}
```
 
**Ejemplo de libro:**

```json
{
  "title": "Cien años de soledad",
  "author": "Gabriel García Márquez",
  "genero": "Realismo mágico",
  "status": "pending"
}
```

Los estados permitidos son `pending`, `reading` y `completed`; si no se indica estado, se usa `pending`. En la creación y actualización, Zod valida los datos antes de que lleguen al controlador. La actualización acepta los campos de libro de forma parcial.

**Importar un libro:**

```json
{
  "title": "Clean Code"
}
```

La recomendación se basa en el libro completado más recientemente. Si no hay ninguno, la API responde con una lista vacía. Si Google Books no devuelve resultados o no está disponible, se buscan libros del mismo género en MongoDB.

**Respuestas posibles:**
 
- `201`: usuario o libro creado.
- `200`: operación correcta.
- `400`: datos inválidos o solicitud incompleta.
- `401`: token ausente, inválido o credenciales incorrectas.
- `404`: usuario o libro no encontrado.

Las rutas `/books` y `/auth/profile` requieren el token generado al iniciar sesión. Envíalo en el encabezado `Authorization`:

```http
Authorization: Bearer TU_TOKEN
```
 
---
 
## Probarlo con Postman
 
En `postman/collections/BookHub/` están las peticiones para Auth y Books. Configura `baseUrl` como `http://localhost:3000` y la variable `token` después de iniciar sesión. Para el registro, el campo esperado por la API es `usuario`.
 
Con el servidor encendido, prueba primero el registro y el inicio de sesión; copia el token devuelto por `/auth/login` en la variable `token` para probar las rutas protegidas. El body de registro debe usar `usuario`, `email` y `password`.
---
 
## Cómo está organizado
 
```
capacitacion/
├── src/
│   ├── index.ts                  # Configura y arranca Express
│   ├── config/
│   │   ├── db.ts                 # Conexión a MongoDB
│   │   └── logger.ts             # Winston: consola y app.log
│   ├── controllers/              # Lógica de autenticación y libros
│   ├── middlewares/              # Autenticación, validación, errores y métricas
│   ├── models/                   # Modelos Mongoose de User y Book
│   ├── routes/                   # Rutas de Auth y Books
│   ├── schemas/bookShema.ts      # Validación de libros con Zod
│   ├── test-books.ts             # Prueba manual de consulta a Google Books
│   └── test-db.ts                # Prueba manual de conexión a MongoDB
├── postman/                      # Peticiones y entorno local de BookHub
├── app.log                       # Archivo de logs generado al ejecutar la API
├── package.json
└── tsconfig.json
```
 
La idea de separar en carpetas es que cada archivo haga una sola cosa:
 
- las **rutas** dicen *a dónde* llega una petición;
- los **controladores**, *qué se hace* con ella;
- los **modelos**, *cómo son* los datos que se guardan.
---
 
## Con qué está hecho
 
| Herramienta | Para qué la uso |
|---|---|
| TypeScript | JavaScript con tipos, para detectar errores antes de ejecutar |
| Express 5 | Crear el servidor y las rutas |
| Mongoose | Hablar con MongoDB usando modelos |
| dotenv | Leer las variables del archivo `.env` |
| tsx | Ejecutar archivos `.ts` directamente, sin compilar antes |
| bcrypt | Cifrar contraseñas |
| jsonwebtoken | Crear y verificar tokens JWT |
| Zod | Validar los datos de entrada |
| Winston | Registrar peticiones en consola y `app.log` |
| Google Books API | Importar y recomendar libros |
---
 
Hecho por **Rodrigo** ([@RODknight22](https://github.com/RODknight22)) mientras aprendo. Si ves algo que se pueda mejorar, me encantará que me lo digas.
 