# Peluquería Isa — Tu web

Hola Isa. Este archivo explica todo lo que necesitas saber para usar y actualizar tu web.
**No hace falta saber de informática.** Sigue los pasos y no puede salir mal.

---

## Ver la web en tu ordenador

1. Abre la carpeta de la web (la que te dieron).
2. Haz **doble clic** en el archivo `index.html`.
3. Se abrirá en tu navegador (Chrome, Firefox, etc.) y verás la web tal cual.

> Si ves que las animaciones no aparecen la primera vez, salta al apartado
> **"Descargar las animaciones"** más abajo.

---

## Subir la web a Hostinger (primera vez)

1. Entra en tu panel de Hostinger: **hpanel.hostinger.com**
2. Ve a **Hosting → Administrador de archivos** (o "File Manager").
3. Entra en la carpeta **public_html** (ahí vive tu web).
4. Borra todo lo que haya dentro (si está vacío, mejor).
5. **Selecciona todos los archivos** de la carpeta de tu web (Ctrl+A en el ordenador).
6. **Arrástralos** al File Manager de Hostinger.
7. Espera a que termine la subida.
8. Escribe tu dominio en el navegador — ya está.

---

## Cambiar el número de teléfono

El teléfono aparece en varios sitios de la web. Para cambiarlo todo de golpe:

1. Abre la carpeta de la web.
2. Abre el archivo **`lib/manifest.js`** con el Bloc de notas
   (clic derecho → *Abrir con* → *Bloc de notas*).
3. Busca esta línea (usa Ctrl+F para buscar `phone`):
   ```
   phone:       "+34 699 14 15 22",
   phonePlain:  "34699141522",
   ```
4. Cambia el número entre comillas por el nuevo.
   **Importante:** en `phonePlain` escribe el número **sin espacios, sin + y sin guiones**
   (solo los dígitos: `34` + el número sin el 0 inicial si es fijo, o `34` + 9 dígitos si es móvil).
5. Guarda con **Ctrl+S**.
6. Vuelve a subir el archivo `lib/manifest.js` a Hostinger (misma ruta: carpeta `lib/`).

También tienes que actualizarlo en `index.html` para los móviles que no usen JavaScript:
- Abre `index.html` con el Bloc de notas.
- Usa Ctrl+H (Reemplazar) y cambia el número antiguo por el nuevo en todas las apariciones.
- Guarda y vuelve a subir.

---

## Cambiar la dirección o el horario

1. Abre **`lib/manifest.js`** con el Bloc de notas.
2. Busca la sección `address:` para la dirección o `schedule:` para el horario.
3. Cambia solo el texto entre comillas `" "`.
4. Guarda y vuelve a subir el archivo.

---

## Cambiar los textos de la web

Los textos largos (las descripciones, la historia, los servicios) están en el archivo **`index.html`**.

1. Abre `index.html` con el Bloc de notas.
2. Usa **Ctrl+F** para buscar el texto que quieres cambiar.
3. Modifica el texto directamente.
4. Guarda con Ctrl+S y vuelve a subir.

**Consejo:** No toques nada que empiece por `<` o termine por `>`. Esos son los
"códigos" de la web y si los cambias se puede romper. Solo cambia el texto normal
que hay entre ellos.

---

## Cambiar las fotos

Las fotos están en la carpeta **`assets/img/`**.

| Foto que quieres cambiar | Nombre del archivo |
|---|---|
| Foto de fondo del inicio (hero) | `hero.jpg` |
| Foto 1 del salón (sección El Salón) | `salon-01.jpg` |
| Foto 2 del salón | `salon-02.jpg` |
| Foto 3 del salón | `salon-03.jpg` |
| Fotos de la galería | `gallery-01.jpg` … `gallery-16.jpg` |

**Cómo hacerlo:**
1. Prepara la foto nueva en el ordenador.
2. Renómbrala con exactamente el mismo nombre que la que quieres reemplazar
   (por ejemplo `hero.jpg`).
3. Cópiala en la carpeta `assets/img/`.
4. Sube esa carpeta (o solo el archivo) a Hostinger.

**Consejos para las fotos:**
- Las fotos del salón quedan mejor en **horizontal** (más anchas que altas).
- Intenta que pesen menos de 1 MB para que la web cargue rápido.
  Puedes reducir el tamaño en: **squoosh.app** (gratis, en el navegador).
- Los nombres tienen que estar en **minúsculas y sin tildes** (así: `hero.jpg`, no `Héroe.JPG`).

---

## La web no se actualiza / sigue mostrando lo antiguo

Esto pasa porque el navegador guarda una copia antigua. Solución fácil:

- Pulsa **Ctrl + F5** en la página (o Ctrl + Mayús + R en Chrome).

Si el problema persiste tras subir cambios a Hostinger:

1. Abre `index.html` con el Bloc de notas.
2. Busca `?v=20260609` (al final de las líneas de scripts y estilos).
3. Cambia la fecha por la de hoy, por ejemplo `?v=20260701`.
4. Guarda y vuelve a subir el archivo.

---

## Descargar las animaciones (GSAP)

La web usa unas animaciones suaves que están en dos archivos de la carpeta `lib/`.
Si ves la web sin animaciones, hay que descargarlos una vez.

**Si tienes Mac o Linux:**
1. Abre la Terminal.
2. Escribe: `bash /ruta/a/tu/carpeta/download-libs.sh` y pulsa Enter.
3. Descargará los archivos automáticamente.

**Si tienes Windows o prefieres hacerlo a mano:**
1. Abre el navegador y ve a estas dos URLs para descargar los archivos:
   - `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js`
   - `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js`
2. En cada una, haz clic derecho en la página → *Guardar como*.
3. Guarda en la carpeta `lib/` de tu web con exactamente esos nombres.
4. La web ya tendrá animaciones.

**Nota:** La web funciona perfectamente sin animaciones si no tienes estos archivos.
Solo se verá sin los efectos de entrada suaves.

---

## Preguntas frecuentes

**¿Puedo usar el móvil para editar?**
No es recomendable editar código desde el móvil. Mejor desde un ordenador con el Bloc de notas.

**¿Necesito internet para ver la web en mi ordenador?**
No. Puedes hacer doble clic en `index.html` y se abre directamente. Las fuentes
(letras bonitas) y el mapa sí necesitan internet para verse.

**¿Qué pasa si borro un archivo sin querer?**
Guarda siempre una copia de la carpeta completa antes de hacer cambios.
Si tienes el archivo original que te entregaron, vuelve a copiar lo que borraste.

**¿Puedo añadir más servicios?**
Sí, pero requiere tocar el HTML. Llama a tu diseñador para que lo haga bien.

---

*Web creada con cariño para Peluquería Isa · El Saucejo, Sevilla · EST. 1998*
