# Prompt para Claude Code — Revista Literaria interactiva (flipbook)

Copiá TODO lo que sigue y pegálo en Claude Code.

---

Construíme un sitio web estático (HTML + CSS + JavaScript **vanilla**, sin build step, sin frameworks) que sea una **revista literaria abierta tipo libro**, con **animación de pasar de página** (page-flip realista). Va a hostearse en **GitHub Pages**, así que todo tiene que funcionar con solo abrir `index.html` (rutas relativas, nada de servidores ni bundlers).

## Comportamiento clave

1. **Pantalla de entrada:** al abrir la URL, se muestra una portada de bienvenida a pantalla completa con el título de la revista y **un botón grande "Presentar"**.
2. Al hacer clic en **"Presentar"**:
   - Se oculta TODO el resto de la interfaz (encabezados, márgenes, fondos de la página web, cualquier chrome). Solo queda visible la revista, centrada, sobre un fondo oscuro (`#14122b`).
   - Se entra en **pantalla completa** usando la Fullscreen API (`requestFullscreen()`), con fallback silencioso si el navegador la bloquea.
   - Aparece la revista **cerrada/en la portada**, lista para navegar.
3. **Pasar páginas** con animación de flip realista:
   - Clic o arrastre en las esquinas de la página.
   - Flechas ← → del teclado.
   - Botones en pantalla "‹" y "›" (discretos, semitransparentes, se ocultan al inactivar el mouse ~2.5s).
   - En desktop se ven **dos páginas a la vez** (spread de revista abierta); en móvil, una sola página.
4. **Salir de presentación:** tecla `Esc` o un botón "✕" arriba a la derecha → vuelve a la pantalla de entrada.
5. Responsivo: se ve bien en desktop, tablet y móvil. La revista debe escalar manteniendo proporción sin cortarse.

## Librería de page-flip

Usá **StPageFlip** (paquete npm `page-flip`, de Nodlik). Cargala por CDN desde jsDelivr:
`https://cdn.jsdelivr.net/npm/page-flip@2.0.7/dist/js/page-flip.browser.js`
Verificá que la versión exista; si no, usá la última estable de `page-flip` en jsDelivr. Inicializala con:
- `showCover: true` (para que la portada se muestre sola),
- `size: "stretch"`, `maxShadowOpacity: 0.5`, `drawShadow: true`,
- `flippingTime` ~800ms, esquinas con efecto de sombra.
Cada página es un `<div class="page">` dentro del contenedor del libro.

## Estructura de archivos

```
/index.html
/css/styles.css
/js/main.js
/images/           <- YA te la paso; NO regeneres las imágenes, usá estos PNG
   cover.png
   cacao.png  vida-milagros.png  dia-de-ano.png
   entierro.png  novena.png  loro.png
   bautizo.png  carta.png  gavilan.png
   herencia.png  vecino.png  deuda.png
```
Las imágenes son line-art vectorial con fondo **transparente**. Mostralas con `object-fit: contain` sobre paneles claros.

## Paleta (usá exactamente estos colores)

- Índigo principal (títulos): `#4338CA`
- Índigo secundario (kickers/labels): `#5B52E0`
- Tinta (texto): `#1E1B3A`
- Texto atenuado: `#615C86`
- Lavanda de tarjeta: `#EFEDFB`
- Lavanda alt: `#E9E6FB`
- Líneas/bordes: `#D9D5F2`
- Fondo de página (papel): `#FFFFFF`
- Fondo de portada: degradado suave `#F7F6FF → #ECEBFB`
- Fondo de modo presentación (detrás del libro): `#14122B`

## Tipografía

- Títulos y nombres de autor: una **serif** (Georgia, "Playfair Display" o Cambria).
- Cuerpo y labels: una **sans** (system-ui / Segoe UI / Calibri).
- "Kickers" (REVISTA LITERARIA, AUTOR, PERSONAJE, TEMA): mayúsculas, con `letter-spacing` amplio, en índigo secundario.
- Contraste de tamaños marcado: títulos grandes, cuerpo 15–17px.

## Motivo visual (repetir en todas las páginas)

Tarjetas con **esquinas redondeadas** (~16px), borde fino `#D9D5F2`, sombra suave. Ilustración arriba/al lado + título en serif índigo + descripción + bloque meta con "PERSONAJE" y "TEMA" en labels. Nada de barras o líneas decorativas de acento.

