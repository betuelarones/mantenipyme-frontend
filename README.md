# ManteniPyme Web

Aplicación web de gestión de mantenimiento construida con React, TypeScript, Vite y Tailwind CSS.

## Desarrollo local

1. Instala dependencias con `npm install`.
2. Copia `.env.example` a `.env.local`.
3. Inicia el servidor con `npm run dev`.

La aplicación se conecta a la API de NestJS mediante el proxy de desarrollo `/api`, que redirige a `http://localhost:3000`. Configura `VITE_API_URL` para apuntar a otra dirección.

## Comandos

- `npm run dev`: inicia el servidor local.
- `npm run build`: comprueba tipos y genera los archivos de producción.
- `npm run preview`: sirve la compilación localmente.
- `npm run lint`: analiza el código fuente.

La PWA utiliza una estrategia de actualización automática y mantiene en caché el shell de la aplicación para permitir su apertura sin conexión.
# mantenipyme-frontend
