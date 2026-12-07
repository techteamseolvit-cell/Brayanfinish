# Brayan’s Finish · Propuesta web multipágina v4

Propuesta privada en inglés para Brayan’s Finish, Brockton, Massachusetts. No se publicó nada ni se modificó el dominio, la web anterior, Google o Facebook.

## Abrir la propuesta

Extrae todo el ZIP. Abre index.html en el navegador. Las 9 páginas y sus imágenes funcionan localmente. Las llamadas y Google requieren los servicios normales del dispositivo. Las capturas de escritorio y móvil se incluyen en capturas/.

| Archivo | Página |
|---|---|
| index.html | Home |
| services.html | Services |
| interior.html | Interior Finishing |
| stairs.html | Stair Finishing |
| decks.html | Deck Finishing |
| gallery.html | Finish Gallery (fotos y referencia de deck) |
| about.html | About |
| process.html | Estimate Guide |
| contact.html | Contact |

## GitHub Pages, solo si decides alojar una vista previa

Sube los nueve HTML, style.css, app.js, assets/ y .nojekyll al repositorio que elijas. Conserva las rutas relativas y mantén noindex en la vista previa. noindex no protege el acceso: para revisión privada usa el ZIP local o un entorno con autenticación. No se creó ni se subió ningún repositorio. Si ya subiste una versión anterior, reemplaza los 9 HTML, style.css, app.js y los archivos de assets/ con los de la v4 en la raíz del mismo repositorio. No hace falta cambiar la configuración de Pages. Si ya subiste específicamente la v3, para esta corrección solo reemplaza about.html, process.html y contact.html y agrega los seis WebP nuevos de about-reference, process-reference y contact-reference en assets/. Si tienes una versión anterior, usa el paquete completo. No subas el ZIP, elementor/, capturas/ ni los documentos Markdown a la raíz pública. Si deseas limpiar archivos sobrantes, la v4 ya no usa hero.webp ni hero-sm.webp de la v1, ni los dibujos interior.svg, stairs.svg y decks.svg.

## Elementor / WordPress

Usa la plantilla **Elementor Canvas** por página. Añade un widget HTML y pega entero el archivo correspondiente de elementor/. Ajusta el contenedor a ancho completo, sin márgenes, relleno ni separación. No hay reset global. La cabecera contempla la barra de administración de WordPress.

Rutas previstas: /, /services/, /interior/, /stairs/, /decks/, /gallery/, /about/, /process/ y /contact/. Ajusta los href si usas otros slugs o un subdirectorio. Las imágenes del widget se incorporaron para que no dependan de un dominio aún no conectado. Si WordPress filtra scripts o imágenes incrustadas, revisa los permisos del widget y sirve los archivos desde medios de WordPress o desde la base de activos aprobada. Cuando SEOLVIT proporcione la URL definitiva de GitHub Pages, se podrán sustituir por esa ruta. SEO.md incluye las fichas de Yoast y Open Graph.

## Antes de publicar

1. Confirmar servicios exactos por categoría y municipios atendidos. No se incluyó un radio ni instalación, reparación, garantía o presupuesto gratuito como promesas.
2. Sustituir el nombre tipográfico y la marca provisional por el logo aprobado y la paleta oficial, si existen. Confirmar permiso del cliente para las dos fotos que publicó en Google Maps. Agregar originales si te los comparte. Las imágenes generadas de interiores, escaleras y decks están identificadas como referencias. La de deck no representa un trabajo de la empresa. No les retires esa indicación salvo que las sustituyas por fotos reales autorizadas.
3. Si desean un formulario, confirmar proveedor, destino, consentimiento y detección de spam. Agregar y probar la entrega real con un envío autorizado. Por ahora, todas las páginas llevan a una llamada directa al teléfono publicado; no se simula un envío.
4. Verificar conexión del dominio, SSL y, si se reemplaza un sitio anterior, conservar rutas existentes o redirigirlas. Probar el sitio en el tema definitivo y en teléfonos reales. Configurar canónicas e indexación al aprobar publicación.
