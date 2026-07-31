# Tarea 3: Plataforma Cinematografica Asincrona Resiliente

Proyecto modular en ESM para demostrar:

- orquestacion concurrente con `Promise.allSettled`
- cache privado por clausura para el filtro de genero
- tolerancia a fallos en servicios secundarios
- evidencia para screencast en vivo

## Como ejecutar

1. Abre la carpeta `laboratorio-cine-dinamico 2`.
2. Para la entrega y el screencast, levanta la pagina con `Live Server` o un servidor local equivalente.
3. Tambien puedes abrir `index.html` directo en el navegador; en ese caso se activa un modo compatible para evitar que Chrome bloquee los modulos ESM desde `file://`.

## Que hace la app

- Carga un catalogo principal de peliculas.
- Simula en paralelo tres servicios:
  - catalogo principal
  - resenas de usuarios
  - anuncios promocionales
- Si falla una resena o un anuncio, el catalogo sigue visible.
- Permite filtrar por genero usando una funcion constructora con cache privado.
- Si eliges el mismo genero por segunda vez, el resultado sale desde la cache y no se repite la espera asincrona.

## Modo de demostracion para el screencast

1. Abre DevTools.
2. Haz una primera carga y muestra que el catalogo se pinta aun si un servicio secundario falla.
3. Pulsa **Fallar reseñas** o **Fallar anuncios**.
4. Recarga los servicios y muestra que la interfaz principal sigue operativa.
5. Filtra por un genero, por ejemplo **Accion**.
6. Pulsa **Reaplicar genero** para mostrar el retorno desde la cache privada.
7. En el codigo, muestra los modulos `js/app.js`, `js/main.js`, `js/services.js`, `js/cache.js` y `js/render.js`.

## Estructura

```text
laboratorio-cine-dinamico 2/
├── assets/
├── css/
├── js/
├── index.html
└── README.md
```