## Páginas de la revista (contenido EXACTO — respetalo al pie de la letra)

Total: **6 páginas de libro** (portada + 4 autores + contraportada).

### Página 1 — PORTADA
- Kicker: `REVISTA LITERARIA`
- Título (2 líneas): `Literatura Costarricense` / `e Identidad Nacional`
- Subtítulo bold: `Comunidad «Los Hijos de Carmen Lyra»`
- `Literatura Costarricense e Identidad Nacional · II-26 G-01`
- `Profesora: Heidy Jiménez López`
- Ilustración: `images/cover.png` (el pueblo con la iglesia), como elemento central grande.
- Bloque "AUTORES" con estos 5 nombres en fichas redondeadas:
  - Christian Paniagua Castro
  - Reyman Barquero Ramírez
  - Bryan Vega Ordóñez
  - Carlos Andrey Alcocer Tenorio
  - José Miguel Álvarez Jiménez

### Página 2 — Manuel González Zeledón «Magón»
- Kicker `AUTOR`; Nombre: `Manuel González Zeledón «Magón»`
- Fechas (itálica atenuada): `San José, 1864 — 1936`
- Bio: `Escritor, periodista y diplomático autodidacta, iniciador del costumbrismo en Costa Rica. Publicó «Nochebuena» (1895); Benemérito de la Patria en 1936.`
- 3 tarjetas de cuento:
  1. **El cacao** — img `images/cacao.png`
     - Desc: `Un campesino cultiva y cosecha cacao entre las adversidades del campo: retrato del ingenio y la tenacidad del tico.`
     - PERSONAJE: `El campesino laborioso`
     - TEMA: `El trabajo agrícola y la relación del hombre con la tierra.`
  2. **Vida y milagros** — img `images/vida-milagros.png`
     - Desc: `Los chismes y habladurías de un pueblo tejen su vida social; Magón la pinta con ironía y ternura.`
     - PERSONAJE: `El vecino chismoso`
     - TEMA: `La vida comunitaria y la idiosincrasia del costarricense.`
  3. **El día de año** — img `images/dia-de-ano.png`
     - Desc: `El Año Nuevo en una familia josefina de clase media: brindis, visitas y humor costumbrista.`
     - PERSONAJE: `El patriarca jovial`
     - TEMA: `Tradiciones festivas y valores familiares.`

### Página 3 — Ricardo Fernández Guardia
- Kicker `AUTOR`; Nombre: `Ricardo Fernández Guardia`
- Fechas: `Alajuela, 1867 — San José, 1950`
- Bio: `Escritor e historiador; su libro «Cuentos ticos» (1901) marcó su giro costumbrista. Director de Archivos Nacionales; Benemérito de la Patria en 1944.`
- 3 tarjetas:
  1. **El entierro de Solís** — img `images/entierro.png`
     - Desc: `Un velorio reúne al pueblo y destapa hipocresías y emociones encontradas: la muerte como ritual social.`
     - PERSONAJE: `El difunto Solís`
     - TEMA: `La muerte como rito y la religiosidad popular.`
  2. **La novena** — img `images/novena.png`
     - Desc: `Una novena en un hogar mezcla fervor religioso con romances furtivos y rivalidades vecinales.`
     - PERSONAJE: `La devota organizadora`
     - TEMA: `Lo sagrado y lo profano en la cultura tica.`
  3. **El loro de Doña Petra** — img `images/loro.png`
     - Desc: `Un loro indiscreto desata malentendidos y expone los secretos del barrio josefino.`
     - PERSONAJE: `Doña Petra`
     - TEMA: `Humor costumbrista y la vida vecinal urbana.`

