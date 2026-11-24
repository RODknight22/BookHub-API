# capacitacion
 
Este repositorio es mi camino para aprender backend con **Node.js, TypeScript, Express y MongoDB**.
 
Estoy construyendo dos proyectos, uno encima del otro:
 
1. **Auth API**: registro, inicio de sesión y perfil de usuario, con contraseñas protegidas y tokens JWT.
2. **BookHub**: una API para llevar tu propia colección de libros, que importa títulos desde Google Books y recomienda lecturas.
Todavía estoy aprendiendo, así que el proyecto está a medias. Más abajo cuento qué funciona ya y qué falta.
 
---
 
## ¿En qué punto está?
 
Avanzo por módulos. Así voy:
 
- [x] **Módulo 1:** fundamentos de HTTP y configuración de TypeScript
- [x] **Módulo 2:** servidor Express con rutas, controladores y modelos separados
- [x] **Módulo 3:** MongoDB con Mongoose
- [x] **Módulo 4:** contraseñas con bcrypt, login con JWT y middleware que protege rutas
- [x] **Módulo 5:** validación con Zod y CRUD de libros
- [ ] **Módulo 6:** importar desde Google Books, recomendaciones, logs con Winston y métricas
> Los usuarios y los libros se guardan en MongoDB. Las contraseñas se cifran con bcrypt y las rutas protegidas requieren un token JWT.
 
---
 
## Lo que necesitas antes de empezar
 
- **Node.js** 20 o más reciente. Para comprobarlo, escribe `node -v` en la terminal.
- **Git**, para clonar el repositorio.
- **Postman**, si quieres probar los endpoints con las peticiones que ya preparé.
- Una cuenta gratuita en **MongoDB Atlas**, solo si vas a probar la conexión a la base de datos.
---
 
## Cómo ponerlo en marcha
 
### 1. Clona el repositorio
 
```bash
git clone https://github.com/RODknight22/capacitacion.git
cd capacitacion
```
 
El trabajo más reciente está en la rama `rodrigo`, así que cámbiate a ella:
 
```bash
git checkout rodrigo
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
 
Sustituye los valores en mayúsculas por los de tu cluster de MongoDB Atlas. El texto exacto lo encuentras en Atlas, en el botón **Connect → Drivers**.
 
> Este archivo guarda tus credenciales, por eso está en el `.gitignore` y **nunca** se sube a GitHub. Cada quien crea el suyo.
 
### 4. Arranca el servidor
 
```bash
npx tsx src/index.ts
```
 
Si todo va bien, verás esto:
 
```
Servidor ejecutandose en http://localhost:3000
```
 
Para detenerlo, pulsa `Ctrl + C`.
 
### 5. (Opcional) Prueba la conexión a MongoDB
 
```bash
npx tsx src/test-db.ts
```
 
Este script se conecta a tu base de datos, guarda un documento de prueba, lo vuelve a leer y cierra la conexión. Sirve para comprobar que tu `MONGODB_URI` está bien escrita.
 
---
 
## Endpoints disponibles
 
Todas las rutas empiezan por `http://localhost:3000`.
 
| Método | Ruta | Qué hace | Qué le mandas |
|---|---|---|---|
| `POST` | `/auth/signup` | Registra un usuario nuevo | Body JSON con `usuario`, `email` y `password` |
| `POST` | `/auth/login` | Comprueba email y contraseña | Body JSON con `email` y `password` |
| `GET` | `/auth/profile` | Devuelve los datos del usuario autenticado | Header `Authorization: Bearer TU_TOKEN` |
| `POST` | `/books` | Crea un libro para el usuario autenticado | Header con el token y body JSON |
| `GET` | `/books` | Lista los libros del usuario autenticado | Header con el token |
| `GET` | `/books/:id` | Consulta uno de los libros del usuario | Header con el token |
| `PUT` | `/books/:id` | Actualiza uno de los libros del usuario | Header con el token y body JSON |
| `DELETE` | `/books/:id` | Elimina uno de los libros del usuario | Header con el token |
 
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

Los estados permitidos son `pending`, `reading` y `completed`. En la creación y la actualización, Zod valida los datos antes de que lleguen al controlador.

**Respuestas posibles:**
 
- `201`: usuario creado.
- `200`: login o perfil correctos.
- `400`: falta algún campo.
- `401`: email o contraseña incorrectos.
- `404`: no existe un usuario con ese id.
Las rutas `/books` y `/auth/profile` requieren el token generado al iniciar sesión. El token debe enviarse en el encabezado `Authorization`:

```http
Authorization: Bearer TU_TOKEN
```
 
---
 
## Probarlo con Postman
 
En la carpeta `postman/` están las peticiones que usé, con un caso de éxito y otro de error para cada endpoint.
 
1. Abre Postman.
2. Abre la carpeta del proyecto como workspace local; Postman detecta solo la colección **Auth**.
3. Con el servidor encendido, lanza primero **signup**, luego **login** y al final **profile**.
---
 
## Cómo está organizado
 
```
capacitacion/
├── src/
│   ├── index.ts              # Arranca el servidor y conecta las rutas
│   ├── config/
│   │   └── db.ts             # Conexión a MongoDB
│   ├── routes/
│   │   ├── authRoutes.ts     # Rutas de autenticación
│   │   └── bookRoutes.ts     # Rutas CRUD de libros
│   ├── controllers/
│   │   ├── authController.ts # Lógica de autenticación
│   │   └── bookController.ts # Lógica de libros
│   ├── middlewares/
│   │   ├── authMiddleware.ts # Verifica el token JWT
│   │   ├── validateSchema.ts # Valida datos con Zod
│   │   └── errorHandler.ts   # Gestiona errores globales
│   ├── schemas/
│   │   └── bookShema.ts      # Esquemas de creación y actualización
│   ├── models/
│   │   ├── User.ts           # Forma de un usuario en la base de datos
│   │   └── Book.ts           # Forma de un libro en la base de datos
│   └── test-db.ts            # Script de práctica para probar MongoDB
├── postman/                  # Peticiones de prueba
├── .gitignore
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
 
Más adelante sumaré la integración con Google Books, recomendaciones, logs con Winston y métricas.
 
---
 
## Sobre las ramas
 
- `rodrigo` es mi rama de trabajo y de entrega, y la que tiene lo más nuevo.
- Las ramas `feature/...` son las que usé para cada tarea antes de fusionarlas en `rodrigo`.
- `master` tiene una versión anterior del proyecto.
---
 
Hecho por **Rodrigo** ([@RODknight22](https://github.com/RODknight22)) mientras aprendo. Si ves algo que se pueda mejorar, me encantará que me lo digas.
 