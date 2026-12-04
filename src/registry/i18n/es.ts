import type { RegistryTranslation } from './types'

export const es: RegistryTranslation = {
  categories: {
    pdf: { name: 'PDF', blurb: 'Une, divide, comprime y firma PDF' },
    image: { name: 'Imagen', blurb: 'Convierte, comprime, redimensiona y retoca fotos' },
    media: { name: 'Vídeo y audio', blurb: 'Recorta, convierte y comprime vídeo y sonido' },
    convert: { name: 'Convertir y archivar', blurb: 'Cambia de formato y comprime o descomprime archivos' },
    writing: { name: 'Escritura', blurb: 'Cuenta, compara, da formato y cita textos' },
    latex: { name: 'LaTeX', blurb: 'Escribe, compila y previsualiza LaTeX en tu navegador' },
    study: { name: 'Estudio', blurb: 'Notas, tarjetas de estudio y ayudas para estudiar' },
    calc: { name: 'Calculadoras', blurb: 'Matemáticas, unidades, porcentajes y fechas' },
    dev: { name: 'Desarrollo y datos', blurb: 'JSON, codificadores, hashes y más' },
    color: { name: 'Color y diseño', blurb: 'Elige, convierte y comprueba colores' },
    generate: { name: 'QR y generadores', blurb: 'Códigos QR, facturas y sorteos al azar' },
    privacy: { name: 'Privacidad y seguridad', blurb: 'Contraseñas y archivos privados' },
    time: { name: 'Tiempo y concentración', blurb: 'Temporizadores, zonas horarias y notas' },
  },
  tools: {
    // PDF
    'merge-pdf': {
      name: 'Unir PDF',
      summary: 'Junta varios PDF en un solo archivo, en el orden que quieras.',
      keywords: [
        'juntar pdf',
        'combinar pdf',
        'fusionar pdf gratis',
        'unir pdf online',
        'unir varios pdf en uno',
      ],
    },
    'split-pdf': {
      name: 'Dividir PDF',
      summary: 'Corta un PDF por rangos de páginas, cada N páginas o en un archivo por página.',
      keywords: ['separar pdf', 'partir pdf', 'cortar pdf online', 'dividir pdf por páginas', 'trocear pdf'],
    },
    'organize-pdf': {
      name: 'Organizar PDF',
      summary: 'Reordena, gira, borra y duplica páginas desde una cuadrícula de miniaturas.',
      keywords: ['ordenar páginas pdf', 'reorganizar pdf', 'editar páginas de pdf', 'duplicar páginas pdf'],
    },
    'reorder-pdf-pages': {
      name: 'Reordenar páginas de PDF',
      summary: 'Arrastra las páginas de un PDF para ponerlas en otro orden.',
      keywords: ['cambiar orden de páginas pdf', 'mover páginas pdf', 'ordenar hojas de pdf'],
    },
    'rotate-pdf': {
      name: 'Girar PDF',
      summary: 'Gira todas o algunas páginas de un PDF 90, 180 o 270 grados.',
      keywords: ['rotar pdf', 'girar páginas pdf', 'pdf al revés', 'voltear pdf', 'rotar pdf online'],
    },
    'delete-pdf-pages': {
      name: 'Eliminar páginas de PDF',
      summary: 'Quita del PDF las páginas que no quieras.',
      keywords: [
        'borrar páginas de pdf',
        'quitar páginas pdf',
        'suprimir hojas de pdf',
        'eliminar hoja de pdf',
      ],
    },
    'extract-pdf-pages': {
      name: 'Extraer páginas de PDF',
      summary: 'Guarda solo las páginas que elijas como un PDF nuevo.',
      keywords: [
        'sacar páginas de pdf',
        'separar páginas de pdf',
        'guardar algunas páginas de pdf',
        'seleccionar páginas pdf',
      ],
    },
    'add-page-numbers-to-pdf': {
      name: 'Numerar páginas de PDF',
      summary: 'Pon número a las páginas de un PDF, por ejemplo «3 / 10».',
      keywords: [
        'poner números de página pdf',
        'añadir paginación a pdf',
        'numerar pdf',
        'agregar número de página pdf',
      ],
    },
    'watermark-pdf': {
      name: 'Marca de agua en PDF',
      summary: 'Estampa un texto como BORRADOR en las páginas, con opacidad y ángulo a tu gusto.',
      keywords: [
        'poner marca de agua pdf',
        'sello borrador pdf',
        'añadir texto a pdf',
        'marca de agua confidencial',
      ],
    },
    'image-to-pdf': {
      name: 'Imagen a PDF',
      summary: 'Convierte fotos JPG, PNG y WebP en un solo PDF.',
      keywords: [
        'imágenes a pdf',
        'fotos a pdf',
        'convertir imagen a pdf',
        'pasar fotos a pdf',
        'juntar fotos en pdf',
      ],
    },
    'jpg-to-pdf': {
      name: 'JPG a PDF',
      summary: 'Convierte fotos JPG en un PDF, con tamaño de página y márgenes.',
      keywords: ['jpeg a pdf', 'foto a pdf', 'convertir jpg a pdf', 'pasar jpg a pdf online'],
    },
    'png-to-pdf': {
      name: 'PNG a PDF',
      summary: 'Convierte imágenes PNG en un PDF, con tamaño de página y márgenes.',
      keywords: ['captura de pantalla a pdf', 'convertir png a pdf', 'pasar png a pdf', 'png a pdf online'],
    },
    'pdf-to-jpg': {
      name: 'PDF a JPG',
      summary: 'Guarda cada página del PDF como imagen JPG, todo en un ZIP.',
      keywords: ['pdf a jpeg', 'pdf a imagen', 'convertir pdf a jpg', 'pasar pdf a foto', 'pdf a jpg online'],
    },
    'pdf-to-png': {
      name: 'PDF a PNG',
      summary: 'Guarda cada página del PDF como imagen PNG nítida, todo en un ZIP.',
      keywords: ['convertir pdf a png', 'pdf a imagen png', 'pasar pdf a png', 'captura de pdf'],
    },
    'unlock-pdf': {
      name: 'Desbloquear PDF',
      summary: 'Quita la contraseña de un PDF o sus límites para imprimir y copiar.',
      keywords: [
        'quitar contraseña pdf',
        'desproteger pdf',
        'desencriptar pdf',
        'abrir pdf protegido',
        'quitar restricciones pdf',
      ],
    },
    'protect-pdf': {
      name: 'Proteger PDF',
      summary: 'Bloquea un PDF con contraseña y cifrado AES-256.',
      keywords: [
        'poner contraseña a pdf',
        'encriptar pdf',
        'cifrar pdf',
        'bloquear pdf',
        'proteger pdf con contraseña',
      ],
    },
    'compress-pdf': {
      name: 'Comprimir PDF',
      summary: 'Reduce el peso de un PDF: sin pérdida o con compresión fuerte de fotos.',
      keywords: [
        'reducir tamaño pdf',
        'achicar pdf',
        'bajar peso de pdf',
        'comprimir pdf online',
        'pdf más pequeño para correo',
      ],
    },
    'pdf-to-text': {
      name: 'PDF a texto',
      summary: 'Copia el texto seleccionable de un PDF, página por página.',
      keywords: ['extraer texto de pdf', 'pdf a txt', 'copiar texto de pdf', 'sacar texto de un pdf'],
    },
    'sign-pdf': {
      name: 'Firmar PDF',
      summary: 'Dibuja o sube tu firma y colócala en una página del PDF.',
      keywords: [
        'firma electrónica pdf',
        'poner firma en pdf',
        'firmar documento online',
        'añadir firma a pdf',
        'firmar pdf gratis',
      ],
    },
    'edit-pdf-metadata': {
      name: 'Editar metadatos de PDF',
      summary: 'Mira y cambia el título, el autor y el asunto de un PDF.',
      keywords: [
        'cambiar autor de pdf',
        'propiedades del pdf',
        'editar propiedades pdf',
        'cambiar título de pdf',
      ],
    },
    'remove-pdf-metadata': {
      name: 'Quitar metadatos de PDF',
      summary: 'Borra autor, programa y fechas de un PDF antes de compartirlo.',
      keywords: [
        'borrar metadatos pdf',
        'limpiar metadatos pdf',
        'eliminar datos del autor pdf',
        'anonimizar pdf',
      ],
    },
    'pdf-page-counter': {
      name: 'Contador de páginas de PDF',
      summary: 'Cuenta las páginas de un PDF y mira el tamaño de página.',
      keywords: [
        'cuántas páginas tiene un pdf',
        'contar páginas pdf',
        'número de páginas pdf',
        'tamaño de página pdf',
      ],
    },
    'pdf-to-word': {
      name: 'PDF a Word',
      summary: 'Convierte un PDF en un documento Word editable (texto y diseño básico).',
      keywords: [
        'pdf a docx',
        'convertir pdf a word',
        'pasar pdf a word',
        'pdf editable',
        'pdf a word gratis',
      ],
    },
    'word-to-pdf': {
      name: 'Word a PDF',
      summary: 'Convierte un documento de Word en PDF con sus títulos, listas, tablas e imágenes.',
      keywords: ['docx a pdf', 'doc a pdf', 'convertir word a pdf', 'pasar word a pdf online'],
    },
    'document-scanner': {
      name: 'Escáner de documentos',
      summary: 'Escanea papel con la cámara: endereza las páginas, límpialas y guarda un PDF.',
      keywords: [
        'escanear documento',
        'escáner con el móvil',
        'escanear a pdf',
        'foto a pdf',
        'escanear recibo',
      ],
    },
    'ocr-pdf': {
      name: 'OCR para PDF',
      summary: 'Haz que un PDF escaneado permita búsquedas leyendo su texto.',
      keywords: [
        'pdf escaneado a texto',
        'reconocimiento de texto pdf',
        'ocr online',
        'pdf con texto seleccionable',
        'imagen a texto',
      ],
    },
    'pdf-editor': {
      name: 'Editor de PDF',
      summary: 'Añade texto, formas, resaltados e imágenes en las páginas de un PDF.',
      keywords: ['editar pdf online', 'rellenar pdf', 'anotar pdf', 'escribir en pdf', 'resaltar pdf'],
    },
    'crop-pdf': {
      name: 'Recortar PDF',
      summary: 'Recorta los márgenes de las páginas de un PDF.',
      keywords: ['cortar márgenes pdf', 'recortar páginas pdf', 'quitar bordes pdf', 'ajustar tamaño pdf'],
    },
    'redact-pdf': {
      name: 'Censurar PDF',
      summary: 'Tapa en negro, de forma permanente, texto y zonas privadas de un PDF.',
      keywords: ['tachar texto pdf', 'ocultar datos pdf', 'redactar pdf', 'borrar información sensible pdf'],
    },
    'compare-pdfs': {
      name: 'Comparar PDF',
      summary: 'Mira qué ha cambiado entre dos versiones de un PDF.',
      keywords: [
        'diferencias entre pdf',
        'comparar dos pdf',
        'comparar documentos pdf',
        'ver cambios entre pdf',
      ],
    },

    // Imagen
    'image-converter': {
      name: 'Convertidor de imágenes',
      summary: 'Convierte entre JPG, PNG, WebP, AVIF, BMP e ICO. No se sube nada.',
      keywords: [
        'convertir imagen',
        'cambiar formato de imagen',
        'convertir fotos online',
        'convertidor de fotos',
      ],
    },
    'heic-to-jpg': {
      name: 'HEIC a JPG',
      summary: 'Convierte las fotos HEIC del iPhone en JPG que se abren en cualquier sitio.',
      keywords: [
        'heic a jpeg',
        'foto de iphone a jpg',
        'heif a jpg',
        'convertir heic a jpg',
        'abrir heic en windows',
      ],
    },
    'heic-to-png': {
      name: 'HEIC a PNG',
      summary: 'Convierte las fotos HEIC del iPhone en PNG sin pérdida.',
      keywords: ['heif a png', 'foto de iphone a png', 'convertir heic a png', 'heic a png online'],
    },
    'png-to-jpg': {
      name: 'PNG a JPG',
      summary: 'Convierte PNG en un JPG más ligero, con fondo para las zonas transparentes.',
      keywords: ['png a jpeg', 'convertir png a jpg', 'pasar png a jpg', 'png a jpg online'],
    },
    'jpg-to-png': {
      name: 'JPG a PNG',
      summary: 'Convierte fotos JPG en PNG sin pérdida.',
      keywords: ['jpeg a png', 'convertir jpg a png', 'pasar jpg a png', 'jpg a png online'],
    },
    'webp-to-jpg': {
      name: 'WebP a JPG',
      summary: 'Convierte imágenes WebP en JPG que funcionan en todas las apps.',
      keywords: ['webp a jpeg', 'convertir webp a jpg', 'pasar webp a jpg', 'guardar webp como jpg'],
    },
    'webp-to-png': {
      name: 'WebP a PNG',
      summary: 'Convierte imágenes WebP en PNG y conserva la transparencia.',
      keywords: ['convertir webp a png', 'pasar webp a png', 'webp a png transparente', 'webp a png online'],
    },
    'png-to-webp': {
      name: 'PNG a WebP',
      summary: 'Reduce mucho el peso de un PNG pasándolo a WebP, con transparencia.',
      keywords: ['convertir png a webp', 'png más ligero', 'pasar png a webp', 'png a webp online'],
    },
    'jpg-to-webp': {
      name: 'JPG a WebP',
      summary: 'Convierte fotos JPG en archivos WebP más ligeros.',
      keywords: ['jpeg a webp', 'convertir jpg a webp', 'pasar jpg a webp', 'jpg a webp online'],
    },
    'avif-to-jpg': {
      name: 'AVIF a JPG',
      summary: 'Convierte imágenes AVIF en JPG que se abren en cualquier sitio.',
      keywords: ['avif a jpeg', 'convertir avif a jpg', 'abrir archivo avif', 'avif a jpg online'],
    },
    'avif-to-png': {
      name: 'AVIF a PNG',
      summary: 'Convierte imágenes AVIF en PNG.',
      keywords: ['convertir avif a png', 'pasar avif a png', 'avif a png online'],
    },
    'jpg-to-avif': {
      name: 'JPG a AVIF',
      summary: 'Reduce tus fotos con AVIF, el formato de imagen web más ligero.',
      keywords: ['png a avif', 'convertir jpg a avif', 'convertir imagen a avif', 'jpg a avif online'],
    },
    'gif-to-png': {
      name: 'GIF a PNG',
      summary: 'Guarda el primer fotograma de un GIF como PNG.',
      keywords: ['gif a jpg', 'sacar imagen de un gif', 'fotograma de gif', 'convertir gif a png'],
    },
    'bmp-to-png': {
      name: 'BMP a PNG',
      summary: 'Convierte imágenes BMP antiguas en PNG más compactos.',
      keywords: ['bmp a jpg', 'convertir bmp a png', 'mapa de bits a png', 'bmp a png online'],
    },
    'image-to-bmp': {
      name: 'Imagen a BMP',
      summary: 'Convierte cualquier imagen en un archivo BMP de 24 bits.',
      keywords: ['png a bmp', 'jpg a bmp', 'convertir imagen a bmp', 'pasar foto a bmp'],
    },
    'image-to-ico': {
      name: 'Imagen a ICO',
      summary: 'Crea un icono ICO para Windows o para el navegador a partir de cualquier imagen.',
      keywords: ['png a ico', 'jpg a ico', 'crear icono ico', 'convertir imagen a icono', 'hacer icono'],
    },
    'compress-image': {
      name: 'Comprimir imagen',
      summary: 'Reduce JPG, PNG, WebP y AVIF y compara el tamaño antes y después.',
      keywords: [
        'comprimir fotos',
        'reducir peso de imagen',
        'achicar imagen',
        'optimizar imágenes',
        'compresor de imágenes online',
      ],
    },
    'compress-jpg': {
      name: 'Comprimir JPG',
      summary: 'Haz más ligeras tus fotos JPG con MozJPEG sin perder nitidez.',
      keywords: ['comprimir jpeg', 'reducir tamaño jpg', 'achicar jpg', 'bajar peso de foto jpg'],
    },
    'compress-png': {
      name: 'Comprimir PNG',
      summary: 'Optimizador de PNG sin pérdida: archivos más pequeños con los mismos píxeles.',
      keywords: ['reducir tamaño png', 'optimizar png', 'achicar png', 'comprimir png sin perder calidad'],
    },
    'compress-webp': {
      name: 'Comprimir WebP',
      summary: 'Reduce imágenes WebP y compara el tamaño.',
      keywords: ['reducir tamaño webp', 'optimizar webp', 'achicar webp', 'comprimir webp online'],
    },
    'compress-image-to-100kb': {
      name: 'Comprimir imagen a 100 KB',
      summary: 'Reduce una imagen a menos de 100 KB con la mejor calidad posible.',
      keywords: ['imagen a 100kb', 'reducir foto a 100 kb', 'foto menos de 100kb', 'bajar imagen a 100 kb'],
    },
    'compress-image-to-200kb': {
      name: 'Comprimir imagen a 200 KB',
      summary: 'Reduce una imagen a menos de 200 KB con la mejor calidad posible.',
      keywords: ['imagen a 200kb', 'reducir foto a 200 kb', 'foto menos de 200kb', 'bajar imagen a 200 kb'],
    },
    'resize-image': {
      name: 'Cambiar tamaño de imagen',
      summary: 'Cambia el tamaño de tus fotos por píxeles, porcentaje o medida predefinida, una o varias.',
      keywords: [
        'redimensionar imagen',
        'cambiar tamaño de foto',
        'reducir dimensiones de imagen',
        'redimensionar fotos en lote',
      ],
    },
    'social-image-resizer': {
      name: 'Tamaños de imagen para redes sociales',
      summary: 'Ajusta tu imagen a los tamaños de Instagram, Stories, YouTube, X y LinkedIn en un clic.',
      keywords: [
        'tamaño de imagen instagram',
        'tamaño miniatura youtube',
        'medidas para historias',
        'tamaño imagen para redes',
      ],
    },
    'crop-image': {
      name: 'Recortar imagen',
      summary: 'Recorta una imagen en cualquier zona o proporción, como 1:1, 4:5 o 16:9.',
      keywords: [
        'recortar foto',
        'cortar imagen online',
        'recortar imagen en proporción',
        'recortador de fotos',
      ],
    },
    'passport-photo-maker': {
      name: 'Foto de pasaporte',
      summary: 'Recorta una foto a medidas de pasaporte y visado, lista para imprimir.',
      keywords: ['foto carnet', 'foto para visa', 'tamaño foto pasaporte', 'hacer foto de carnet online'],
    },
    'rotate-image': {
      name: 'Girar imagen',
      summary: 'Gira una imagen 90 grados o en el ángulo que quieras.',
      keywords: ['rotar imagen', 'rotar foto', 'girar foto online', 'voltear foto de lado'],
    },
    'flip-image': {
      name: 'Voltear imagen',
      summary: 'Haz un espejo de una imagen en horizontal o en vertical.',
      keywords: ['espejo de imagen', 'invertir foto', 'voltear foto online', 'efecto espejo foto'],
    },
    'exif-remover': {
      name: 'Borrar EXIF de fotos',
      summary: 'Quita ubicación, cámara y otros datos ocultos de tus fotos, sin volver a guardarlas.',
      keywords: [
        'quitar metadatos de foto',
        'eliminar gps de foto',
        'borrar ubicación de foto',
        'eliminar exif',
        'privacidad en fotos',
      ],
    },
    'exif-viewer': {
      name: 'Visor de EXIF',
      summary: 'Mira la cámara, la fecha, los ajustes y la ubicación GPS que lleva oculta una foto.',
      keywords: [
        'metadatos de foto',
        'datos exif online',
        'ver ubicación de una foto',
        'dónde se tomó esta foto',
        'propiedades de imagen',
      ],
    },
    'svg-to-png': {
      name: 'SVG a PNG',
      summary: 'Convierte un SVG en PNG del tamaño que quieras, con transparencia.',
      keywords: ['convertir svg a png', 'svg a imagen', 'pasar svg a png', 'svg a png online'],
    },
    'svg-to-jpg': {
      name: 'SVG a JPG',
      summary: 'Convierte un SVG en JPG del tamaño que quieras.',
      keywords: ['svg a jpeg', 'convertir svg a jpg', 'pasar svg a jpg', 'svg a jpg online'],
    },
    'favicon-generator': {
      name: 'Generador de favicon',
      summary: 'Crea un juego completo de favicon con una imagen: ICO, PNG, manifest y HTML.',
      keywords: [
        'crear favicon',
        'png a favicon',
        'hacer favicon.ico',
        'icono de sitio web',
        'apple touch icon',
      ],
    },
    'remove-background': {
      name: 'Quitar fondo de imagen',
      summary: 'Recorta el fondo de una foto con IA, en tu propio dispositivo.',
      keywords: [
        'eliminar fondo de foto',
        'fondo transparente',
        'borrar fondo imagen',
        'quitar fondo online gratis',
      ],
    },
    'image-to-text': {
      name: 'Imagen a texto (OCR)',
      summary: 'Extrae el texto de fotos y capturas en tu propio dispositivo.',
      keywords: [
        'sacar texto de una imagen',
        'foto a texto',
        'ocr online',
        'extraer texto de captura',
        'escanear texto',
      ],
    },
    'image-upscaler': {
      name: 'Mejorar resolución de imagen',
      summary: 'Amplía imágenes 2x o 4x con IA, en tu propio dispositivo.',
      keywords: [
        'agrandar imagen sin perder calidad',
        'aumentar resolución de foto',
        'mejorar calidad de imagen',
        'escalar imagen con ia',
      ],
    },

    'batch-compress-images': {
      name: 'Comprimir imágenes en lote',
      summary: 'Reduce muchas fotos a la vez y descárgalas juntas en un ZIP.',
      keywords: [
        'comprimir varias imágenes',
        'comprimir fotos en masa',
        'reducir peso de muchas fotos',
        'compresor de imágenes por lotes',
      ],
    },
    'batch-resize-images': {
      name: 'Cambiar tamaño de imágenes en lote',
      summary: 'Cambia muchas fotos a un mismo tamaño y descárgalas en un ZIP.',
      keywords: [
        'redimensionar varias imágenes',
        'redimensionar fotos en masa',
        'cambiar tamaño de muchas fotos',
        'redimensionar imágenes por lotes',
      ],
    },
    'watermark-image': {
      name: 'Marca de agua en imagen',
      summary: 'Añade texto o un logo a tus fotos, en una esquina o repetido, con opacidad.',
      keywords: [
        'poner marca de agua a una foto',
        'añadir texto a una imagen',
        'poner logo en una foto',
        'marca de agua online',
      ],
    },

    // Vídeo y audio
    'video-converter': {
      name: 'Convertidor de vídeo',
      summary: 'Convierte vídeo a MP4, WebM, MOV o MKV en el navegador. No se sube nada.',
      keywords: [
        'convertir video',
        'cambiar formato de video',
        'convertidor de formatos de video',
        'convertir video online',
      ],
    },
    'mov-to-mp4': {
      name: 'MOV a MP4',
      summary: 'Convierte vídeos MOV de iPhone y QuickTime en MP4 que se reproducen en todas partes.',
      keywords: ['convertir mov a mp4', 'video de iphone a mp4', 'quicktime a mp4', 'pasar mov a mp4 online'],
    },
    'mp4-to-webm': {
      name: 'MP4 a WebM',
      summary: 'Convierte MP4 a WebM, un formato de vídeo ligero pensado para webs.',
      keywords: ['convertir mp4 a webm', 'pasar mp4 a webm', 'mp4 a webm online', 'convertidor webm'],
    },
    'webm-to-mp4': {
      name: 'WebM a MP4',
      summary: 'Convierte vídeos WebM y grabaciones de pantalla en MP4 para cualquier reproductor.',
      keywords: ['convertir webm a mp4', 'pasar webm a mp4', 'webm a mp4 online', 'abrir webm'],
    },
    'mkv-to-mp4': {
      name: 'MKV a MP4',
      summary: 'Convierte vídeos MKV en MP4 para que los reproduzcan móviles y televisores.',
      keywords: ['convertir mkv a mp4', 'pasar mkv a mp4', 'matroska a mp4', 'mkv a mp4 online'],
    },
    'mute-video': {
      name: 'Quitar audio de un vídeo',
      summary: 'Elimina el sonido de un vídeo sin tocar la imagen.',
      keywords: [
        'silenciar video',
        'quitar sonido a un video',
        'video sin audio',
        'eliminar audio de video online',
      ],
    },
    'extract-audio': {
      name: 'Extraer audio de vídeo',
      summary: 'Guarda el sonido de un vídeo como M4A, WAV u OGG.',
      keywords: [
        'video a audio',
        'sacar audio de un video',
        'mp4 a mp3',
        'convertir video a sonido',
        'separar audio de video',
      ],
    },
    'mp4-to-wav': {
      name: 'MP4 a WAV',
      summary: 'Guarda el sonido de un vídeo MP4 como archivo WAV sin comprimir.',
      keywords: ['video a wav', 'extraer wav de video', 'mov a wav', 'convertir mp4 a wav'],
    },
    'audio-converter': {
      name: 'Convertidor de audio',
      summary: 'Convierte sonido entre M4A, WAV, OGG y audio WebM.',
      keywords: [
        'convertir audio',
        'cambiar formato de audio',
        'convertidor de sonido',
        'convertir wav online',
      ],
    },
    'm4a-to-wav': {
      name: 'M4A a WAV',
      summary: 'Convierte sonido M4A y AAC a WAV para editarlo.',
      keywords: ['convertir m4a a wav', 'aac a wav', 'pasar m4a a wav', 'm4a a wav online'],
    },
    'wav-to-m4a': {
      name: 'WAV a M4A',
      summary: 'Reduce grabaciones WAV a archivos M4A pequeños.',
      keywords: ['convertir wav a m4a', 'comprimir wav', 'wav a aac', 'pasar wav a m4a'],
    },
    'compress-video': {
      name: 'Comprimir vídeo',
      summary: 'Haz mucho más pequeño un vídeo con un ajuste de calidad, en el navegador.',
      keywords: [
        'reducir tamaño de video',
        'achicar video',
        'comprimir video online',
        'compresor de video',
        'bajar peso de video',
      ],
    },
    'compress-video-to-size': {
      name: 'Comprimir vídeo a un tamaño',
      summary: 'Elige un peso, por ejemplo 25 MB, y reducimos el vídeo para que quepa.',
      keywords: [
        'reducir video a mb exactos',
        'video a un tamaño concreto',
        'comprimir video a 50 mb',
        'ajustar peso de video',
      ],
    },
    'compress-video-to-10mb': {
      name: 'Comprimir vídeo a 10 MB',
      summary: 'Reduce un vídeo a menos de 10 MB para enviarlo por chat o foros.',
      keywords: ['video menos de 10mb', 'reducir video a 10 mb', 'video para discord', 'bajar video a 10mb'],
    },
    'compress-video-to-25mb': {
      name: 'Comprimir vídeo a 25 MB',
      summary: 'Reduce un vídeo a menos de 25 MB para que quepa en un correo.',
      keywords: [
        'video menos de 25mb',
        'reducir video a 25 mb',
        'enviar video por gmail',
        'video para correo',
      ],
    },
    'trim-video': {
      name: 'Recortar vídeo',
      summary: 'Corta el principio y el final de un vídeo, sin perder calidad cuando se puede.',
      keywords: [
        'cortar video',
        'recortador de video',
        'cortar video online',
        'editar duración de video',
        'cortar clip de video',
      ],
    },
    'video-to-gif': {
      name: 'Vídeo a GIF',
      summary: 'Convierte un clip en un GIF animado. Elige inicio, duración, velocidad y tamaño.',
      keywords: ['convertir video a gif', 'hacer gif', 'crear gif animado', 'pasar video a gif'],
    },
    'mp4-to-gif': {
      name: 'MP4 a GIF',
      summary: 'Convierte un vídeo MP4 en un GIF animado en el navegador.',
      keywords: ['convertir mp4 a gif', 'pasar mp4 a gif', 'crear gif desde mp4', 'mp4 a gif online'],
    },
    'mov-to-gif': {
      name: 'MOV a GIF',
      summary: 'Convierte un clip MOV de iPhone en un GIF animado.',
      keywords: ['convertir mov a gif', 'video de iphone a gif', 'pasar mov a gif', 'mov a gif online'],
    },
    'webm-to-gif': {
      name: 'WebM a GIF',
      summary: 'Convierte un vídeo WebM o una grabación de pantalla en un GIF animado.',
      keywords: [
        'convertir webm a gif',
        'pasar webm a gif',
        'webm a gif online',
        'grabación de pantalla a gif',
      ],
    },
    'audio-trimmer': {
      name: 'Cortar audio',
      summary: 'Corta un sonido sobre su onda y añade fundido de entrada y salida. No se sube nada.',
      keywords: [
        'recortar audio',
        'cortador de mp3',
        'cortar canción online',
        'crear tono de llamada',
        'editor de audio online',
      ],
    },
    'audio-fade': {
      name: 'Fundido de audio',
      summary: 'Haz que un sonido empiece y termine con fundido, con una onda como guía.',
      keywords: [
        'fade out audio',
        'fade in música',
        'fundido de entrada y salida',
        'bajar volumen al final de canción',
      ],
    },
    'speech-to-text': {
      name: 'Voz a texto',
      summary: 'Convierte clases, notas de voz y vídeos en texto con marcas de tiempo, en tu dispositivo.',
      keywords: [
        'transcribir audio',
        'audio a texto',
        'vídeo a texto',
        'transcripción de clase',
        'subtítulos',
      ],
    },
    'voice-recorder': {
      name: 'Grabadora de voz',
      summary: 'Graba tu voz con el micrófono y descárgala. No se sube nada.',
      keywords: [
        'grabar audio online',
        'grabadora de audio',
        'grabar voz con el micrófono',
        'grabadora de sonido online',
      ],
    },
    'screen-recorder': {
      name: 'Grabar pantalla',
      summary: 'Graba tu pantalla, una ventana o una pestaña, con sonido si quieres.',
      keywords: [
        'grabador de pantalla',
        'grabar pantalla online',
        'capturar pantalla en video',
        'grabar pestaña del navegador',
      ],
    },
    'webcam-recorder': {
      name: 'Grabar con la webcam',
      summary: 'Graba un vídeo con tu cámara y tu micrófono y descárgalo.',
      keywords: [
        'grabar con la cámara web',
        'grabador de webcam online',
        'grabar video con la cámara',
        'grabadora de video online',
      ],
    },

    'rotate-video': {
      name: 'Girar vídeo',
      summary: 'Gira un vídeo 90, 180 o 270 grados, o dale la vuelta, en el navegador.',
      keywords: [
        'rotar video',
        'arreglar video de lado',
        'voltear video',
        'efecto espejo en video',
        'girar mp4',
      ],
    },
    'crop-video': {
      name: 'Recortar formato de vídeo',
      summary: 'Recorta un vídeo a cuadrado, vertical 9:16, 16:9 o 4:5 para redes sociales.',
      keywords: [
        'recortar video',
        'video cuadrado',
        'video vertical 9:16',
        'recortar video para instagram',
        'cambiar formato de video',
      ],
    },
    'resize-video': {
      name: 'Cambiar resolución de vídeo',
      summary: 'Reduce un vídeo a 1080p, 720p o 480p para que el archivo pese menos.',
      keywords: [
        'reducir resolución de video',
        'redimensionar video',
        'bajar video a 720p',
        'cambiar tamaño de video',
        'video a 480p',
      ],
    },
    'change-video-speed': {
      name: 'Cambiar velocidad de vídeo',
      summary: 'Acelera o ralentiza un vídeo, desde la mitad de velocidad hasta 4x.',
      keywords: [
        'acelerar video',
        'ralentizar video',
        'video en cámara lenta',
        'cambiar velocidad de reproducción',
        'video más rápido',
      ],
    },
    'normalize-audio': {
      name: 'Normalizar audio',
      summary: 'Iguala el volumen de un sonido o vídeo para que el pico quede justo por debajo del máximo.',
      keywords: [
        'normalizador de audio',
        'subir volumen de audio',
        'igualar volumen',
        'normalizar volumen online',
      ],
    },
    'change-audio-volume': {
      name: 'Cambiar volumen de audio',
      summary: 'Sube o baja el volumen de un sonido o vídeo, del silencio al 300 %.',
      keywords: [
        'subir volumen de un video',
        'aumentar volumen de audio',
        'bajar volumen',
        'amplificador de volumen online',
      ],
    },
    'stereo-to-mono': {
      name: 'Estéreo a mono',
      summary: 'Mezcla un sonido estéreo en un solo canal.',
      keywords: ['convertir estéreo a mono', 'audio mono', 'unir canales de audio', 'pasar audio a mono'],
    },
    'video-to-images': {
      name: 'Vídeo a imágenes',
      summary: 'Guarda fotogramas de un vídeo como PNG, JPG o WebP: uno, varios o uno cada pocos segundos.',
      keywords: [
        'sacar fotogramas de un video',
        'extraer frames de video',
        'video a jpg',
        'captura de un video',
        'video a png',
      ],
    },

    // Convertir y archivar
    'zip-files': {
      name: 'Comprimir en ZIP',
      summary: 'Mete archivos y carpetas en un ZIP, directamente en el navegador.',
      keywords: ['crear zip', 'comprimir archivos', 'comprimir carpeta en zip', 'hacer un zip online'],
    },
    'unzip-files': {
      name: 'Descomprimir ZIP',
      summary: 'Abre un ZIP, mira lo que hay dentro y guarda solo los archivos que quieras.',
      keywords: [
        'abrir zip',
        'extraer zip online',
        'descomprimir archivos',
        'ver contenido de zip',
        'unzip online',
      ],
    },
    'gzip-compress': {
      name: 'Comprimir en Gzip',
      summary: 'Comprime cualquier archivo a .gz con el gzip integrado del navegador.',
      keywords: ['gzip online', 'comprimir a gz', 'crear archivo gz', 'comprimir archivo con gzip'],
    },
    'gunzip-file': {
      name: 'Abrir archivos .gz',
      summary: 'Descomprime archivos .gz en el navegador.',
      keywords: ['descomprimir gz', 'abrir gz online', 'gunzip online', 'extraer archivo gz', 'gz a archivo'],
    },

    // Escritura
    'word-counter': {
      name: 'Contador de palabras',
      summary: 'Cuenta palabras, caracteres, frases y tiempo de lectura mientras escribes.',
      keywords: [
        'contar palabras',
        'contador de palabras online',
        'cuántas palabras tiene mi texto',
        'contador de párrafos',
      ],
    },
    'character-counter': {
      name: 'Contador de caracteres',
      summary: 'Cuenta caracteres con y sin espacios y comprueba los límites de cada plataforma.',
      keywords: [
        'contar caracteres',
        'contador de letras',
        'límite de caracteres twitter',
        'caracteres de un sms',
        'contar caracteres con espacios',
      ],
    },
    'readability-score': {
      name: 'Legibilidad del texto',
      summary: 'Índice de legibilidad Flesch, nivel de lectura y avisos de voz pasiva para tu texto.',
      keywords: [
        'índice de legibilidad',
        'legibilidad flesch',
        'nivel de lectura de un texto',
        'analizar claridad del texto',
      ],
    },
    'keyword-density-checker': {
      name: 'Densidad de palabras clave',
      summary: 'Mira qué palabras y frases se repiten más en tu texto y cuántas veces.',
      keywords: [
        'contador de palabras clave',
        'frecuencia de palabras',
        'palabras más repetidas',
        'densidad de keywords seo',
      ],
    },
    'reading-time-calculator': {
      name: 'Calculadora de tiempo de lectura',
      summary: 'Cuánto tarda en leerse tu texto en silencio y en voz alta.',
      keywords: [
        'tiempo de lectura de un texto',
        'cuánto dura un discurso',
        'minutos de lectura',
        'tiempo para leer en voz alta',
      ],
    },
    'case-converter': {
      name: 'Convertir mayúsculas y minúsculas',
      summary: 'MAYÚSCULAS, minúsculas, Título, frase, camelCase, snake_case y más en un solo sitio.',
      keywords: [
        'cambiar mayúsculas a minúsculas',
        'convertidor de texto',
        'poner en mayúsculas',
        'capitalizar texto',
      ],
    },
    'uppercase-converter': {
      name: 'Texto a mayúsculas',
      summary: 'Convierte cualquier texto en MAYÚSCULAS.',
      keywords: [
        'pasar a mayúsculas',
        'convertir a mayúsculas',
        'todo en mayúsculas',
        'letras mayúsculas online',
      ],
    },
    'lowercase-converter': {
      name: 'Texto a minúsculas',
      summary: 'Convierte cualquier texto en minúsculas.',
      keywords: ['pasar a minúsculas', 'convertir a minúsculas', 'todo en minúsculas', 'quitar mayúsculas'],
    },
    'title-case-converter': {
      name: 'Convertir a formato título',
      summary: 'Pon en mayúscula las palabras de un título como piden las guías de estilo.',
      keywords: [
        'capitalizar título',
        'primera letra en mayúscula',
        'poner mayúscula en cada palabra',
        'formato título',
      ],
    },
    'sentence-case-converter': {
      name: 'Convertir a mayúscula de frase',
      summary: 'Arregla un texto para que solo la primera palabra de cada frase lleve mayúscula.',
      keywords: [
        'arreglar texto en mayúsculas',
        'mayúscula solo al inicio de frase',
        'quitar bloq mayús',
        'capitalizar frases',
      ],
    },
    'camel-case-converter': {
      name: 'Convertidor camelCase',
      summary: 'Convierte palabras o identificadores a camelCase.',
      keywords: [
        'texto a camelcase',
        'pascal case',
        'nombre de variable camelcase',
        'convertir a camel case',
      ],
    },
    'snake-case-converter': {
      name: 'Convertidor snake_case',
      summary: 'Convierte palabras o identificadores a snake_case o CONSTANT_CASE.',
      keywords: ['texto a snake case', 'guion bajo en texto', 'convertir a snake_case', 'constant case'],
    },
    'kebab-case-converter': {
      name: 'Convertidor kebab-case',
      summary: 'Convierte palabras o identificadores a kebab-case.',
      keywords: ['texto a kebab case', 'guiones en texto', 'convertir a kebab-case', 'dash case'],
    },
    'text-diff-checker': {
      name: 'Comparar textos',
      summary: 'Compara dos textos lado a lado y mira cada línea añadida y eliminada.',
      keywords: [
        'diferencias entre dos textos',
        'comparador de textos online',
        'comparar documentos',
        'encontrar diferencias en textos',
      ],
    },
    'lorem-ipsum-generator': {
      name: 'Generador de Lorem Ipsum',
      summary: 'Crea párrafos, frases, palabras o listas de relleno en un clic.',
      keywords: [
        'texto de relleno',
        'lorem ipsum en español',
        'texto de ejemplo',
        'generar texto falso',
        'lipsum',
      ],
    },
    'markdown-editor': {
      name: 'Editor de Markdown',
      summary: 'Escribe en markdown con vista previa en directo y copia o descarga HTML limpio.',
      keywords: ['editor markdown online', 'vista previa de markdown', 'visor de markdown', 'escribir en md'],
    },
    'markdown-to-html': {
      name: 'Markdown a HTML',
      summary: 'Convierte markdown en HTML limpio y seguro que puedes pegar donde quieras.',
      keywords: ['convertir markdown a html', 'md a html', 'pasar markdown a html', 'markdown a html online'],
    },
    'markdown-toc-generator': {
      name: 'Índice de Markdown',
      summary: 'Crea un índice con enlaces a partir de los encabezados de tu markdown.',
      keywords: [
        'generar tabla de contenidos markdown',
        'toc markdown',
        'índice para readme',
        'tabla de contenido md',
      ],
    },
    'citation-generator': {
      name: 'Generador de citas',
      summary: 'Cita un libro, una web, un artículo o un vídeo en APA, MLA, Chicago o Harvard.',
      keywords: [
        'generador de bibliografía',
        'crear referencias bibliográficas',
        'citar fuentes',
        'hacer bibliografía online',
        'citar una página web',
      ],
    },
    'apa-citation-generator': {
      name: 'Generador de citas APA',
      summary: 'Crea referencias y citas en el texto en formato APA 7.ª edición.',
      keywords: ['citar en apa', 'normas apa 7', 'referencias apa online', 'generador de bibliografía apa'],
    },
    'mla-citation-generator': {
      name: 'Generador de citas MLA',
      summary: 'Crea entradas de obras citadas y citas en el texto en formato MLA 9.ª edición.',
      keywords: ['citar en mla', 'normas mla 9', 'referencias mla online', 'generador de bibliografía mla'],
    },
    'chicago-citation-generator': {
      name: 'Generador de citas Chicago',
      summary: 'Crea entradas de bibliografía y notas en formato Chicago 17.ª edición.',
      keywords: [
        'citar en estilo chicago',
        'normas chicago',
        'notas al pie chicago',
        'bibliografía chicago online',
      ],
    },
    'harvard-referencing-generator': {
      name: 'Generador de citas Harvard',
      summary: 'Crea referencias y citas en el texto en estilo Harvard.',
      keywords: ['citar en harvard', 'normas harvard', 'referencias harvard online', 'bibliografía harvard'],
    },
    'bibliography-manager': {
      name: 'Gestor de bibliografía',
      summary: 'Guarda citas en tu dispositivo, ordénalas y exporta BibTeX o RIS.',
      keywords: [
        'gestor de referencias',
        'exportar bibtex',
        'organizar bibliografía',
        'importar a zotero',
        'ris',
      ],
    },
    'remove-duplicate-lines': {
      name: 'Quitar líneas duplicadas',
      summary: 'Borra las líneas repetidas de una lista y deja la primera de cada una.',
      keywords: [
        'eliminar duplicados de una lista',
        'borrar líneas repetidas',
        'líneas únicas',
        'quitar repetidos de texto',
      ],
    },
    'sort-lines': {
      name: 'Ordenar líneas',
      summary: 'Ordena líneas de la A a la Z, por número o por longitud, de menor a mayor o al revés.',
      keywords: [
        'ordenar lista alfabéticamente',
        'ordenar texto por líneas',
        'ordenar en orden alfabético',
        'ordenar lista online',
      ],
    },
    'shuffle-lines': {
      name: 'Mezclar líneas',
      summary: 'Pon las líneas de una lista en orden aleatorio.',
      keywords: ['desordenar lista', 'orden aleatorio de lista', 'mezclar lista al azar', 'barajar líneas'],
    },
    'reverse-lines': {
      name: 'Invertir líneas',
      summary: 'Da la vuelta a una lista para que la última línea quede la primera.',
      keywords: [
        'invertir lista',
        'invertir orden de líneas',
        'dar la vuelta a una lista',
        'orden inverso de texto',
      ],
    },
    'remove-empty-lines': {
      name: 'Quitar líneas vacías',
      summary: 'Borra las líneas en blanco de cualquier texto.',
      keywords: [
        'eliminar líneas en blanco',
        'borrar saltos de línea vacíos',
        'quitar renglones vacíos',
        'quitar espacios entre líneas',
      ],
    },
    'add-line-numbers': {
      name: 'Numerar líneas',
      summary: 'Pon un número delante de cada línea de texto.',
      keywords: [
        'añadir números de línea',
        'enumerar líneas de texto',
        'poner número a cada línea',
        'lista numerada',
      ],
    },
    'find-and-replace': {
      name: 'Buscar y reemplazar',
      summary: 'Reemplaza texto en bloque, con expresiones regulares si quieres.',
      keywords: [
        'buscar y sustituir texto',
        'reemplazar texto online',
        'reemplazo masivo',
        'reemplazar con regex',
      ],
    },
    'text-cleaner': {
      name: 'Limpiar texto',
      summary: 'Quita espacios y líneas vacías de más, borra HTML y arregla las comillas curvas.',
      keywords: [
        'limpiar texto copiado',
        'quitar espacios dobles',
        'eliminar etiquetas html',
        'quitar formato de texto',
        'quitar espacios en blanco',
      ],
    },
    'email-extractor': {
      name: 'Extraer correos electrónicos',
      summary: 'Saca todas las direcciones de correo de cualquier texto.',
      keywords: [
        'extractor de emails',
        'sacar correos de un texto',
        'buscar direcciones de correo',
        'extraer emails de texto',
      ],
    },
    'url-extractor': {
      name: 'Extraer enlaces',
      summary: 'Saca todos los enlaces de cualquier texto.',
      keywords: [
        'extractor de urls',
        'sacar links de un texto',
        'extraer urls online',
        'buscar enlaces en texto',
      ],
    },
    'number-extractor': {
      name: 'Extraer números',
      summary: 'Saca todos los números de cualquier texto.',
      keywords: [
        'extractor de números',
        'sacar números de un texto',
        'buscar cifras en texto',
        'extraer números online',
      ],
    },
    'hashtag-extractor': {
      name: 'Extraer hashtags',
      summary: 'Saca todos los hashtags de cualquier texto.',
      keywords: [
        'extractor de hashtags',
        'sacar etiquetas de un texto',
        'copiar hashtags de un post',
        'buscar hashtags en texto',
      ],
    },
    'phone-number-extractor': {
      name: 'Extraer teléfonos',
      summary: 'Saca todos los números de teléfono de cualquier texto.',
      keywords: [
        'extractor de teléfonos',
        'sacar números de teléfono de un texto',
        'extraer celulares de texto',
        'buscar teléfonos en texto',
      ],
    },
    'fancy-text-generator': {
      name: 'Generador de letras bonitas',
      summary: 'Cambia el estilo de tu texto con letras Unicode en negrita, cursiva o burbuja para tu bio.',
      keywords: [
        'letras bonitas para instagram',
        'fuentes para bio',
        'generador de fuentes',
        'letras estéticas',
        'texto con estilo copiar y pegar',
      ],
    },
    'bold-text-generator': {
      name: 'Texto en negrita',
      summary: 'Crea texto en negrita que puedes pegar en cualquier bio o publicación.',
      keywords: [
        'letra negrita para copiar',
        'negrita en instagram',
        'generador de negritas',
        'texto en negrita unicode',
      ],
    },
    'upside-down-text': {
      name: 'Texto al revés',
      summary: 'Pon tu texto cabeza abajo con caracteres Unicode.',
      keywords: ['letras al revés', 'texto invertido', 'voltear texto', 'escribir al revés online'],
    },
    'strikethrough-text-generator': {
      name: 'Texto tachado',
      summary: 'Tacha un texto con una línea que se ve en cualquier sitio.',
      keywords: [
        'tachar texto',
        'letra tachada para copiar',
        'generador de texto tachado',
        'texto con línea encima',
      ],
    },
    'slug-generator': {
      name: 'Generador de slug',
      summary: 'Convierte un título en un slug de URL limpio.',
      keywords: ['crear slug', 'url amigable', 'slugify', 'enlace permanente', 'url para seo'],
    },
    'number-to-words': {
      name: 'Número a letras',
      summary: 'Escribe cualquier número con palabras en inglés, con ordinales.',
      keywords: [
        'convertir número a texto',
        'escribir números con letras',
        'números en palabras en inglés',
        'número en letra',
      ],
    },
    'amount-in-words': {
      name: 'Cantidad en letras',
      summary: 'Escribe un importe de dinero con palabras, para cheques y facturas.',
      keywords: [
        'importe en letras',
        'convertir cantidad a letra',
        'monto en letras',
        'cheque en letras',
        'dinero a texto',
      ],
    },
    'text-summarizer': {
      name: 'Resumir texto',
      summary: 'Elige las frases clave de un texto largo, sin conexión y sin IA.',
      keywords: ['resumidor de textos', 'hacer un resumen online', 'resumen automático', 'acortar un texto'],
    },
    'spell-checker': {
      name: 'Corrector ortográfico y gramatical',
      summary: 'Encuentra faltas y errores simples de gramática sin enviar tu texto a ningún sitio.',
      keywords: [
        'corrector de ortografía online',
        'revisar ortografía',
        'corrector de textos',
        'comprobar gramática',
        'corregir faltas',
      ],
    },
    'text-to-handwriting': {
      name: 'Texto a letra manuscrita',
      summary: 'Convierte texto escrito en páginas de cuaderno a mano y guárdalas en PDF.',
      keywords: [
        'pasar texto a letra de mano',
        'generador de letra manuscrita',
        'hacer tareas a mano online',
        'escribir como a mano',
      ],
    },

    // Estudio
    'gpa-calculator': {
      name: 'Calculadora de nota media (GPA)',
      summary: 'Calcula tu GPA del semestre con créditos, en escala de 4.0, 5.0 o la del Reino Unido.',
      keywords: [
        'calcular promedio de notas',
        'calculadora de gpa',
        'promedio del semestre',
        'nota media de la carrera',
        'calcular promedio universitario',
      ],
    },
    'grade-calculator': {
      name: 'Calculadora de notas',
      summary: 'Calcula la nota de tu asignatura con tareas, pruebas y exámenes ponderados.',
      keywords: [
        'calcular nota final de asignatura',
        'media ponderada de notas',
        'calculadora de calificaciones',
        'calcular nota del curso',
      ],
    },
    'final-grade-calculator': {
      name: 'Calculadora de nota del examen final',
      summary: 'Mira qué nota necesitas en el examen final para llegar a tu objetivo.',
      keywords: [
        'cuánto necesito en el examen final',
        'nota mínima para aprobar',
        'calcular nota del final',
        'qué nota necesito para aprobar',
      ],
    },
    'cumulative-gpa-calculator': {
      name: 'Calculadora de GPA acumulado',
      summary: 'Combina tu GPA anterior con el de este periodo y obtén tu nuevo GPA acumulado.',
      keywords: [
        'cgpa',
        'gpa acumulado',
        'promedio acumulado',
        'calcular promedio total',
        'nota media acumulada',
      ],
    },
    'weighted-gpa-calculator': {
      name: 'Calculadora de GPA ponderado',
      summary: 'Cuenta tus clases honors y AP en una escala de 5.0.',
      keywords: ['gpa ponderado', 'gpa con clases ap', 'gpa honors', 'promedio ponderado escala 5.0'],
    },
    'percentage-to-gpa-converter': {
      name: 'Porcentaje a GPA',
      summary: 'Convierte una nota en porcentaje en letra y en puntos de GPA sobre 4.0.',
      keywords: [
        'convertir porcentaje a gpa',
        'de porcentaje a nota con letra',
        'equivalencia de notas gpa',
        'convertir nota a escala de 4',
      ],
    },
    'cgpa-to-percentage-calculator': {
      name: 'CGPA a porcentaje',
      summary: 'Convierte un CGPA sobre 10 en porcentaje y al revés.',
      keywords: [
        'convertir cgpa a porcentaje',
        'cgpa a nota sobre 100',
        'porcentaje a cgpa',
        'calcular porcentaje de cgpa',
      ],
    },
    flashcards: {
      name: 'Tarjetas de estudio',
      summary: 'Crea mazos y estudia con repetición espaciada. Tus tarjetas se quedan en tu dispositivo.',
      keywords: [
        'flashcards online',
        'repetición espaciada',
        'alternativa a anki',
        'tarjetas para memorizar',
        'fichas de estudio',
      ],
    },
    'words-to-pages-calculator': {
      name: 'Calculadora de palabras a páginas',
      summary: 'Cuántas páginas ocupa un número de palabras, según la fuente y el interlineado.',
      keywords: [
        'cuántas páginas son 1000 palabras',
        'palabras a páginas',
        'extensión de un ensayo',
        'calcular páginas de un trabajo',
      ],
    },
    'typing-speed-test': {
      name: 'Test de mecanografía',
      summary: 'Mide tu velocidad al teclear en palabras por minuto y tu precisión.',
      keywords: [
        'test de velocidad de escritura',
        'palabras por minuto',
        'prueba de mecanografía',
        'practicar mecanografía',
        'test wpm',
      ],
    },
    'resume-builder': {
      name: 'Creador de currículum (CV)',
      summary: 'Crea tu currículum con plantillas y vista previa en directo, y guárdalo en PDF.',
      keywords: [
        'hacer currículum online',
        'crear cv gratis',
        'plantilla de curriculum vitae',
        'generador de cv',
        'hoja de vida',
      ],
    },
    'latex-editor': {
      name: 'Editor de LaTeX',
      summary: 'Escribe LaTeX y genera PDFs reales en tu navegador, sin subir nada.',
      keywords: [
        'latex online',
        'alternativa a overleaf',
        'compilar latex',
        'editor latex',
        'xelatex',
        'beamer',
      ],
    },
    'latex-equation-editor': {
      name: 'Editor de ecuaciones LaTeX',
      summary: 'Escribe ecuaciones con vista previa en directo y exporta PNG o SVG.',
      keywords: [
        'escribir fórmulas matemáticas',
        'editor de latex online',
        'ecuaciones en latex',
        'katex',
        'fórmula a imagen',
      ],
    },
    'class-timetable-maker': {
      name: 'Creador de horario de clases',
      summary: 'Organiza tu horario semanal y expórtalo como imagen o PDF.',
      keywords: [
        'hacer horario de clases',
        'horario semanal escolar',
        'plantilla de horario',
        'organizador de clases',
      ],
    },
    'assignment-tracker': {
      name: 'Agenda de tareas y entregas',
      summary: 'Lleva el control de tareas y fechas de entrega en tu propio dispositivo.',
      keywords: [
        'planificador de tareas escolares',
        'organizar deberes',
        'agenda de estudiante',
        'control de fechas de entrega',
      ],
    },
    'cover-letter-builder': {
      name: 'Creador de carta de presentación',
      summary: 'Rellena una plantilla y guarda tu carta de presentación en PDF.',
      keywords: [
        'hacer carta de presentación',
        'carta de motivación',
        'plantilla de carta de presentación',
        'generador de carta de presentación',
      ],
    },
    'chemical-equation-balancer': {
      name: 'Balancear ecuaciones químicas',
      summary: 'Balancea ecuaciones químicas y calcula la masa molar.',
      keywords: [
        'igualar ecuaciones químicas',
        'calculadora de masa molar',
        'ajustar reacciones químicas',
        'estequiometría',
        'balanceo de ecuaciones',
      ],
    },
    'periodic-table': {
      name: 'Tabla periódica',
      summary: 'Una tabla periódica interactiva con los datos que buscan los estudiantes.',
      keywords: [
        'tabla periódica de los elementos',
        'masa atómica',
        'elementos químicos',
        'tabla periódica interactiva',
      ],
    },

    // Calculadoras
    'unit-converter': {
      name: 'Conversor de unidades',
      summary: 'Convierte longitud, peso, temperatura, área, volumen, velocidad, datos y más.',
      keywords: [
        'convertidor de unidades',
        'conversor de medidas',
        'sistema métrico a imperial',
        'convertir unidades online',
      ],
    },
    'length-converter': {
      name: 'Conversor de longitud',
      summary: 'Convierte entre metros, pies, pulgadas, millas, kilómetros y más.',
      keywords: [
        'convertir km a millas',
        'pies a metros',
        'cm a pulgadas',
        'conversor de distancia',
        'convertir medidas de longitud',
      ],
    },
    'weight-converter': {
      name: 'Conversor de peso',
      summary: 'Convierte entre kilogramos, libras, onzas, stone y toneladas.',
      keywords: ['convertir kg a libras', 'libras a kilos', 'conversor de masa', 'convertir onzas a gramos'],
    },
    'temperature-converter': {
      name: 'Conversor de temperatura',
      summary: 'Convierte entre grados Celsius, Fahrenheit, Kelvin y Rankine.',
      keywords: [
        'de celsius a fahrenheit',
        'de fahrenheit a celsius',
        'convertir grados',
        'kelvin a celsius',
      ],
    },
    'area-converter': {
      name: 'Conversor de área',
      summary: 'Convierte entre metros cuadrados, acres, hectáreas y pies cuadrados.',
      keywords: [
        'convertir pies cuadrados a metros cuadrados',
        'acres a hectáreas',
        'conversor de superficie',
        'convertir m2',
      ],
    },
    'volume-converter': {
      name: 'Conversor de volumen',
      summary: 'Convierte entre litros, galones, tazas, mililitros y más.',
      keywords: [
        'convertir tazas a ml',
        'galones a litros',
        'conversor de capacidad',
        'medidas de cocina',
        'litros a mililitros',
      ],
    },
    'speed-converter': {
      name: 'Conversor de velocidad',
      summary: 'Convierte entre km/h, mph, m/s, nudos y Mach.',
      keywords: ['km/h a mph', 'mph a km/h', 'convertir nudos a km/h', 'metros por segundo a km/h'],
    },
    'data-size-converter': {
      name: 'Conversor de tamaño de datos',
      summary: 'Convierte bits, bytes, KB, MB, GB, TB y los binarios KiB, MiB, GiB.',
      keywords: ['mb a gb', 'gb a mb', 'convertir bytes', 'conversor de almacenamiento', 'tamaño de archivo'],
    },
    'pressure-converter': {
      name: 'Conversor de presión',
      summary: 'Convierte entre pascales, bar, psi, atmósferas y mmHg.',
      keywords: ['psi a bar', 'bar a psi', 'convertir presión', 'atmósferas a pascales'],
    },
    'energy-converter': {
      name: 'Conversor de energía',
      summary: 'Convierte entre julios, calorías, kWh y BTU.',
      keywords: ['calorías a julios', 'kwh a julios', 'convertir energía', 'julios a calorías'],
    },
    'time-converter': {
      name: 'Conversor de unidades de tiempo',
      summary: 'Convierte entre segundos, minutos, horas, días, semanas y años.',
      keywords: ['horas a minutos', 'días a horas', 'convertir segundos', 'convertir tiempo'],
    },
    'angle-converter': {
      name: 'Conversor de ángulos',
      summary: 'Convierte entre grados, radianes, gradianes y vueltas.',
      keywords: [
        'grados a radianes',
        'radianes a grados',
        'convertir ángulos',
        'conversor de grados y radianes',
      ],
    },
    'power-converter': {
      name: 'Conversor de potencia',
      summary: 'Convierte entre vatios, kilovatios y caballos de fuerza.',
      keywords: ['cv a kw', 'kw a cv', 'caballos de fuerza a kilovatios', 'hp a kw', 'convertir potencia'],
    },
    'scientific-calculator': {
      name: 'Calculadora científica',
      summary: 'Trigonometría, logaritmos, potencias y memoria en una calculadora donde puedes teclear.',
      keywords: [
        'calculadora cientifica online',
        'calculadora de seno coseno tangente',
        'calculadora trigonométrica',
        'calculadora matemática',
      ],
    },
    'graphing-calculator': {
      name: 'Calculadora gráfica',
      summary: 'Dibuja funciones, añade deslizadores y lee valores en la gráfica.',
      keywords: [
        'graficar funciones',
        'graficadora online',
        'dibujar función',
        'graficar ecuaciones',
        'alternativa a desmos',
      ],
    },
    'percentage-calculator': {
      name: 'Calculadora de porcentajes',
      summary: 'X % de Y, qué porcentaje es, variación porcentual y más en una sola página.',
      keywords: [
        'calcular porcentaje',
        'sacar el porcentaje de un número',
        'qué porcentaje es',
        'regla de tres porcentaje',
        'calcular el tanto por ciento',
      ],
    },
    'percentage-change-calculator': {
      name: 'Calculadora de variación porcentual',
      summary: 'Calcula el aumento o la disminución porcentual de un número a otro.',
      keywords: [
        'variación porcentual',
        'porcentaje de aumento',
        'porcentaje de disminución',
        'cambio porcentual',
      ],
    },
    'percentage-increase-calculator': {
      name: 'Calculadora de aumento porcentual',
      summary: 'Suma un porcentaje a un número.',
      keywords: [
        'sumar porcentaje a un número',
        'aumentar un porcentaje',
        'añadir porcentaje',
        'incremento porcentual',
      ],
    },
    'percentage-decrease-calculator': {
      name: 'Calculadora de disminución porcentual',
      summary: 'Réstale un porcentaje a un número.',
      keywords: [
        'restar porcentaje a un número',
        'reducir un porcentaje',
        'quitar porcentaje',
        'descuento porcentual',
      ],
    },
    'percentage-difference-calculator': {
      name: 'Calculadora de diferencia porcentual',
      summary: 'Calcula en porcentaje cuánto se separan dos números.',
      keywords: [
        'diferencia porcentual entre dos números',
        'diferencia relativa',
        'porcentaje de diferencia',
        'calcular diferencia en porcentaje',
      ],
    },
    'age-calculator': {
      name: 'Calculadora de edad',
      summary: 'Tu edad exacta en años, meses y días, y cuánto falta para tu próximo cumpleaños.',
      keywords: [
        'calcular edad',
        'cuántos años tengo',
        'calcular edad por fecha de nacimiento',
        'cuenta atrás para cumpleaños',
      ],
    },
    'date-difference-calculator': {
      name: 'Calculadora de diferencia entre fechas',
      summary: 'Días, semanas, meses y años entre dos fechas.',
      keywords: [
        'días entre dos fechas',
        'calcular días entre fechas',
        'cuántos días faltan para',
        'calculadora de fechas',
      ],
    },
    'add-days-to-date': {
      name: 'Sumar días a una fecha',
      summary: 'Suma o resta días, semanas, meses o años a una fecha.',
      keywords: [
        'calcular fecha dentro de días',
        'qué fecha será dentro de 90 días',
        'restar días a una fecha',
        'calculadora de fechas',
      ],
    },
    'working-days-calculator': {
      name: 'Calculadora de días laborables',
      summary: 'Cuenta días hábiles entre fechas o suma días laborables, con festivos.',
      keywords: [
        'días hábiles entre fechas',
        'calcular días laborales',
        'días laborables',
        'sumar días hábiles a una fecha',
      ],
    },
    'week-number-calculator': {
      name: 'Calculadora de número de semana',
      summary: 'Encuentra el número de semana ISO y el día del año de cualquier fecha.',
      keywords: [
        'en qué semana estamos',
        'número de semana del año',
        'semana iso',
        'día del año',
        'calendario de semanas',
      ],
    },
    'bmi-calculator': {
      name: 'Calculadora de IMC',
      summary: 'Calcula tu índice de masa corporal y el rango de peso saludable para tu altura.',
      keywords: ['índice de masa corporal', 'calcular imc', 'peso ideal', 'calculadora de peso saludable'],
    },
    'loan-calculator': {
      name: 'Calculadora de préstamos',
      summary: 'Cuota mensual, intereses totales y tabla de amortización completa.',
      keywords: [
        'calcular cuota de préstamo',
        'simulador de préstamo',
        'tabla de amortización',
        'calculadora de crédito',
      ],
    },
    'emi-calculator': {
      name: 'Calculadora de cuota mensual (EMI)',
      summary: 'Calcula la cuota mensual de un préstamo y mira cómo se reparten los intereses.',
      keywords: [
        'calcular cuota mensual',
        'cuota de préstamo de coche',
        'calculadora emi',
        'cuota de crédito',
      ],
    },
    'mortgage-calculator': {
      name: 'Calculadora de hipoteca',
      summary: 'Cuota mensual de la hipoteca con impuestos, seguro y gastos.',
      keywords: [
        'simulador de hipoteca',
        'calcular cuota de hipoteca',
        'calculadora de crédito hipotecario',
        'cuánto pagaré de hipoteca',
      ],
    },
    'compound-interest-calculator': {
      name: 'Calculadora de interés compuesto',
      summary: 'Mira cómo crecen tus ahorros con intereses y aportaciones periódicas.',
      keywords: [
        'calcular interés compuesto',
        'simulador de ahorro',
        'crecimiento de una inversión',
        'calculadora de intereses',
      ],
    },
    'discount-calculator': {
      name: 'Calculadora de descuentos',
      summary: 'El precio final tras un descuento de rebajas, con impuestos si los necesitas.',
      keywords: [
        'calcular descuento',
        'precio con descuento',
        'calcular rebajas',
        'cuánto es el 20 de descuento',
      ],
    },
    'tip-calculator': {
      name: 'Calculadora de propina',
      summary: 'Calcula la propina y reparte la cuenta entre amigos.',
      keywords: [
        'calcular propina',
        'dividir la cuenta',
        'repartir cuenta entre amigos',
        'calculadora de gastos compartidos',
      ],
    },
    'salary-converter': {
      name: 'Conversor de sueldo por hora y anual',
      summary: 'Convierte el pago por hora en sueldo anual y al revés, con una estimación del neto.',
      keywords: [
        'de sueldo por hora a anual',
        'calcular sueldo anual',
        'salario por hora',
        'convertir sueldo mensual a hora',
      ],
    },
    'profit-margin-calculator': {
      name: 'Calculadora de margen de beneficio',
      summary: 'Beneficio, margen y recargo a partir del coste y del precio.',
      keywords: [
        'calcular margen de ganancia',
        'calculadora de margen comercial',
        'margen bruto',
        'precio de venta con margen',
      ],
    },
    'break-even-calculator': {
      name: 'Calculadora de punto de equilibrio',
      summary: 'Cuántas unidades tienes que vender para cubrir tus costes.',
      keywords: [
        'punto de equilibrio',
        'calcular punto muerto',
        'umbral de rentabilidad',
        'unidades para cubrir costes',
      ],
    },
    'roi-calculator': {
      name: 'Calculadora de ROI',
      summary: 'El retorno de la inversión en porcentaje.',
      keywords: ['calcular roi', 'retorno de inversión', 'rentabilidad de una inversión', 'fórmula del roi'],
    },
    'fraction-calculator': {
      name: 'Calculadora de fracciones',
      summary: 'Suma, resta, multiplica y divide fracciones y números mixtos.',
      keywords: [
        'simplificar fracciones',
        'sumar fracciones',
        'números mixtos',
        'fracción a decimal',
        'operaciones con fracciones',
      ],
    },
    'quadratic-equation-solver': {
      name: 'Resolver ecuación de segundo grado',
      summary: 'Resuelve ax² + bx + c = 0 paso a paso, con raíces complejas.',
      keywords: [
        'ecuación cuadrática',
        'fórmula general',
        'discriminante',
        'calculadora de raíces',
        'vértice de la parábola',
      ],
    },
    'linear-equation-solver': {
      name: 'Resolver sistemas de ecuaciones',
      summary: 'Resuelve sistemas de ecuaciones lineales con 2 a 6 incógnitas.',
      keywords: [
        'sistema de ecuaciones online',
        'resolver ecuaciones lineales',
        'ecuaciones simultáneas',
        'calculadora de sistemas',
      ],
    },
    'matrix-calculator': {
      name: 'Calculadora de matrices',
      summary: 'Suma, multiplica, traspone, invierte y calcula determinantes de matrices.',
      keywords: [
        'determinante de una matriz',
        'matriz inversa',
        'multiplicación de matrices',
        'matriz transpuesta',
        'operaciones con matrices',
      ],
    },
    'permutation-combination-calculator': {
      name: 'Calculadora de permutaciones y combinaciones',
      summary: 'nPr, nCr y factoriales, exactos con cualquier tamaño.',
      keywords: [
        'calculadora de combinaciones',
        'calcular permutaciones',
        'calculadora de factorial',
        'ncr y npr',
        'combinatoria',
      ],
    },
    'prime-factorization-calculator': {
      name: 'Descomposición en factores primos',
      summary: 'Descompón un número en factores primos y comprueba si es primo.',
      keywords: [
        'factorizar un número',
        'es primo',
        'calculadora de números primos',
        'factores primos online',
      ],
    },
    'statistics-calculator': {
      name: 'Calculadora de estadística',
      summary: 'Media, mediana, moda, cuartiles y desviación típica de cualquier conjunto de datos.',
      keywords: [
        'estadística descriptiva',
        'calcular media',
        'calcular mediana',
        'calcular moda',
        'calculadora de rango',
      ],
    },
    'standard-deviation-calculator': {
      name: 'Calculadora de desviación estándar',
      summary: 'Desviación estándar y varianza muestral y poblacional, con el desarrollo.',
      keywords: [
        'calcular desviación típica',
        'calculadora de varianza',
        'desviación estándar muestral',
        'desviación estándar poblacional',
      ],
    },
    'number-base-converter': {
      name: 'Conversor de bases numéricas',
      summary: 'Convierte entre binario, octal, decimal, hexadecimal y cualquier base hasta 36.',
      keywords: [
        'binario a decimal',
        'hexadecimal a decimal',
        'decimal a binario',
        'cambio de base numérica',
      ],
    },
    'currency-converter': {
      name: 'Conversor de divisas',
      summary: 'Convierte dinero con el tipo de cambio diario, guardado para usarlo sin conexión.',
      keywords: [
        'convertir moneda',
        'tipo de cambio',
        'cambio de divisas',
        'convertidor de monedas',
        'euros a dólares',
      ],
    },

    // Desarrollo y datos
    'json-formatter': {
      name: 'Formateador de JSON',
      summary: 'Da formato a JSON y muestra la línea y la columna exactas de cada error.',
      keywords: ['formatear json', 'embellecer json', 'json online', 'visor de json', 'indentar json'],
    },
    'json-validator': {
      name: 'Validador de JSON',
      summary: 'Comprueba un JSON y mira dónde falla exactamente, explicado en claro.',
      keywords: ['validar json online', 'comprobar json', 'error de sintaxis en json', 'revisar json'],
    },
    'json-minifier': {
      name: 'Minificador de JSON',
      summary: 'Quita los espacios de un JSON para dejarlo lo más pequeño posible.',
      keywords: ['minificar json', 'comprimir json', 'json en una línea', 'reducir json'],
    },
    'json-to-csv': {
      name: 'JSON a CSV',
      summary: 'Convierte una lista JSON en un CSV que se abre en Excel o Sheets.',
      keywords: ['convertir json a csv', 'json a excel', 'pasar json a csv', 'json a hoja de cálculo'],
    },
    'csv-to-json': {
      name: 'CSV a JSON',
      summary: 'Convierte filas CSV en una lista JSON, detectando el separador solo.',
      keywords: [
        'convertir csv a json',
        'excel a json',
        'pasar csv a json',
        'csv a json online',
        'tsv a json',
      ],
    },
    'json-to-yaml': {
      name: 'JSON a YAML',
      summary: 'Convierte JSON en YAML limpio con un clic.',
      keywords: ['convertir json a yaml', 'json a yml', 'pasar json a yaml', 'json a yaml online'],
    },
    'yaml-to-json': {
      name: 'YAML a JSON',
      summary: 'Convierte YAML (también de varios documentos) en JSON con formato.',
      keywords: ['convertir yaml a json', 'yml a json', 'pasar yaml a json', 'yaml a json online'],
    },
    'json-to-typescript': {
      name: 'JSON a TypeScript',
      summary: 'Genera tipos de TypeScript a partir de un ejemplo de JSON.',
      keywords: [
        'json a interface typescript',
        'generar tipos desde json',
        'convertir json a ts',
        'json a tipos',
      ],
    },
    'json-sort-keys': {
      name: 'Ordenar claves de JSON',
      summary: 'Ordena alfabéticamente todas las claves de un archivo JSON.',
      keywords: [
        'ordenar json',
        'ordenar json alfabéticamente',
        'ordenar propiedades de json',
        'claves de json en orden',
      ],
    },
    'base64-encode': {
      name: 'Codificar en Base64',
      summary: 'Codifica texto o cualquier archivo en Base64, estándar o apto para URL.',
      keywords: ['convertir a base64', 'texto a base64', 'imagen a base64', 'codificador base64', 'data uri'],
    },
    'base64-decode': {
      name: 'Decodificar Base64',
      summary: 'Decodifica Base64 a texto o descárgalo como archivo.',
      keywords: [
        'base64 a texto',
        'descifrar base64',
        'decodificador base64',
        'base64 a archivo',
        'decodificar base64 online',
      ],
    },
    'url-encode': {
      name: 'Codificar URL',
      summary: 'Codifica el texto con porcentajes para que sea seguro dentro de un enlace.',
      keywords: ['codificar url online', 'urlencode', 'codificación porcentual', 'escapar caracteres en url'],
    },
    'url-decode': {
      name: 'Decodificar URL',
      summary: 'Decodifica %20 y otros textos codificados con porcentajes.',
      keywords: ['decodificar url online', 'urldecode', 'quitar %20 de una url', 'descodificar url'],
    },
    'html-entities-encoder': {
      name: 'Codificar entidades HTML',
      summary: 'Escapa < > & y comillas para que el texto sea seguro dentro de HTML.',
      keywords: ['escapar html', 'convertir a entidades html', 'html escape', 'caracteres especiales html'],
    },
    'html-entities-decoder': {
      name: 'Decodificar entidades HTML',
      summary: 'Convierte &amp; &lt; &#39; y otras entidades otra vez en texto.',
      keywords: [
        'decodificar entidades html',
        'html unescape',
        'quitar entidades html',
        'entidades html a texto',
      ],
    },
    'jwt-decoder': {
      name: 'Decodificador de JWT',
      summary: 'Lee la cabecera y el contenido de un JSON Web Token sin enviarlo a ningún sitio.',
      keywords: [
        'decodificar jwt',
        'leer token jwt',
        'jwt online',
        'ver claims de un token',
        'descifrar token',
      ],
    },
    'hash-generator': {
      name: 'Generador de hash',
      summary: 'Hashes MD5, SHA-1, SHA-256, SHA-512, SHA-3 y BLAKE3 de cualquier texto.',
      keywords: [
        'calcular hash online',
        'generar sha256',
        'generar md5',
        'suma de verificación',
        'checksum online',
      ],
    },
    'md5-hash-generator': {
      name: 'Generador de hash MD5',
      summary: 'Obtén el hash MD5 de un texto o de un archivo.',
      keywords: ['calcular md5', 'md5 online', 'checksum md5', 'generar md5 de un archivo'],
    },
    'sha256-hash-generator': {
      name: 'Generador de hash SHA-256',
      summary: 'Obtén el hash SHA-256 de un texto o de un archivo.',
      keywords: ['calcular sha256', 'sha256 online', 'checksum sha-256', 'generar sha256 de un archivo'],
    },
    'hmac-generator': {
      name: 'Generador de HMAC',
      summary: 'Firma un mensaje con una clave secreta usando HMAC-SHA256 y otros.',
      keywords: ['calcular hmac online', 'hmac sha256', 'firma hmac', 'hash con clave secreta'],
    },
    'file-checksum': {
      name: 'Verificar checksum de archivos',
      summary: 'Calcula y comprueba el hash de cualquier archivo, aunque pese varios gigas.',
      keywords: [
        'hash de un archivo',
        'comprobar descarga',
        'verificar integridad de archivo',
        'sha256 de un archivo',
        'md5 de un archivo',
      ],
    },
    'uuid-generator': {
      name: 'Generador de UUID',
      summary: 'Genera UUID v4 y v7, uno o miles de una vez.',
      keywords: ['generar uuid online', 'guid', 'uuid v4', 'uuid v7', 'generar uuid en masa'],
    },
    'nanoid-generator': {
      name: 'Generador de NanoID',
      summary: 'Genera identificadores aleatorios cortos y seguros para URL, con tu longitud y alfabeto.',
      keywords: ['nano id online', 'generar id corto', 'cadena aleatoria', 'generar id aleatorio'],
    },
    'ulid-generator': {
      name: 'Generador de ULID',
      summary: 'Genera ULID ordenables y lee la hora que llevan dentro.',
      keywords: ['generar ulid online', 'id ordenable', 'ulid a fecha', 'identificador ulid'],
    },
    'unix-timestamp-converter': {
      name: 'Conversor de timestamp Unix',
      summary: 'Convierte la hora Unix en fecha y al revés, en cualquier zona horaria.',
      keywords: [
        'convertir epoch a fecha',
        'timestamp a fecha',
        'fecha a timestamp',
        'hora unix online',
        'epoch converter',
      ],
    },
    'regex-tester': {
      name: 'Probador de regex',
      summary: 'Prueba expresiones regulares en directo, con grupos, explicaciones y reemplazo.',
      keywords: [
        'probar expresiones regulares',
        'regex online',
        'tester de regex',
        'explicar expresión regular',
        'regexp',
      ],
    },
    'api-tester': {
      name: 'Probador de API',
      summary: 'Envía peticiones HTTP y lee la respuesta: parámetros, cabeceras, cuerpo, auth y cURL.',
      keywords: [
        'probar api online',
        'cliente rest',
        'cliente http',
        'enviar petición http',
        'probar endpoint',
      ],
    },
    'cron-expression-explainer': {
      name: 'Explicador de expresiones cron',
      summary: 'Explica una programación cron con palabras y lista sus próximas ejecuciones.',
      keywords: [
        'interpretar expresión cron',
        'cron online',
        'generador de cron',
        'crontab explicado',
        'cuándo se ejecuta un cron',
      ],
    },
    'xml-formatter': {
      name: 'Formateador de XML',
      summary: 'Da formato y valida XML.',
      keywords: ['formatear xml', 'validar xml online', 'embellecer xml', 'xml bonito'],
    },
    'sql-formatter': {
      name: 'Formateador de SQL',
      summary: 'Da formato y minifica consultas SQL.',
      keywords: ['formatear sql', 'embellecer sql', 'sql online', 'ordenar consulta sql'],
    },
    'code-beautifier': {
      name: 'Formateador de HTML, CSS y JS',
      summary: 'Da formato y minifica HTML, CSS y JavaScript.',
      keywords: [
        'formatear html',
        'formatear css',
        'minificar javascript',
        'embellecer código',
        'minificador de código online',
      ],
    },
    'csv-viewer': {
      name: 'Visor y editor de CSV',
      summary: 'Abre, ordena, filtra y edita archivos CSV.',
      keywords: ['abrir csv online', 'editor de csv', 'ver archivo csv', 'limpiar csv', 'editar csv online'],
    },
    'csv-charts': {
      name: 'Gráficos desde CSV',
      summary: 'Crea un gráfico rápido a partir de un archivo CSV.',
      keywords: ['gráfico desde csv', 'graficar csv', 'csv a gráfico', 'hacer gráfica con datos csv'],
    },
    'mock-data-generator': {
      name: 'Generador de datos de prueba',
      summary: 'Genera nombres, direcciones y filas falsas en JSON o CSV.',
      keywords: [
        'datos falsos',
        'generar datos de ejemplo',
        'datos de prueba online',
        'faker',
        'generador de datos ficticios',
      ],
    },
    'http-status-codes': {
      name: 'Códigos de estado HTTP',
      summary: 'Referencia con buscador de todos los códigos de estado HTTP.',
      keywords: [
        'códigos http',
        'error 404',
        'error 500',
        'significado de códigos de error http',
        'lista de códigos http',
      ],
    },
    'curl-to-code': {
      name: 'Convertir cURL a código',
      summary: 'Convierte un comando cURL a fetch, axios o Python.',
      keywords: ['curl a fetch', 'curl a python', 'curl a axios', 'traducir curl a código', 'convertir curl'],
    },

    // Color y diseño
    'color-picker': {
      name: 'Selector y conversor de color',
      summary: 'Elige un color y obtén HEX, RGB, HSL, OKLCH y más.',
      keywords: [
        'selector de color',
        'conversor de colores',
        'cuentagotas de color',
        'código de color hex',
        'paleta de colores online',
      ],
    },
    'hex-to-rgb': {
      name: 'HEX a RGB',
      summary: 'Convierte un código de color HEX en RGB.',
      keywords: ['convertir hex a rgb', 'código hexadecimal a rgb', 'color hex a rgb', 'hex a rgb online'],
    },
    'rgb-to-hex': {
      name: 'RGB a HEX',
      summary: 'Convierte valores RGB en un código de color HEX.',
      keywords: ['convertir rgb a hex', 'rgb a hexadecimal', 'código hex de un color', 'rgb a hex online'],
    },
    'hex-to-hsl': {
      name: 'HEX a HSL',
      summary: 'Convierte un código de color HEX en HSL.',
      keywords: ['convertir hex a hsl', 'color hex a hsl', 'hsl desde hex', 'hex a hsl online'],
    },
    'oklch-converter': {
      name: 'Conversor de color OKLCH',
      summary: 'Convierte cualquier color a OKLCH, OKLAB y LCH.',
      keywords: ['convertir color a oklch', 'hex a oklch', 'oklab', 'color css oklch', 'rgb a oklch'],
    },
    'palette-generator': {
      name: 'Generador de paletas de color',
      summary: 'Crea paletas de colores que combinan a partir de un solo color.',
      keywords: [
        'paleta de colores',
        'combinar colores',
        'colores complementarios',
        'armonía de colores',
        'esquema de color',
      ],
    },
    'color-palette-from-image': {
      name: 'Paleta de colores desde una imagen',
      summary: 'Extrae los colores principales de cualquier foto.',
      keywords: [
        'sacar colores de una imagen',
        'extraer paleta de una foto',
        'color dominante de una imagen',
        'colores de una foto',
      ],
    },
    'gradient-generator': {
      name: 'Generador de degradados CSS',
      summary: 'Diseña degradados lineales, radiales y cónicos y copia el CSS.',
      keywords: [
        'degradado css',
        'crear gradiente css',
        'generador de gradientes',
        'fondo degradado',
        'linear gradient css',
      ],
    },
    'contrast-checker': {
      name: 'Comprobador de contraste',
      summary: 'Comprueba el color del texto y del fondo según WCAG AA y AAA.',
      keywords: [
        'contraste de colores',
        'contraste wcag',
        'accesibilidad de color',
        'comprobar contraste de texto',
      ],
    },
    'color-shades-generator': {
      name: 'Generador de tonos de color',
      summary: 'Crea una escala de tonos del 50 al 950 a partir de cualquier color.',
      keywords: [
        'tonos de un color',
        'escala de colores tailwind',
        'tintes y sombras',
        'variaciones de un color',
      ],
    },
    'random-color-generator': {
      name: 'Generador de color aleatorio',
      summary: 'Genera colores aleatorios que combinan bien.',
      keywords: ['color al azar', 'hex aleatorio', 'elegir un color aleatorio', 'colores aleatorios'],
    },
    'box-shadow-generator': {
      name: 'Generador de box-shadow CSS',
      summary: 'Crea sombras suaves en capas y copia el CSS.',
      keywords: ['sombra css', 'generador de sombras', 'box shadow online', 'sombras en capas css'],
    },
    'glassmorphism-generator': {
      name: 'Generador de glassmorphism CSS',
      summary: 'Crea efectos de cristal esmerilado con desenfoque del fondo.',
      keywords: ['efecto cristal css', 'glassmorphism', 'backdrop filter css', 'cristal esmerilado css'],
    },
    'px-to-rem': {
      name: 'Conversor de PX a REM',
      summary: 'Convierte píxeles en rem y rem en píxeles.',
      keywords: ['pasar px a rem', 'rem a px', 'convertir píxeles a rem', 'unidades css', 'calculadora rem'],
    },
    'type-scale-calculator': {
      name: 'Calculadora de escala tipográfica',
      summary: 'Genera una escala modular de tamaños de fuente a partir de un tamaño base y una razón.',
      keywords: [
        'escala modular tipografía',
        'tamaños de fuente',
        'escala tipográfica css',
        'jerarquía de tamaños de texto',
      ],
    },

    // QR y generadores
    'qr-code-generator': {
      name: 'Generador de códigos QR',
      summary: 'Crea códigos QR para enlaces, texto, Wi-Fi, contactos y más. Descárgalos en SVG.',
      keywords: [
        'crear código qr',
        'hacer un qr',
        'generador de qr gratis',
        'qr online',
        'código qr personalizado',
      ],
    },
    'url-qr-code': {
      name: 'QR para enlace web',
      summary: 'Convierte cualquier dirección web en un código QR.',
      keywords: ['qr de un link', 'qr para página web', 'crear qr de una url', 'código qr de enlace'],
    },
    'wifi-qr-code': {
      name: 'QR para Wi-Fi',
      summary: 'Haz que tus invitados se conecten al Wi-Fi escaneando un código QR.',
      keywords: ['qr de wifi', 'compartir wifi con qr', 'código qr para red wifi', 'crear qr de wifi'],
    },
    'vcard-qr-code': {
      name: 'QR para vCard',
      summary: 'Comparte tus datos de contacto con un código QR.',
      keywords: [
        'qr de contacto',
        'qr para tarjeta de visita',
        'código qr vcard',
        'compartir contacto por qr',
      ],
    },
    'email-qr-code': {
      name: 'QR para correo electrónico',
      summary: 'Crea un código QR que abre un correo listo para enviar.',
      keywords: ['qr de email', 'código qr mailto', 'qr para enviar correo', 'crear qr de correo'],
    },
    'sms-qr-code': {
      name: 'QR para SMS',
      summary: 'Crea un código QR que abre un mensaje de texto.',
      keywords: ['qr de mensaje de texto', 'código qr sms', 'qr para enviar sms', 'crear qr de sms'],
    },
    'qr-code-scanner': {
      name: 'Lector de códigos QR',
      summary: 'Escanea un código QR con la cámara o desde una imagen.',
      keywords: ['escanear qr online', 'leer código qr', 'lector qr desde imagen', 'escáner de qr'],
    },
    'invoice-generator': {
      name: 'Generador de facturas',
      summary: 'Crea una factura detallada con impuestos y descuentos, guardada solo en tu dispositivo.',
      keywords: [
        'hacer una factura',
        'crear factura gratis',
        'plantilla de factura',
        'facturador online',
        'modelo de factura',
      ],
    },
    'receipt-generator': {
      name: 'Generador de recibos',
      summary: 'Crea un recibo sencillo.',
      keywords: ['hacer un recibo', 'crear recibo online', 'plantilla de recibo', 'recibo de pago'],
    },
    'wheel-spinner': {
      name: 'Ruleta de nombres',
      summary: 'Gira una ruleta de nombres u opciones y obtén un ganador al azar y justo.',
      keywords: [
        'ruleta aleatoria',
        'ruleta de decisiones',
        'girar la ruleta',
        'ruleta para sorteos',
        'ruleta online',
      ],
    },
    'random-name-picker': {
      name: 'Elegir nombre al azar',
      summary: 'Elige uno o varios nombres al azar de una lista.',
      keywords: [
        'sorteo de nombres',
        'sortear entre participantes',
        'sorteo online',
        'elegir ganador al azar',
        'selector aleatorio',
      ],
    },
    'random-number-generator': {
      name: 'Generador de números aleatorios',
      summary: 'Números al azar en cualquier rango, con o sin repetidos.',
      keywords: [
        'número aleatorio',
        'generar números al azar',
        'sacar un número entre 1 y 100',
        'números para sorteo',
      ],
    },
    'dice-roller': {
      name: 'Lanzar dados',
      summary: 'Lanza d6, d20 o cualquier dado, como 3d8+2.',
      keywords: [
        'tirar dados online',
        'dado virtual',
        'dados de rol',
        'lanzador de dados d20',
        'simulador de dados',
      ],
    },
    'coin-flip': {
      name: 'Cara o cruz',
      summary: 'Lanza una moneda justa una o muchas veces.',
      keywords: ['lanzar una moneda', 'tirar moneda online', 'cara o sello', 'moneda al aire'],
    },
    'team-generator': {
      name: 'Generador de equipos al azar',
      summary: 'Divide una lista de nombres en equipos justos y aleatorios.',
      keywords: [
        'crear equipos aleatorios',
        'hacer grupos al azar',
        'dividir en equipos',
        'sorteo de equipos',
        'generador de grupos',
      ],
    },
    'utm-link-builder': {
      name: 'Creador de enlaces UTM',
      summary: 'Añade parámetros de seguimiento UTM a cualquier enlace.',
      keywords: ['generador de utm', 'crear url de campaña', 'enlace con utm', 'parámetros utm online'],
    },
    'tracking-link-cleaner': {
      name: 'Limpiador de enlaces de seguimiento',
      summary: 'Quita el seguimiento utm_, fbclid y gclid de los enlaces.',
      keywords: [
        'quitar utm de un enlace',
        'limpiar url',
        'eliminar parámetros de seguimiento',
        'quitar fbclid',
      ],
    },
    'calendar-event-generator': {
      name: 'Generador de eventos de calendario (ICS)',
      summary: 'Crea un archivo .ics que añade un evento a cualquier calendario.',
      keywords: [
        'crear archivo ics',
        'añadir evento al calendario',
        'archivo icalendar',
        'generar evento ics',
      ],
    },
    'barcode-generator': {
      name: 'Generador de códigos de barras',
      summary: 'Crea códigos de barras Code 128, EAN y UPC.',
      keywords: [
        'crear código de barras',
        'hacer código de barras online',
        'código ean',
        'código upc',
        'code128',
      ],
    },
    'signature-maker': {
      name: 'Creador de firmas',
      summary: 'Dibuja o escribe una firma y descárgala como PNG transparente.',
      keywords: [
        'hacer firma digital',
        'crear firma online',
        'generador de firmas',
        'firma manuscrita online',
        'firma electrónica png',
      ],
    },

    // Privacidad y seguridad
    'password-generator': {
      name: 'Generador de contraseñas',
      summary: 'Crea contraseñas aleatorias seguras con el generador aleatorio seguro del navegador.',
      keywords: [
        'crear contraseña segura',
        'contraseña aleatoria',
        'generar clave segura',
        'generador de claves',
      ],
    },
    'password-strength-checker': {
      name: 'Comprobador de seguridad de contraseñas',
      summary: 'Descubre cuánto aguantaría una contraseña, sin enviarla a ningún sitio.',
      keywords: [
        'probar contraseña',
        'qué tan segura es mi contraseña',
        'test de contraseña',
        'fortaleza de contraseña',
      ],
    },
    'passphrase-generator': {
      name: 'Generador de frases de contraseña',
      summary: 'Crea frases de contraseña fáciles de recordar con palabras al azar.',
      keywords: [
        'diceware',
        'contraseña con palabras',
        'contraseña fácil de recordar',
        'frase de paso aleatoria',
      ],
    },
    'api-key-generator': {
      name: 'Generador de claves API y secretos',
      summary: 'Genera tokens aleatorios en hexadecimal, Base64 o alfanuméricos.',
      keywords: [
        'generar api key',
        'generador de tokens',
        'clave secreta aleatoria',
        'token api online',
        'hex aleatorio',
      ],
    },
    'text-encryptor': {
      name: 'Cifrar y descifrar texto',
      summary: 'Cifra un mensaje con contraseña usando AES-256. No se envía nada por internet.',
      keywords: [
        'encriptar texto',
        'cifrado aes online',
        'desencriptar texto',
        'mensaje secreto con contraseña',
      ],
    },
    'file-encryptor': {
      name: 'Cifrar y descifrar archivos',
      summary: 'Bloquea cualquier archivo con contraseña y AES-256, directamente en el navegador.',
      keywords: [
        'encriptar archivo',
        'poner contraseña a un archivo',
        'desencriptar archivo',
        'cifrar archivos online',
      ],
    },
    'metadata-cleaner': {
      name: 'Limpiador de metadatos',
      summary: 'Quita los metadatos ocultos de imágenes, PDF y archivos de Office.',
      keywords: [
        'borrar metadatos',
        'eliminar metadatos de archivos',
        'limpiar datos ocultos',
        'quitar metadatos de word',
      ],
    },
    'browser-privacy-check': {
      name: 'Prueba de privacidad del navegador',
      summary: 'Mira qué datos tuyos revela tu navegador.',
      keywords: [
        'qué navegador uso',
        'huella digital del navegador',
        'test de privacidad',
        'qué información da mi navegador',
      ],
    },
    'network-proof-badge': {
      name: 'Prueba de red',
      summary: 'Prueba en directo de que no se sube nada mientras usas una herramienta.',
      keywords: [
        'sin subir archivos',
        'prueba de privacidad',
        'comprobar que no se sube nada',
        'herramientas sin subida',
      ],
    },

    // Tiempo y concentración
    'pomodoro-timer': {
      name: 'Temporizador Pomodoro',
      summary: 'Ciclos de concentración y descanso con un sonido al final de cada uno, en tu navegador.',
      keywords: [
        'técnica pomodoro',
        'pomodoro online',
        'temporizador para estudiar',
        'temporizador de 25 minutos',
        'cronómetro pomodoro',
      ],
    },
    'countdown-timer': {
      name: 'Cuenta atrás',
      summary: 'Cuenta atrás hasta una fecha y comparte el enlace con el nombre del evento.',
      keywords: [
        'cuenta regresiva a una fecha',
        'cuántos días faltan para',
        'cuenta atrás para evento',
        'cuenta atrás para navidad',
      ],
    },
    'online-timer': {
      name: 'Temporizador online',
      summary: 'Pon un temporizador de minutos u horas, con pausa y alarma.',
      keywords: [
        'temporizador',
        'timer online',
        'temporizador de cocina',
        'alarma con cuenta atrás',
        'poner un temporizador',
      ],
    },
    'world-clock': {
      name: 'Reloj mundial',
      summary: 'Mira la hora de cualquier ciudad a la vez, una al lado de otra.',
      keywords: [
        'hora en el mundo',
        'qué hora es en otra ciudad',
        'reloj de varias ciudades',
        'hora actual en el mundo',
      ],
    },
    'time-zone-converter': {
      name: 'Conversor de zonas horarias',
      summary: 'Convierte una hora de una zona a otra, con el cambio de horario de verano incluido.',
      keywords: [
        'cambiar hora entre países',
        'convertidor de husos horarios',
        'diferencia horaria',
        'convertir hora gmt',
        'zona horaria online',
      ],
    },
    'meeting-planner': {
      name: 'Planificador de reuniones',
      summary: 'Encuentra las horas que les van bien a todos entre zonas horarias.',
      keywords: [
        'mejor hora para una reunión',
        'horario común entre países',
        'coordinar reunión internacional',
        'horas que coinciden entre zonas',
      ],
    },
    stopwatch: {
      name: 'Cronómetro',
      summary: 'Un cronómetro con vueltas que sigue contando en segundo plano.',
      keywords: [
        'cronómetro online',
        'cronómetro con vueltas',
        'cronometro digital',
        'temporizador con parciales',
      ],
    },
    'scratchpad-notes': {
      name: 'Bloc de notas online',
      summary: 'Apunta notas que se guardan al escribir, con markdown. Nunca salen de tu dispositivo.',
      keywords: ['notas rápidas online', 'bloc de notas', 'libreta de notas', 'apuntes online'],
    },
    'todo-kanban-board': {
      name: 'Lista de tareas y tablero Kanban',
      summary: 'Mueve tareas entre columnas en un tablero que vive en tu dispositivo.',
      keywords: [
        'tablero kanban online',
        'lista de tareas',
        'organizador de tareas',
        'alternativa a trello',
        'to do list',
      ],
    },
    'ambient-sounds': {
      name: 'Sonidos para concentrarse',
      summary: 'Lluvia, ruido y ritmos binaurales para ayudarte a concentrarte.',
      keywords: [
        'ruido blanco',
        'sonido de lluvia para estudiar',
        'música para concentrarse',
        'ritmos binaurales',
      ],
    },
    'reverse-pdf-pages': {
      name: 'Invertir páginas de PDF',
      summary: 'Pon las páginas de un PDF en orden inverso, la última primero.',
      keywords: [
        'invertir orden pdf',
        'dar la vuelta a las páginas',
        'pdf al revés',
        'última página primero',
      ],
    },
    'n-up-pdf': {
      name: 'PDF varias páginas por hoja',
      summary: 'Imprime 2, 4, 6 o 9 páginas de PDF en una hoja para ahorrar papel.',
      keywords: ['varias páginas por hoja', 'pdf 4 por hoja', 'handout pdf', 'imprimir 2 páginas por hoja'],
    },
    'pdf-to-booklet': {
      name: 'PDF a folleto',
      summary: 'Reordena las páginas para que una impresión a doble cara se pliegue como folleto.',
      keywords: ['imprimir folleto pdf', 'cuadernillo pdf', 'imposición pdf', 'folleto a doble cara'],
    },
    'flatten-pdf': {
      name: 'Aplanar PDF',
      summary: 'Convierte los campos de formulario en contenido fijo para que nadie los edite.',
      keywords: [
        'aplanar formulario pdf',
        'bloquear campos pdf',
        'quitar campos rellenables',
        'pdf no editable',
      ],
    },
    'split-pdf-odd-even': {
      name: 'Dividir PDF en páginas pares e impares',
      summary: 'Guarda las páginas impares y las pares de un PDF en dos archivos.',
      keywords: ['páginas impares pdf', 'páginas pares pdf', 'extraer páginas impares', 'impresión dúplex'],
    },
    'bates-numbering-pdf': {
      name: 'Numeración Bates para PDF',
      summary: 'Estampa números de documento como DOC-000123 en cada página.',
      keywords: ['sello bates pdf', 'numerar documentos pdf', 'numeración legal', 'numerar anexos'],
    },
    'pdf-to-webp': {
      name: 'PDF a WebP',
      summary: 'Guarda cada página del PDF como una imagen WebP ligera, en un ZIP.',
      keywords: ['pdf a imagen', 'pdf a webp online', 'convertir pdf a webp'],
    },
    'compress-pdf-to-1mb': {
      name: 'Comprimir PDF a 1 MB',
      summary: 'Reduce un PDF hasta que quepa en 1 MB, para formularios y subidas.',
      keywords: ['pdf menos de 1mb', 'reducir pdf a 1 mb', 'límite de subida', 'tamaño para correo'],
    },
    'compress-pdf-to-200kb': {
      name: 'Comprimir PDF a 200 KB',
      summary: 'Reduce un PDF hasta que quepa en 200 KB, para límites de subida estrictos.',
      keywords: ['pdf menos de 200kb', 'reducir pdf a 200 kb', 'solicitud en línea'],
    },
  },
}
