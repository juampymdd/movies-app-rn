# 🎬 Movies App

Una aplicación móvil hecha con Expo, React Native, TypeScript y NativeWind para explorar películas populares, mejor valoradas y próximas a estrenarse. Utiliza la API de TMDB y está optimizada para un look moderno y responsivo.

## 🚀 Características

- **Listado de películas**: Explora películas en cartelera, populares, mejor valoradas y próximas a estrenarse.
- **Carrusel de imágenes**: Visualiza los pósters destacados en un slideshow interactivo.
- **Búsqueda rápida**: Encuentra películas fácilmente (puedes agregar esta feature si aún no está).
- **UI moderna**: Estilos con Tailwind (NativeWind) y soporte para modo oscuro.
- **Tipado estricto**: Proyecto en TypeScript para mayor robustez.
- **Consumo eficiente de API**: Manejo de datos y caché con React Query.
- **Soporte multiplataforma**: Funciona en Android, iOS y web (Expo Go).

## 🛠️ Tecnologías principales

- [Expo](https://expo.dev/)
- [React Native](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [NativeWind (Tailwind CSS para RN)](https://www.nativewind.dev/)
- [React Query](https://tanstack.com/query/latest)
- [TMDB API](https://www.themoviedb.org/documentation/api)

## 📦 Instalación

1. **Clona el repositorio:**
   ```sh
   git clone <url-del-repo>
   cd 06-movies-app
   ```
2. **Instala dependencias:**
   ```sh
   bun install
   # o
   npm install
   # o
   yarn install
   ```
3. **Configura la API Key de TMDB:**
   - Crea un archivo `.env` en la raíz:
     ```env
     TMDB_API_KEY=tu_api_key_aqui
     ```
   - Puedes obtener una API key gratis en [TMDB](https://www.themoviedb.org/settings/api).

4. **Ejecuta la app:**
   ```sh
   bun run dev
   # o
   npx expo start
   ```

## 📁 Estructura del proyecto

```
├── app/
│   ├── _layout.tsx         # Layout principal y providers
│   └── home/index.tsx      # Pantalla principal (Home)
├── assets/                 # Imágenes y fuentes
├── presentation/
│   ├── components/         # Componentes reutilizables
│   └── hooks/              # Custom hooks (ej: useMovies)
├── global.css              # Estilos globales
├── tailwind.config.js      # Configuración de NativeWind
├── tsconfig.json           # Configuración TypeScript
└── ...
```


## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Abre un issue o un pull request para sugerir mejoras o reportar bugs.

## 📄 Licencia

MIT

---

Hecho con ❤️ por Juan Pablo Maddoni y la comunidad.