### Página 4 — Aquileo Echeverría
- Kicker `AUTOR`; Nombre: `Aquileo Echeverría`
- Fechas: `San José, 1866 — Barcelona, 1909`
- Bio: `Poeta Nacional de Costa Rica, primo de Magón y amigo de Rubén Darío. Su libro «Concherías» (1905) recoge el habla de los «conchos».`
- 3 tarjetas:
  1. **El bautizo** — img `images/bautizo.png`
     - Desc: `Conchería sobre un bautizo campesino: ceremonia, fiesta y habla concha rebosante de alegría.`
     - PERSONAJE: `El padrino campesino`
     - TEMA: `Rituales populares y el habla campesina como identidad.`
  2. **La carta** — img `images/carta.png`
     - Desc: `Un campesino analfabeto dicta una carta; humor y ternura ante la brecha entre lo oral y lo escrito.`
     - PERSONAJE: `El campesino dictante`
     - TEMA: `La dignidad del habla popular en el mundo rural.`
  3. **El gavilán** — img `images/gavilan.png`
     - Desc: `Un campesino pierde sus gallinas ante un gavilán; el episodio se vuelve metáfora de resiliencia.`
     - PERSONAJE: `El campesino afectado`
     - TEMA: `Vida rural y humor ante la adversidad.`

### Página 5 — Ricardo Jiménez Oreamuno
- Kicker `AUTOR`; Nombre: `Ricardo Jiménez Oreamuno`
- Fechas: `«El Olimpo» — tres veces presidente de Costa Rica`
- Bio: `Abogado, político y hombre de letras. Su obra literaria, menos conocida que su vida pública, retrata con agudeza los conflictos y dilemas morales de su época.`
- 3 tarjetas:
  1. **La herencia** — img `images/herencia.png`
     - Desc: `Tras la muerte del patriarca, el reparto de la herencia enfrenta a la familia y revela su verdadero carácter.`
     - PERSONAJE: `El hijo mayor`
     - TEMA: `Codicia, valores familiares y solidaridad.`
  2. **El vecino** — img `images/vecino.png`
     - Desc: `Un conflicto menor entre vecinos destapa rencores profundos; ironía sobre la convivencia urbana.`
     - PERSONAJE: `El vecino conflictivo`
     - TEMA: `Convivencia vecinal y tensiones sociales.`
  3. **La deuda** — img `images/deuda.png`
     - Desc: `Un hombre honrado sacrifica todo para saldar una deuda y cumplir su palabra empeñada.`
     - PERSONAJE: `El deudor honrado`
     - TEMA: `El honor y la responsabilidad moral.`

### Página 6 — CONTRAPORTADA
- Fondo lavanda suave. Centrado:
  - Título pequeño en serif índigo: `Literatura Costarricense e Identidad Nacional`
  - `Comunidad «Los Hijos de Carmen Lyra»`
  - `II-26 G-01 · Profesora: Heidy Jiménez López`
  - Una palabra "Fin" o un pequeño ornamento. Mantené la misma paleta.

## Detalles de maquetación de las páginas de autor

Cada página de autor tiene un encabezado (kicker + nombre + fechas + bio) y **3 tarjetas de cuento apiladas verticalmente**. Como la página del libro es vertical (retrato), esto encaja perfecto. Alterná sutilmente el fondo de las tarjetas entre `#EFEDFB` y blanco para dar ritmo. La ilustración de cada tarjeta va a la izquierda (o alternando izquierda/derecha) y el texto al lado.

## QA antes de terminar

- Verificá que las 6 páginas cargan sus imágenes correctas (sin rutas rotas).
- Probá el flip en desktop (spread doble) y el responsive en móvil (página simple).
- Probá "Presentar" → fullscreen → `Esc` para salir.
- Sin scroll horizontal, sin texto cortado, sin overflow.
- Que abra bien con doble clic en `index.html` (file://) y también servido.

## Despliegue en GitHub Pages (hacelo vos al final)

1. `git init && git add -A && git commit -m "Revista literaria flipbook"`
2. Si tengo GitHub CLI (`gh`) autenticado, creá el repo público y pusheá:
   `gh repo create revista-literaria --public --source=. --push`
3. Activá GitHub Pages:
   `gh api -X POST repos/{owner}/revista-literaria/pages -f "source[branch]=main" -f "source[path]=/"`
   (o indicame el paso manual: Settings → Pages → Branch `main` / `/root` → Save.)
4. Al terminar, mostrame la **URL pública final** (`https://<usuario>.github.io/revista-literaria/`).

Si `gh` no está autenticado, dejá el repo listo y dame los comandos exactos + los clics para activar Pages a mano.

Entregá el sitio funcionando y la URL. No uses `localStorage` ni `sessionStorage`. Todo en rutas relativas.
