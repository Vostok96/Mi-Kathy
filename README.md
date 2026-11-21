# Mi Kathy — Denis & Kathy • Nuestro Universo

Dedicatoria web viva e interactiva creada especialmente para **Kathy**, diseñada con enfoque **Mobile-First**, sincronización gratuita en la nube mediante **Netlify Functions + Netlify Blobs**, y lista para desplegar en **Netlify + Cloudflare**.

## Módulos incluidos
1. **Unboxing 3D**: Sobre interactivo con sello de lacre dorado **D & K**, música de fondo (*"Lo arriesgo todo" — Bruno Mars, versión en español*) y partículas suaves.
2. **Inicio, Contadores & Acta de Compromiso**:
   - Línea de tiempo en vivo: **5 de diciembre de 2025** (aventura), **1 de marzo de 2026** (novios) y tarjeta **Esposos** con **Acta de Compromiso** oficial (firma con botón `Sí` o broma del perrito cerrando la luna al tocar `No`).
   - Cuenta regresiva editable para el próximo reencuentro.
   - Galería Polaroid, colección de fotos y videos en movimiento con Lightbox táctil.
3. **Nuestra Historieta (10 capítulos)**: Ilustraciones en acuarela creadas a medida + fotos reales interactivas relatando su historia desde Yungay hasta los vuelos Huaraz ↔ Andahuaylas.
4. **Atlas de Recuerdos**: Mapa interactivo con los 13 lugares originales + Chiclayo, Lima y Andahuaylas.
5. **Vuelos, Metas & Destinos**:
   - Duelo de viajes en avión (**Kathy 10 vs. Denis 4**) con marcador en vivo.
   - Lista de metas de pareja con progreso interactivo.
   - Lista abierta de destinos por conocer donde cualquiera puede agregar nuevos lugares.
6. **Buzón Privado (`DRGP` Kathy / `KMPV` Denis)**:
   - **Cartas de Amor** y **Puente de Paz** (recordatorio anti-impulso, Bandera Blanca en 1 toque, temporizador de enfriamiento con amor, carta guiada sin ataques y cierre *"Tormenta superada juntos"*).

## Canción oficial
Coloca el archivo de audio de **"Lo arriesgo todo" (Bruno Mars — versión en español)** en:
- `assets/audio/lo-arriesgo-todo.mp3` *(y opcionalmente `lo-arriesgo-todo.webm`)*

Mientras el archivo no esté presente, el reproductor muestra un botón discreto `▶` para abrir la canción directamente.

## Despliegue en Netlify + Cloudflare
1. Sube este repositorio a `https://github.com/Vostok96/Mi-Kathy.git`.
2. En **Netlify**: *Add new site* → *Import an existing project* → selecciona `Vostok96/Mi-Kathy`.
   - Build command: *(vacío)*
   - Publish directory: `.`
   - Netlify instalará `@netlify/blobs` automáticamente y activará `/api/state` con persistencia gratuita compartida entre ambos celulares sin cuentas externas.
3. En **Cloudflare**: añade el registro `CNAME` apuntando tu subdominio al `.netlify.app` asignado (*DNS only* para emisión limpia de SSL).
