import type { RegistryTranslation } from './types'

export const da: RegistryTranslation = {
  categories: {
    pdf: { name: 'PDF', blurb: 'Flet, del, komprimer og underskriv PDF' },
    image: { name: 'Billeder', blurb: 'Konvertér, komprimer, ændr størrelse på og ryd op i fotos' },
    media: { name: 'Video og lyd', blurb: 'Klip, konvertér og komprimer video og lyd' },
    convert: { name: 'Konvertér og arkivér', blurb: 'Skift format, og zip eller pak filer ud' },
    writing: { name: 'Skrivning', blurb: 'Tæl, sammenlign, formatér og henvis til tekst' },
    latex: { name: 'LaTeX', blurb: 'Skriv, kompilér og se LaTeX som forhåndsvisning i browseren' },
    study: { name: 'Studie', blurb: 'Karakterer, flashcards og hjælp til at læse' },
    calc: { name: 'Regnemaskiner', blurb: 'Matematik, enheder, procenter og datoer' },
    dev: { name: 'Udvikling og data', blurb: 'JSON, kodere, hashes og meget mere' },
    color: { name: 'Farver og design', blurb: 'Vælg, konvertér og tjek farver' },
    generate: { name: 'QR og generatorer', blurb: 'QR-koder, fakturaer og tilfældige valg' },
    privacy: { name: 'Privatliv og sikkerhed', blurb: 'Adgangskoder og private filer' },
    time: { name: 'Tid og fokus', blurb: 'Timere, tidszoner og noter' },
  },
  tools: {
    // PDF
    'merge-pdf': {
      name: 'Flet PDF',
      summary: 'Saml flere PDF-filer i én fil i den rækkefølge, du vil have.',
      keywords: ['sammenflet pdf', 'saml pdf-filer', 'flet pdf online', 'sæt pdf sammen'],
    },
    'split-pdf': {
      name: 'Del PDF',
      summary: 'Del en PDF op efter sideområder, hver N. side eller én fil pr. side.',
      keywords: ['opdel pdf', 'split pdf', 'del pdf online', 'skær pdf op'],
    },
    'organize-pdf': {
      name: 'Organiser PDF',
      summary: 'Omarranger, drej, slet og kopier sider i et sideoverblik.',
      keywords: ['sorter sider', 'sidernes rækkefølge', 'kopier sider', 'rediger pdf-sider'],
    },
    'reorder-pdf-pages': {
      name: 'Omarranger PDF-sider',
      summary: 'Træk siderne i en PDF ind i en ny rækkefølge.',
      keywords: ['flyt pdf-sider', 'skift siderækkefølge', 'byt rundt på sider'],
    },
    'rotate-pdf': {
      name: 'Drej PDF',
      summary: 'Drej alle eller nogle sider i en PDF 90, 180 eller 270 grader.',
      keywords: ['roter pdf', 'vend pdf', 'pdf på hovedet', 'pdf sidelæns'],
    },
    'delete-pdf-pages': {
      name: 'Slet sider fra PDF',
      summary: 'Fjern de sider, du ikke vil have, fra en PDF.',
      keywords: ['fjern sider fra pdf', 'slet side i pdf', 'skær sider væk'],
    },
    'extract-pdf-pages': {
      name: 'Udtræk sider fra PDF',
      summary: 'Gem kun de sider, du vælger, som en ny PDF.',
      keywords: ['uddrag sider', 'vælg sider fra pdf', 'gem enkelte sider', 'tag sider ud af pdf'],
    },
    'add-page-numbers-to-pdf': {
      name: 'Tilføj sidetal til PDF',
      summary: 'Nummerer PDF-sider som 3 / 10, i, ii, iii eller A, B, C, hvor du vil på siden.',
      keywords: ['sidetal i pdf', 'nummerer sider', 'sidenummerering', 'romertal', 'sidefod'],
    },
    'watermark-pdf': {
      name: 'Vandmærke i PDF',
      summary: 'Sæt tekst eller et logo på PDF-sider, enkelt eller gentaget, med gennemsigtighed.',
      keywords: ['tilføj vandmærke', 'stempel pdf', 'fortroligt', 'udkast', 'logo på pdf'],
    },
    'reverse-pdf-pages': {
      name: 'Vend siderne i PDF',
      summary: 'Vend siderækkefølgen i en PDF, så sidste side kommer først.',
      keywords: ['omvendt rækkefølge', 'bagvendt pdf', 'sidste side først'],
    },
    'n-up-pdf': {
      name: 'PDF flere sider pr. ark',
      summary: 'Print 2, 4, 6 eller 9 PDF-sider på ét ark for at spare papir.',
      keywords: ['flere sider pr. ark', '2 sider på et ark', '4 sider pr. ark', 'spar papir'],
    },
    'pdf-to-booklet': {
      name: 'PDF til hæfte',
      summary: 'Omarranger siderne, så en dobbeltsidet udskrift kan foldes til et hæfte.',
      keywords: ['print hæfte', 'pjece', 'hæfteudskrift', 'fold og hæft'],
    },
    'flatten-pdf': {
      name: 'Fladgør PDF',
      summary: 'Gør formularfelter til almindeligt sideindhold, så ingen kan redigere dem.',
      keywords: ['lås formular', 'fjern udfyldelige felter', 'flad pdf', 'gør pdf-formular fast'],
    },
    'split-pdf-odd-even': {
      name: 'Del PDF i ulige og lige sider',
      summary: 'Gem de ulige og de lige sider i en PDF som to filer.',
      keywords: ['ulige sider', 'lige sider', 'udtræk ulige sider', 'dobbeltsidet print'],
    },
    'bates-numbering-pdf': {
      name: 'Bates-nummerering til PDF',
      summary: 'Stempl fortløbende dokumentnumre som DOC-000123 på hver side.',
      keywords: ['bates stempel', 'dokumentnummer', 'juridisk nummerering', 'bilagsnumre'],
    },
    'image-to-pdf': {
      name: 'Billede til PDF',
      summary: 'Lav JPG-, PNG- og WebP-billeder om til én PDF.',
      keywords: ['billeder til pdf', 'foto til pdf', 'konverter billede til pdf', 'gør billede til pdf'],
    },
    'jpg-to-pdf': {
      name: 'JPG til PDF',
      summary: 'Lav JPG-fotos om til en PDF med sidestørrelse og margener.',
      keywords: ['jpeg til pdf', 'foto til pdf', 'konverter jpg til pdf'],
    },
    'png-to-pdf': {
      name: 'PNG til PDF',
      summary: 'Lav PNG-billeder om til en PDF med sidestørrelse og margener.',
      keywords: ['skærmbillede til pdf', 'konverter png til pdf', 'png til pdf gratis'],
    },
    'pdf-to-jpg': {
      name: 'PDF til JPG',
      summary: 'Gem hver PDF-side som et JPG-billede i en ZIP-fil.',
      keywords: ['pdf til jpeg', 'pdf til billede', 'konverter pdf til billede'],
    },
    'pdf-to-png': {
      name: 'PDF til PNG',
      summary: 'Gem hver PDF-side som et skarpt PNG-billede i en ZIP-fil.',
      keywords: ['pdf til billede', 'pdf skærmbillede', 'konverter pdf til png'],
    },
    'pdf-to-webp': {
      name: 'PDF til WebP',
      summary: 'Gem hver PDF-side som et lille WebP-billede i en ZIP-fil.',
      keywords: ['pdf til billede', 'konverter pdf til webp', 'pdf sider som billeder'],
    },
    'unlock-pdf': {
      name: 'Lås PDF op',
      summary: "Fjern en PDF's adgangskode eller begrænsninger på print og kopiering.",
      keywords: ['fjern adgangskode fra pdf', 'fjern pdf-beskyttelse', 'dekrypter pdf', 'åbn beskyttet pdf'],
    },
    'protect-pdf': {
      name: 'Beskyt PDF med adgangskode',
      summary: 'Lås en PDF med en adgangskode og AES-256-kryptering.',
      keywords: ['adgangskode på pdf', 'krypter pdf', 'lås pdf', 'sikr pdf'],
    },
    'compress-pdf': {
      name: 'Komprimer PDF',
      summary: 'Gør en PDF mindre: tabsfri, kraftig fotokomprimering eller til en bestemt størrelse.',
      keywords: ['komprimer pdf gratis', 'gør pdf mindre', 'reducer pdf-størrelse', 'pdf til e-mail'],
    },
    'compress-pdf-to-1mb': {
      name: 'Komprimer PDF til 1 MB',
      summary: 'Gør en PDF mindre, indtil den fylder under 1 MB, til formularer og uploads.',
      keywords: ['pdf under 1 mb', 'gør pdf mindre end 1 mb', 'uploadgrænse', 'pdf til e-mail'],
    },
    'compress-pdf-to-200kb': {
      name: 'Komprimer PDF til 200 KB',
      summary: 'Gør en PDF mindre, indtil den fylder under 200 KB, til strenge uploadgrænser.',
      keywords: ['pdf under 200 kb', 'gør pdf mindre end 200 kb', 'upload til ansøgning'],
    },
    'pdf-to-text': {
      name: 'PDF til tekst',
      summary: 'Kopiér den markérbare tekst ud af en PDF, side for side.',
      keywords: ['udtræk tekst fra pdf', 'pdf til txt', 'kopier tekst fra pdf', 'læs pdf'],
    },
    'sign-pdf': {
      name: 'Underskriv PDF',
      summary: 'Tegn eller upload din underskrift, og placér den på en PDF-side.',
      keywords: ['underskrift på pdf', 'signer pdf', 'digital underskrift', 'skriv under på dokument'],
    },
    'edit-pdf-metadata': {
      name: 'Rediger PDF-metadata',
      summary: 'Se og ret titel, forfatter og emne i en PDF.',
      keywords: ['pdf-egenskaber', 'forfatter', 'titel', 'dokumentoplysninger'],
    },
    'remove-pdf-metadata': {
      name: 'Fjern metadata fra PDF',
      summary: 'Slet forfatter, program og datoer fra en PDF, før du deler den.',
      keywords: ['ryd metadata', 'fjern forfatter fra pdf', 'anonymiser pdf', 'privatliv'],
    },
    'pdf-page-counter': {
      name: 'PDF-sideantal',
      summary: 'Tæl siderne i en PDF, og se dens sidestørrelse.',
      keywords: ['hvor mange sider', 'antal sider i pdf', 'pdf-størrelse', 'pdf-oplysninger'],
    },
    'pdf-to-word': {
      name: 'PDF til Word',
      summary: 'Lav en PDF om til et redigerbart Word-dokument (tekst og enkel opsætning).',
      keywords: ['pdf til docx', 'konverter pdf til word', 'redigerbar pdf', 'pdf til word gratis'],
    },
    'word-to-pdf': {
      name: 'Word til PDF',
      summary: 'Lav et Word-dokument om til en PDF med overskrifter, lister, tabeller og billeder.',
      keywords: ['docx til pdf', 'doc til pdf', 'konverter word til pdf', 'gem word som pdf'],
    },
    'document-scanner': {
      name: 'Dokumentscanner',
      summary: 'Scan papir med kameraet: ret siderne ud, ryd op i dem og gem én PDF.',
      keywords: ['scan dokument', 'kamerascanner', 'scan til pdf', 'scanner på mobil', 'scan kvittering'],
    },
    'ocr-pdf': {
      name: 'OCR PDF',
      summary: 'Gør en scannet PDF søgbar og kopierbar. Læser 17 sprog på din enhed.',
      keywords: ['søgbar pdf', 'scannet pdf', 'tekstgenkendelse', 'ocr', 'kopier tekst fra scannet pdf'],
    },
    'pdf-editor': {
      name: 'PDF-editor',
      summary: 'Ret ordene i en PDF, markér, underskriv, sort private dele ud og omarranger sider.',
      keywords: [
        'rediger pdf',
        'rediger tekst i pdf',
        'marker i pdf',
        'tegn på pdf',
        'tilføj tekst til pdf',
        'sorter tekst ud',
      ],
    },
    'crop-pdf': {
      name: 'Beskær PDF',
      summary: 'Skær margenerne af PDF-sider.',
      keywords: ['trim pdf', 'fjern margener', 'skær pdf til'],
    },
    'redact-pdf': {
      name: 'Sort tekst ud i PDF',
      summary: 'Sort privat tekst og områder i en PDF ud for altid.',
      keywords: ['sort tekst ud', 'skjul tekst', 'censurér pdf', 'fjern tekst fra pdf', 'sorte bjælker'],
    },
    'compare-pdfs': {
      name: 'Sammenlign PDF-filer',
      summary: 'Find ændringer i ord og sider mellem to versioner af en PDF.',
      keywords: ['forskelle mellem pdf-filer', 'sammenlign to pdf-filer', 'pdf diff', 'ændringer i pdf'],
    },
    // Image
    'image-converter': {
      name: 'Billedkonverter',
      summary: 'Konvertér mellem JPG, PNG, WebP, AVIF, BMP og ICO. Intet bliver uploadet.',
      keywords: ['konverter billede', 'skift filformat', 'fotokonverter', 'jpeg', 'png', 'webp'],
    },
    'heic-to-jpg': {
      name: 'HEIC til JPG',
      summary: 'Lav iPhone-fotos i HEIC om til JPG, du kan åbne alle steder.',
      keywords: ['heic til jpeg', 'iphone-foto', 'heif', 'konverter heic'],
    },
    'heic-to-png': {
      name: 'HEIC til PNG',
      summary: 'Konvertér iPhone-fotos i HEIC til tabsfri PNG.',
      keywords: ['heif til png', 'iphone-foto', 'konverter heic til png'],
    },
    'png-to-jpg': {
      name: 'PNG til JPG',
      summary: 'Konvertér PNG til en mindre JPG, med en baggrund i stedet for gennemsigtighed.',
      keywords: ['png til jpeg', 'konverter png til jpg', 'png til jpg gratis'],
    },
    'jpg-to-png': {
      name: 'JPG til PNG',
      summary: 'Konvertér JPG-fotos til tabsfri PNG.',
      keywords: ['jpeg til png', 'konverter jpg til png', 'jpg til png gratis'],
    },
    'webp-to-jpg': {
      name: 'WebP til JPG',
      summary: 'Konvertér WebP-billeder til JPG, der virker i alle apps.',
      keywords: ['webp til jpeg', 'konverter webp til jpg', 'webp til jpg gratis'],
    },
    'webp-to-png': {
      name: 'WebP til PNG',
      summary: 'Konvertér WebP-billeder til PNG, og behold gennemsigtigheden.',
      keywords: ['konverter webp til png', 'webp til png gratis', 'webp billede til png'],
    },
    'png-to-webp': {
      name: 'PNG til WebP',
      summary: 'Gør PNG-filer meget mindre som WebP, med gennemsigtighed bevaret.',
      keywords: ['konverter png til webp', 'mindre png', 'png til webp gratis'],
    },
    'jpg-to-webp': {
      name: 'JPG til WebP',
      summary: 'Konvertér JPG-fotos til mindre WebP-filer.',
      keywords: ['jpeg til webp', 'konverter jpg til webp', 'jpg til webp gratis'],
    },
    'avif-to-jpg': {
      name: 'AVIF til JPG',
      summary: 'Konvertér AVIF-billeder til JPG, der åbner overalt.',
      keywords: ['avif til jpeg', 'konverter avif til jpg', 'avif til jpg gratis'],
    },
    'avif-to-png': {
      name: 'AVIF til PNG',
      summary: 'Konvertér AVIF-billeder til PNG.',
      keywords: ['konverter avif til png', 'avif til png gratis', 'avif billede til png'],
    },
    'jpg-to-avif': {
      name: 'JPG til AVIF',
      summary: 'Gør fotos mindre med AVIF, det mindste billedformat til nettet.',
      keywords: ['png til avif', 'konverter til avif', 'jpg til avif gratis'],
    },
    'gif-to-png': {
      name: 'GIF til PNG',
      summary: 'Gem det første billede i en GIF som PNG.',
      keywords: ['gif til jpg', 'gif-billede', 'konverter gif til png'],
    },
    'bmp-to-png': {
      name: 'BMP til PNG',
      summary: 'Konvertér gamle BMP-billeder til kompakt PNG.',
      keywords: ['bmp til jpg', 'bitmap', 'konverter bmp til png'],
    },
    'image-to-bmp': {
      name: 'Billede til BMP',
      summary: 'Konvertér et vilkårligt billede til en 24-bit BMP-fil.',
      keywords: ['png til bmp', 'jpg til bmp', 'konverter til bmp'],
    },
    'image-to-ico': {
      name: 'Billede til ICO',
      summary: 'Lav et ikon (ICO) til Windows eller browser ud fra et vilkårligt billede.',
      keywords: ['png til ico', 'jpg til ico', 'ikonlaver', 'lav ikon'],
    },
    'compress-image': {
      name: 'Komprimer billede',
      summary: 'Gør JPG-, PNG-, WebP- og AVIF-filer mindre, og se størrelsen før og efter.',
      keywords: ['billedkomprimering', 'gør billede mindre', 'reducer billedstørrelse', 'komprimer foto'],
    },
    'batch-compress-images': {
      name: 'Komprimer flere billeder',
      summary: 'Gør mange fotos mindre på én gang, og download dem samlet som ZIP.',
      keywords: [
        'komprimer mange billeder',
        'masse-komprimering',
        'komprimer flere fotos',
        'komprimer billeder på én gang',
      ],
    },
    'compress-jpg': {
      name: 'Komprimer JPG',
      summary: 'Gør JPG-fotos mindre med MozJPEG, og behold skarpheden.',
      keywords: ['komprimer jpeg', 'gør jpg mindre', 'reducer jpg-størrelse'],
    },
    'compress-png': {
      name: 'Komprimer PNG',
      summary: 'Tabsfri PNG-optimering: mindre filer og identiske pixels.',
      keywords: ['gør png mindre', 'reducer png-størrelse', 'optimer png'],
    },
    'compress-webp': {
      name: 'Komprimer WebP',
      summary: 'Gør WebP-billeder mindre, og sammenlign størrelsen.',
      keywords: ['gør webp mindre', 'reducer webp-størrelse', 'komprimer webp online'],
    },
    'compress-image-to-100kb': {
      name: 'Komprimer billede til 100 KB',
      summary: 'Gør et billede mindre end 100 KB med den bedste kvalitet, der er plads til.',
      keywords: ['billede under 100 kb', 'gør billede til 100 kb', 'reducer billede til kb'],
    },
    'compress-image-to-200kb': {
      name: 'Komprimer billede til 200 KB',
      summary: 'Gør et billede mindre end 200 KB med den bedste kvalitet, der er plads til.',
      keywords: ['billede under 200 kb', 'gør billede til 200 kb', 'reducer billede til 200 kb'],
    },
    'resize-image': {
      name: 'Ændr billedstørrelse',
      summary: 'Ændr størrelsen på fotos efter pixels, procent eller forudindstilling, ét eller flere.',
      keywords: [
        'billedstørrelse',
        'skaler billede',
        'gør billede mindre',
        'tilpas billedstørrelse',
        'ændre størrelse på billede',
      ],
    },
    'batch-resize-images': {
      name: 'Ændr størrelse på flere billeder',
      summary: 'Ændr størrelsen på mange fotos til én størrelse, og download dem som ZIP.',
      keywords: [
        'masse-skalering',
        'skaler flere billeder',
        'ændr størrelse på mange fotos',
        'tilpas flere billeder',
      ],
    },
    'watermark-image': {
      name: 'Vandmærke i billede',
      summary: 'Tilføj tekst eller et logo til fotos, i et hjørne eller gentaget, med gennemsigtighed.',
      keywords: [
        'tilføj vandmærke til foto',
        'vandmærke på billede',
        'tekst på billede',
        'logo på foto',
        'stempel',
      ],
    },
    'social-image-resizer': {
      name: 'Størrelser til sociale medier',
      summary: 'Tilpas billedet til Instagram, Story, YouTube, X og LinkedIn med ét klik.',
      keywords: [
        'instagram-størrelse',
        'youtube-thumbnail størrelse',
        'story-størrelse',
        'og-billede størrelse',
      ],
    },
    'crop-image': {
      name: 'Beskær billede',
      summary: 'Beskær et billede til et vilkårligt område eller format som 1:1, 4:5 eller 16:9.',
      keywords: ['beskær foto', 'skær billede til', 'billedbeskærer', 'højde-bredde-forhold'],
    },
    'passport-photo-maker': {
      name: 'Pasfoto',
      summary: 'Beskær et foto til pas- og visumstørrelser, klar til print.',
      keywords: ['pasfoto størrelse', 'id-foto', 'visumfoto', 'lav pasfoto'],
    },
    'rotate-image': {
      name: 'Drej billede',
      summary: 'Drej et billede 90 grader eller en vilkårlig vinkel.',
      keywords: ['roter foto', 'roter billede', 'vend billede'],
    },
    'flip-image': {
      name: 'Spejlvend billede',
      summary: 'Spejl et billede vandret eller lodret.',
      keywords: ['spejl billede', 'vend foto', 'spejlvend foto'],
    },
    'exif-remover': {
      name: 'Fjern EXIF-data',
      summary: 'Fjern placering, kamera og andre skjulte data fra fotos uden at gemme billedet igen.',
      keywords: [
        'fjern metadata',
        'fjern exif',
        'fjern gps fra foto',
        'fjern placering fra billede',
        'fotos privatliv',
      ],
    },
    'exif-viewer': {
      name: 'EXIF-viser',
      summary: 'Se kamera, dato, indstillinger og GPS-placering skjult i et foto.',
      keywords: [
        'fotos metadata',
        'billedmetadata',
        'exif-data',
        'gps-placering på foto',
        'hvor er billedet taget',
      ],
    },
    'svg-to-png': {
      name: 'SVG til PNG',
      summary: 'Lav en SVG om til en PNG i en vilkårlig størrelse, med gennemsigtighed.',
      keywords: ['konverter svg', 'svg til billede', 'svg til png gratis'],
    },
    'svg-to-jpg': {
      name: 'SVG til JPG',
      summary: 'Lav en SVG om til en JPG i en vilkårlig størrelse.',
      keywords: ['svg til jpeg', 'konverter svg til jpg', 'svg til jpg gratis'],
    },
    'favicon-generator': {
      name: 'Favicon-generator',
      summary: "Lav et komplet favicon-sæt ud fra ét billede: ICO, PNG'er, manifest og HTML.",
      keywords: ['lav favicon', 'png til favicon', 'apple touch icon', 'hjemmesideikon', 'favicon.ico'],
    },
    'remove-background': {
      name: 'Fjern baggrund',
      summary: 'Fjern baggrunden fra et foto med AI på din enhed. Gennemsigtig PNG, farve eller sløring.',
      keywords: [
        'fjern baggrund fra billede',
        'gennemsigtig baggrund',
        'frilæg billede',
        'baggrundsfjerner',
        'skift baggrund',
        'slør baggrund',
      ],
    },
    'image-to-text': {
      name: 'Billede til tekst (OCR)',
      summary: 'Kopiér teksten ud af fotos og skærmbilleder på 17 sprog, på din enhed.',
      keywords: [
        'ocr',
        'scan tekst',
        'foto til tekst',
        'billede til tekst',
        'skærmbillede til tekst',
        'udtræk tekst fra billede',
      ],
    },
    'image-upscaler': {
      name: 'Billedforstørrer',
      summary: 'Forstør billeder 2x eller 4x med AI på din enhed.',
      keywords: ['forstør billede', 'gør billede skarpere', 'forbedr foto', 'ai upscale'],
    },
    // Video & Audio
    'video-converter': {
      name: 'Videokonverter',
      summary: 'Konvertér video til MP4, WebM, MOV eller MKV i din browser. Intet bliver uploadet.',
      keywords: ['konverter video', 'skift videoformat', 'video konverter online', 'mp4', 'webm', 'mov'],
    },
    'mov-to-mp4': {
      name: 'MOV til MP4',
      summary: 'Lav iPhone- og QuickTime-videoer i MOV om til MP4, der afspilles overalt.',
      keywords: ['konverter mov', 'iphone-video til mp4', 'quicktime til mp4', 'mov til mp4 gratis'],
    },
    'mp4-to-webm': {
      name: 'MP4 til WebM',
      summary: 'Konvertér MP4 til WebM, et lille videoformat til hjemmesider.',
      keywords: ['konverter mp4 til webm', 'webm konverter', 'mp4 til webm online'],
    },
    'webm-to-mp4': {
      name: 'WebM til MP4',
      summary: 'Lav WebM-videoer og skærmoptagelser om til MP4 til enhver afspiller.',
      keywords: ['konverter webm', 'webm til mp4 konverter', 'webm til mp4 gratis'],
    },
    'mkv-to-mp4': {
      name: 'MKV til MP4',
      summary: 'Konvertér MKV-videoer til MP4, så mobiler og tv kan afspille dem.',
      keywords: ['konverter mkv', 'matroska til mp4', 'mkv til mp4 gratis'],
    },
    'mute-video': {
      name: 'Fjern lyd fra video',
      summary: 'Fjern lyden fra en video, og lad billedet være uændret.',
      keywords: ['video uden lyd', 'gør video lydløs', 'fjern lydspor', 'slå lyden fra i video'],
    },
    'extract-audio': {
      name: 'Udtræk lyd fra video',
      summary: 'Gem lyden fra en video som M4A, WAV eller OGG.',
      keywords: ['video til lyd', 'udtræk lyd', 'mp4 til mp3', 'hent lyd fra video'],
    },
    'mp4-to-wav': {
      name: 'MP4 til WAV',
      summary: 'Gem lyden fra en MP4-video som en ukomprimeret WAV-fil.',
      keywords: ['video til wav', 'udtræk wav', 'mov til wav'],
    },
    'audio-converter': {
      name: 'Lydkonverter',
      summary: 'Konvertér lyd mellem M4A, WAV, OGG og WebM-lyd.',
      keywords: ['konverter lyd', 'lydformat konverter', 'wav konverter', 'lydfil konverter'],
    },
    'm4a-to-wav': {
      name: 'M4A til WAV',
      summary: 'Konvertér M4A- og AAC-lyd til WAV, så du kan redigere den.',
      keywords: ['konverter m4a', 'aac til wav', 'm4a til wav gratis'],
    },
    'wav-to-m4a': {
      name: 'WAV til M4A',
      summary: 'Pak WAV-optagelser sammen til små M4A-filer.',
      keywords: ['konverter wav', 'komprimer wav', 'wav til aac', 'wav til m4a gratis'],
    },
    'rotate-video': {
      name: 'Drej video',
      summary: 'Drej en video 90, 180 eller 270 grader, eller spejl den, direkte i din browser.',
      keywords: ['roter video', 'spejlvend video', 'ret sidelæns video', 'vend video', 'drej mp4'],
    },
    'crop-video': {
      name: 'Beskær video',
      summary: 'Beskær en video til kvadrat, lodret 9:16, 16:9 eller 4:5 til opslag på sociale medier.',
      keywords: ['beskær video online', 'kvadratisk video', 'video til instagram', 'lodret video', '9:16'],
    },
    'resize-video': {
      name: 'Ændr videostørrelse',
      summary: 'Gør en video mindre til 1080p, 720p eller 480p, så filen fylder mindre.',
      keywords: ['ændr videoopløsning', 'skaler video', 'gør video mindre', '720p', '1080p'],
    },
    'change-video-speed': {
      name: 'Ændr videohastighed',
      summary: 'Sæt en video op eller ned i fart, fra halv hastighed til 4x.',
      keywords: [
        'speed op video',
        'sænk hastighed på video',
        'hurtigere video',
        'slowmotion',
        'video hastighed',
      ],
    },
    'normalize-audio': {
      name: 'Normaliser lyd',
      summary: 'Udjævn lydstyrken i en lyd eller video, så toppen ligger lige under fuld styrke.',
      keywords: ['lydnormalisering', 'gør lyd højere', 'lydstyrke', 'normaliser lydstyrke'],
    },
    'change-audio-volume': {
      name: 'Ændr lydstyrke',
      summary: 'Gør en lyd eller video højere eller lavere, fra lydløs op til 300 %.',
      keywords: ['øg lydstyrken', 'gør video højere', 'skru ned for lyd', 'volumenforstærker', 'lydstyrke'],
    },
    'stereo-to-mono': {
      name: 'Stereo til mono',
      summary: 'Bland en stereolyd ned til én kanal.',
      keywords: ['konverter stereo til mono', 'monolyd', 'slå kanaler sammen'],
    },
    'compress-video': {
      name: 'Komprimer video',
      summary: 'Gør en video meget mindre med en kvalitetsindstilling, direkte i din browser.',
      keywords: ['videokomprimering', 'gør video mindre', 'reducer videostørrelse', 'komprimer video gratis'],
    },
    'compress-video-to-size': {
      name: 'Komprimer video til en størrelse',
      summary: 'Vælg en filstørrelse, fx 25 MB, så gør vi videoen mindre end det.',
      keywords: ['video til bestemt størrelse', 'gør video til mb', 'målstørrelse video'],
    },
    'compress-video-to-10mb': {
      name: 'Komprimer video til 10 MB',
      summary: 'Gør en video mindre end 10 MB, så den kan sendes i chats og fora.',
      keywords: ['video under 10 mb', 'discord videostørrelse', 'gør video til 10 mb'],
    },
    'compress-video-to-25mb': {
      name: 'Komprimer video til 25 MB',
      summary: 'Gør en video mindre end 25 MB, så den kan være i en e-mail.',
      keywords: ['video under 25 mb', 'video til e-mail', 'gmail video', 'gør video til 25 mb'],
    },
    'trim-video': {
      name: 'Klip video',
      summary: 'Klip starten og slutningen af en video, uden kvalitetstab når det er muligt.',
      keywords: ['videoklipper', 'klip i video', 'trim video', 'afkort video', 'klip video online'],
    },
    'video-to-gif': {
      name: 'Video til GIF',
      summary: 'Lav et klip om til en animeret GIF. Vælg start, længde, hastighed og størrelse.',
      keywords: ['gif-laver', 'konverter video til gif', 'lav gif', 'klip til gif'],
    },
    'mp4-to-gif': {
      name: 'MP4 til GIF',
      summary: 'Konvertér en MP4-video til en animeret GIF i din browser.',
      keywords: ['konverter mp4 til gif', 'mp4 gif-laver', 'mp4 til gif gratis'],
    },
    'mov-to-gif': {
      name: 'MOV til GIF',
      summary: 'Lav et MOV-klip fra iPhone om til en animeret GIF.',
      keywords: ['konverter mov til gif', 'iphone-video til gif', 'mov til gif gratis'],
    },
    'webm-to-gif': {
      name: 'WebM til GIF',
      summary: 'Lav en WebM-video eller skærmoptagelse om til en animeret GIF.',
      keywords: ['konverter webm til gif', 'webm til gif gratis', 'skærmoptagelse til gif'],
    },
    'video-to-images': {
      name: 'Video til billeder',
      summary: 'Gem billeder fra en video som PNG, JPG eller WebP: ét, flere eller ét hvert par sekunder.',
      keywords: [
        'udtræk billeder fra video',
        'videobilleder',
        'video til jpg',
        'skærmbillede af video',
        'video til png',
      ],
    },
    'audio-trimmer': {
      name: 'Lydklipper',
      summary: 'Klip en lyd på bølgeformen, og tilføj fade ind og ud. Intet bliver uploadet.',
      keywords: ['klip lyd', 'afkort lyd', 'mp3-klipper', 'ringetone laver', 'lydeditor'],
    },
    'audio-fade': {
      name: 'Lyd fade ind og ud',
      summary: 'Fade en lyd ind i starten og ud til sidst, med en bølgeform som hjælp.',
      keywords: ['fade ud lyd', 'fade ind musik', 'lyd fader', 'tone lyd ud'],
    },
    'speech-to-text': {
      name: 'Tale til tekst',
      summary: 'Lav forelæsninger, talebeskeder og videoer til tekst med tidsstempler. Kører på din enhed.',
      keywords: [
        'transskribér lyd',
        'lyd til tekst',
        'video til tekst',
        'transskription',
        'tale til tekst',
        'undertekster',
      ],
    },
    'voice-recorder': {
      name: 'Diktafon',
      summary: 'Optag din stemme med mikrofonen, og download den. Intet bliver uploadet.',
      keywords: ['lydoptager', 'optag lyd', 'online mikrofon', 'optag stemme'],
    },
    'screen-recorder': {
      name: 'Skærmoptager',
      summary: 'Optag din skærm, et vindue eller en fane, med lyd hvis du vil.',
      keywords: ['optag skærm', 'skærmoptagelse', 'optag browserfane', 'optag computerskærm'],
    },
    'webcam-recorder': {
      name: 'Webcam-optager',
      summary: 'Optag en video med dit kamera og din mikrofon, og download den.',
      keywords: ['kameraoptager', 'optag webcam', 'online videooptager', 'optag video med webcam'],
    },
    // Convert & Archive
    'zip-files': {
      name: 'Zip filer',
      summary: 'Læg filer og mapper i en ZIP direkte i din browser.',
      keywords: ['lav zip-fil', 'zip online', 'komprimer filer', 'zip mappe', 'pak filer'],
    },
    'unzip-files': {
      name: 'Pak ZIP ud',
      summary: 'Åbn en ZIP, se hvad der er i den, og gem kun de filer, du vil have.',
      keywords: ['åbn zip-fil', 'udpak zip', 'zip viewer', 'unzip online', 'pak zip-fil ud'],
    },
    'gzip-compress': {
      name: 'Gzip-komprimering',
      summary: 'Komprimer en vilkårlig fil til .gz med browserens indbyggede gzip.',
      keywords: ['gzip online', 'gz komprimering', 'lav gz-fil'],
    },
    'gunzip-file': {
      name: 'Gunzip (åbn .gz)',
      summary: 'Pak .gz-filer ud i din browser.',
      keywords: ['åbn gz-fil', 'gz udpakker', 'ungzip', 'gz til fil'],
    },
    // Writing
    'word-counter': {
      name: 'Ordtæller',
      summary: 'Tæl ord, tegn, sætninger og læsetid, mens du skriver.',
      keywords: ['tæl ord', 'antal ord', 'læsetid', 'afsnitstæller', 'sætningstæller'],
    },
    'character-counter': {
      name: 'Tegntæller',
      summary: 'Tæl tegn med og uden mellemrum, og tjek grænser på platforme.',
      keywords: ['tæl tegn', 'antal tegn', 'tegn med mellemrum', 'tegngrænse', 'sms-længde'],
    },
    'readability-score': {
      name: 'Læsbarhedsscore',
      summary: 'Flesch-læsbarhed, klassetrin og tip om passiv form i din tekst.',
      keywords: ['lix', 'læsbarhed', 'læseniveau', 'flesch', 'sprogniveau'],
    },
    'keyword-density-checker': {
      name: 'Søgeordstæthed',
      summary: 'Se de mest gentagne ord og vendinger i din tekst, og hvor ofte de bruges.',
      keywords: ['søgeordstæller', 'ordfrekvens', 'seo-tekst', 'hyppigste ord'],
    },
    'reading-time-calculator': {
      name: 'Læsetidsberegner',
      summary: 'Hvor lang tid din tekst tager at læse for sig selv og højt.',
      keywords: ['taletid', 'læsetid', 'længde på tale', 'hvor lang tid tager det at læse'],
    },
    'case-converter': {
      name: 'Store og små bogstaver',
      summary: 'STORE, små, Titel, Sætning, camelCase, snake_case og mere samlet ét sted.',
      keywords: [
        'skift store og små bogstaver',
        'konverter til store bogstaver',
        'tekst til små bogstaver',
        'kapitalisér tekst',
      ],
    },
    'uppercase-converter': {
      name: 'Til store bogstaver',
      summary: 'Skriv enhver tekst med STORE BOGSTAVER.',
      keywords: ['store bogstaver', 'versaler', 'tekst til store bogstaver', 'caps lock'],
    },
    'lowercase-converter': {
      name: 'Til små bogstaver',
      summary: 'Skriv enhver tekst med små bogstaver.',
      keywords: ['små bogstaver', 'versaler til minuskler', 'tekst til små bogstaver'],
    },
    'title-case-converter': {
      name: 'Title Case',
      summary: 'Giv en overskrift stort begyndelsesbogstav i hvert ord, som stilguider forventer.',
      keywords: [
        'stort begyndelsesbogstav',
        'titel med store bogstaver',
        'overskrift stil',
        'kapitalisér overskrift',
      ],
    },
    'sentence-case-converter': {
      name: 'Stort bogstav i sætninger',
      summary: 'Ret en tekst, så kun første ord i hver sætning har stort bogstav.',
      keywords: ['ret caps lock', 'stort bogstav efter punktum', 'kapitalisér sætninger'],
    },
    'camel-case-converter': {
      name: 'camelCase-konverter',
      summary: 'Konvertér ord eller navne til camelCase.',
      keywords: ['camelcase', 'pascalcase', 'variabelnavn'],
    },
    'snake-case-converter': {
      name: 'snake_case-konverter',
      summary: 'Konvertér ord eller navne til snake_case eller CONSTANT_CASE.',
      keywords: ['snake_case', 'understregning', 'constant case'],
    },
    'kebab-case-converter': {
      name: 'kebab-case-konverter',
      summary: 'Konvertér ord eller navne til kebab-case.',
      keywords: ['kebab-case', 'bindestreg-case', 'tankestreg-case'],
    },
    'text-diff-checker': {
      name: 'Sammenlign tekster',
      summary: 'Sammenlign to tekster side om side, og se hver tilføjet og fjernet linje.',
      keywords: ['sammenlign tekst', 'forskelle i tekst', 'diff', 'find forskelle', 'sammenlign dokumenter'],
    },
    'lorem-ipsum-generator': {
      name: 'Lorem ipsum-generator',
      summary: 'Lav pladsholderafsnit, sætninger, ord eller lister med ét klik.',
      keywords: ['fyldtekst', 'pladsholdertekst', 'dummytekst', 'lipsum'],
    },
    'markdown-editor': {
      name: 'Markdown-editor',
      summary: 'Skriv markdown med live forhåndsvisning, og kopiér eller download ren HTML.',
      keywords: ['markdown forhåndsvisning', 'md-editor', 'markdown viewer', 'live preview'],
    },
    'markdown-to-html': {
      name: 'Markdown til HTML',
      summary: 'Konvertér markdown til sikker, ren HTML, du kan indsætte hvor som helst.',
      keywords: ['md til html', 'konverter markdown', 'markdown til html online'],
    },
    'markdown-toc-generator': {
      name: 'Markdown-indholdsfortegnelse',
      summary: 'Byg en indholdsfortegnelse med links ud fra dine markdown-overskrifter.',
      keywords: ['toc', 'indholdsfortegnelse', 'readme-indhold', 'markdown toc'],
    },
    'citation-generator': {
      name: 'Kildehenvisning',
      summary: 'Henvis til en bog, hjemmeside, artikel eller video i APA, MLA, Chicago eller Harvard.',
      keywords: ['litteraturliste', 'kildeliste', 'referencer', 'kildehenvisning', 'lav litteraturliste'],
    },
    'apa-citation-generator': {
      name: 'APA-kildehenvisning',
      summary: 'Lav APA 7-referencer og henvisninger i teksten.',
      keywords: ['apa 7', 'apa-format', 'apa-reference', 'apa litteraturliste'],
    },
    'mla-citation-generator': {
      name: 'MLA-kildehenvisning',
      summary: 'Lav MLA 9-kildelisteposter og henvisninger i teksten.',
      keywords: ['mla 9', 'mla-format', 'mla kildeliste'],
    },
    'chicago-citation-generator': {
      name: 'Chicago-kildehenvisning',
      summary: 'Lav Chicago 17-litteraturlisteposter og noter.',
      keywords: ['chicago-stil', 'turabian', 'fodnoter', 'chicago-reference'],
    },
    'harvard-referencing-generator': {
      name: 'Harvard-reference',
      summary: 'Lav Harvard-referencer og henvisninger i teksten.',
      keywords: ['harvard-stil', 'harvard-reference', 'harvard litteraturliste', 'harvard-metoden'],
    },
    'bibliography-manager': {
      name: 'Kildehåndtering',
      summary: 'Gem henvisninger på din enhed, sortér dem, og eksportér BibTeX eller RIS.',
      keywords: ['bibtex', 'ris', 'zotero-import', 'referencehåndtering', 'kildeliste'],
    },
    'remove-duplicate-lines': {
      name: 'Fjern dubletter af linjer',
      summary: 'Slet gentagne linjer fra en liste, og behold den første af hver.',
      keywords: ['fjern dubletter', 'unikke linjer', 'fjern dobbelte linjer', 'dedupliker liste'],
    },
    'sort-lines': {
      name: 'Sortér linjer',
      summary: 'Sortér linjer fra A til Å, efter tal eller efter længde, stigende eller faldende.',
      keywords: ['alfabetisk rækkefølge', 'sortér liste', 'sortér alfabetisk', 'ordn linjer'],
    },
    'shuffle-lines': {
      name: 'Bland linjer',
      summary: 'Sæt linjerne i en liste i tilfældig rækkefølge.',
      keywords: ['bland liste', 'tilfældig rækkefølge', 'randomiser liste'],
    },
    'reverse-lines': {
      name: 'Vend linjer',
      summary: 'Vend en liste på hovedet, så sidste linje kommer først.',
      keywords: ['vend liste', 'omvendt rækkefølge', 'baglæns liste'],
    },
    'remove-empty-lines': {
      name: 'Fjern tomme linjer',
      summary: 'Slet blanke linjer fra en vilkårlig tekst.',
      keywords: ['fjern blanke linjer', 'slet tomme linjer', 'fjern tomme rækker'],
    },
    'add-line-numbers': {
      name: 'Tilføj linjenumre',
      summary: 'Sæt et tal foran hver linje i en tekst.',
      keywords: ['nummerer linjer', 'nummereret liste', 'linjenummer'],
    },
    'find-and-replace': {
      name: 'Søg og erstat',
      summary: 'Erstat tekst i store mængder, evt. med regulære udtryk.',
      keywords: ['find og erstat', 'erstat tekst', 'masse-erstat', 'regex erstat'],
    },
    'text-cleaner': {
      name: 'Tekstrenser',
      summary: 'Fjern ekstra mellemrum og tomme linjer, fjern HTML, og ret krøllede citationstegn.',
      keywords: [
        'ryd op i tekst',
        'fjern ekstra mellemrum',
        'fjern html-tags',
        'smart quotes',
        'fjern mellemrum',
      ],
    },
    'email-extractor': {
      name: 'Udtræk e-mailadresser',
      summary: 'Træk alle e-mailadresser ud af en vilkårlig tekst.',
      keywords: ['find e-mailadresser', 'hent e-mails fra tekst', 'e-mail udtrækker'],
    },
    'url-extractor': {
      name: 'Udtræk links',
      summary: 'Træk alle links ud af en vilkårlig tekst.',
      keywords: ['udtræk url', 'find links i tekst', 'hent links fra tekst'],
    },
    'number-extractor': {
      name: 'Udtræk tal',
      summary: 'Træk alle tal ud af en vilkårlig tekst.',
      keywords: ['find tal i tekst', 'hent tal fra tekst', 'udtræk tal fra tekst'],
    },
    'hashtag-extractor': {
      name: 'Udtræk hashtags',
      summary: 'Træk alle hashtags ud af en vilkårlig tekst.',
      keywords: ['find hashtags', 'hent hashtags fra tekst', 'hashtag udtrækker'],
    },
    'phone-number-extractor': {
      name: 'Udtræk telefonnumre',
      summary: 'Træk alle telefonnumre ud af en vilkårlig tekst.',
      keywords: ['find telefonnumre', 'hent telefonnumre fra tekst', 'telefonnummer udtrækker'],
    },
    'fancy-text-generator': {
      name: 'Flot tekstgenerator',
      summary: 'Giv din tekst ny stil med fed, skrift, bobler og andre Unicode-skrifttyper til bios.',
      keywords: [
        'flotte skrifttyper',
        'unicode-tekst',
        'instagram-skrifttyper',
        'skrifttypegenerator',
        'stilfuld tekst',
      ],
    },
    'bold-text-generator': {
      name: 'Fed tekstgenerator',
      summary: 'Lav fed tekst, du kan sætte ind i enhver bio eller ethvert opslag.',
      keywords: ['fed skrift', 'unicode fed', 'fed tekst til instagram'],
    },
    'upside-down-text': {
      name: 'Tekst på hovedet',
      summary: 'Vend din tekst på hovedet med Unicode-tegn.',
      keywords: ['vend tekst', 'baglæns tekst', 'omvendt tekst', 'tekst på hovedet'],
    },
    'strikethrough-text-generator': {
      name: 'Gennemstreget tekst',
      summary: 'Lav gennemstreget tekst, der virker alle steder.',
      keywords: ['overstreget tekst', 'streg tekst ud', 'streg gennem tekst'],
    },
    'slug-generator': {
      name: 'Slug-generator',
      summary: 'Lav en titel om til en ren URL-slug.',
      keywords: ['url-slug', 'permalink', 'slugify', 'seo-url', 'lav slug'],
    },
    'number-to-words': {
      name: 'Tal til ord',
      summary: 'Skriv et vilkårligt tal med engelske ord, også ordenstal.',
      keywords: ['tal til tekst', 'skriv tal med bogstaver', 'tal i ord', 'tal med bogstaver'],
    },
    'amount-in-words': {
      name: 'Beløb i ord',
      summary: 'Skriv et pengebeløb med ord til checks og fakturaer.',
      keywords: ['beløb med bogstaver', 'valuta til ord', 'skriv beløb med bogstaver', 'beløb i bogstaver'],
    },
    'text-summarizer': {
      name: 'Tekstresumé',
      summary: 'Vælg de vigtigste sætninger i en lang tekst, offline og uden AI.',
      keywords: ['opsummer tekst', 'resumé af tekst', 'forkort tekst', 'sammenfat tekst'],
    },
    'spell-checker': {
      name: 'Stave- og grammatikkontrol',
      summary: 'Find stavefejl og enkle grammatiske fejl uden at sende din tekst nogen steder.',
      keywords: ['stavekontrol', 'grammatikkontrol', 'korrekturlæs', 'tjek stavning'],
    },
    'text-to-handwriting': {
      name: 'Tekst til håndskrift',
      summary: 'Lav skrevet tekst om til håndskrevne notesbogssider, og gem som PDF.',
      keywords: ['håndskriftsgenerator', 'opgave i håndskrift', 'notesbogspapir', 'skriv med håndskrift'],
    },
    // LaTeX
    'latex-editor': {
      name: 'LaTeX-editor',
      summary: "Skriv LaTeX, og kompilér rigtige PDF'er i din browser uden upload.",
      keywords: ['latex online', 'overleaf-alternativ', 'kompilér latex', 'pdflatex', 'tex-editor', 'beamer'],
    },
    'latex-equation-editor': {
      name: 'LaTeX- og ligningseditor',
      summary: 'Skriv ligninger med live forhåndsvisning, og eksportér PNG eller SVG.',
      keywords: ['katex', 'matematisk ligning', 'latex forhåndsvisning', 'formeleditor'],
    },
    // Study
    'gpa-calculator': {
      name: 'GPA-beregner',
      summary: 'Beregn dit GPA for et semester med point, på skalaen 4,0, 5,0 eller britisk.',
      keywords: ['gennemsnit', 'karaktergennemsnit', 'semester-gpa', 'beregn gpa'],
    },
    'grade-calculator': {
      name: 'Karakterberegner',
      summary: 'Find din karakter i et fag ud fra vægtede opgaver, prøver og eksamener.',
      keywords: ['vægtet karakter', 'karakter i faget', 'vægtet gennemsnit', 'beregn karakter'],
    },
    'final-grade-calculator': {
      name: 'Slutkarakterberegner',
      summary: 'Se, hvad du skal have til afsluttende eksamen for at nå din målkarakter.',
      keywords: [
        'eksamensberegner',
        'hvad skal jeg have til eksamen',
        'karakter jeg skal have',
        'eksamenskarakter',
      ],
    },
    'cumulative-gpa-calculator': {
      name: 'Samlet GPA-beregner',
      summary: 'Læg dit tidligere GPA sammen med denne periode for at få dit nye samlede GPA.',
      keywords: ['cgpa', 'samlet gpa', 'total gpa', 'akkumuleret gpa'],
    },
    'weighted-gpa-calculator': {
      name: 'Vægtet GPA-beregner',
      summary: 'Tæl honours- og AP-fag med på en skala op til 5,0.',
      keywords: ['ap gpa', 'honours gpa', 'skala 5,0', 'vægtet gpa'],
    },
    'percentage-to-gpa-converter': {
      name: 'Procent til GPA',
      summary: 'Omregn en procent til bogstavkarakter og 4,0-point.',
      keywords: ['procent til gpa', 'karakteromregning', 'procent til bogstavkarakter', 'omregn karakter'],
    },
    'cgpa-to-percentage-calculator': {
      name: 'CGPA til procent',
      summary: 'Omregn en CGPA på en 10-trinsskala til procent og tilbage.',
      keywords: ['cgpa til procent', 'procent til cgpa', 'cgpa omregner', 'cbse cgpa'],
    },
    flashcards: {
      name: 'Flashcards',
      summary: 'Lav kortbunker, og lær med spaced repetition. Dine kort bliver på din enhed.',
      keywords: ['spaced repetition', 'anki-alternativ', 'læsekort', 'huskekort', 'husk lektier', 'fsrs'],
    },
    'words-to-pages-calculator': {
      name: 'Ord til sider',
      summary: 'Hvor mange sider et antal ord fylder, efter skrifttype og linjeafstand.',
      keywords: ['sider pr. ord', 'hvor mange sider er 1000 ord', 'opgavelængde', 'antal sider'],
    },
    'typing-speed-test': {
      name: 'Skrivehastighedstest',
      summary: 'Mål din skrivehastighed i ord pr. minut og din nøjagtighed.',
      keywords: ['skrivetest', 'tastehastighed', 'ord pr. minut', 'skriv hurtigere', 'tastetræning'],
    },
    'resume-builder': {
      name: 'CV-generator',
      summary: 'Byg et CV ud fra skabeloner med live forhåndsvisning, og gem det som PDF.',
      keywords: ['lav cv', 'cv-skabelon', 'cv generator', 'curriculum vitae', 'cv online'],
    },
    'class-timetable-maker': {
      name: 'Skemalægger',
      summary: 'Læg din ugentlige plan, og eksportér den som billede eller PDF.',
      keywords: ['lav skema', 'timeplan', 'ugeskema', 'skemaplanlægger'],
    },
    'assignment-tracker': {
      name: 'Opgaver og deadlines',
      summary: 'Hold styr på opgaver og afleveringsdatoer på din egen enhed.',
      keywords: ['lektieplan', 'deadlines', 'afleveringsplan', 'studieplanlægger'],
    },
    'cover-letter-builder': {
      name: 'Ansøgningsgenerator',
      summary: 'Udfyld en skabelon, og gem en ansøgning som PDF.',
      keywords: ['skriv ansøgning', 'ansøgningsskabelon', 'motiveret ansøgning', 'ansøgningsbrev'],
    },
    'chemical-equation-balancer': {
      name: 'Afstem kemiske ligninger',
      summary: 'Afstem kemiske ligninger, og beregn molmasse.',
      keywords: ['afstem ligning', 'molmasse-beregner', 'støkiometri', 'kemisk ligning'],
    },
    'periodic-table': {
      name: 'Det periodiske system',
      summary: 'Et interaktivt periodisk system med de fakta, elever slår op.',
      keywords: ['grundstoffer', 'atommasse', 'kemi opslag', 'periodesystemet'],
    },
    // Calculators
    'unit-converter': {
      name: 'Enhedsomregner',
      summary: 'Omregn længde, vægt, temperatur, areal, rumfang, hastighed, data og mere.',
      keywords: ['omregn enheder', 'mål omregner', 'metrisk til imperial', 'konverter enheder'],
    },
    'length-converter': {
      name: 'Længdeomregner',
      summary: 'Omregn mellem meter, fod, tommer, mil, kilometer og mere.',
      keywords: ['afstand omregner', 'km til miles', 'fod til meter', 'cm til tommer'],
    },
    'weight-converter': {
      name: 'Vægtomregner',
      summary: 'Omregn mellem kilogram, pund, ounces, stone og ton.',
      keywords: ['masse omregner', 'kg til pund', 'pund til kg', 'gram til ounces'],
    },
    'temperature-converter': {
      name: 'Temperaturomregner',
      summary: 'Omregn mellem Celsius, Fahrenheit, Kelvin og Rankine.',
      keywords: ['celsius til fahrenheit', 'fahrenheit til celsius', 'kelvin', 'grader omregner'],
    },
    'area-converter': {
      name: 'Arealomregner',
      summary: 'Omregn mellem kvadratmeter, acres, hektar og kvadratfod.',
      keywords: ['kvadratfod til kvadratmeter', 'acres til hektar', 'm2 omregner'],
    },
    'volume-converter': {
      name: 'Rumfangsomregner',
      summary: 'Omregn mellem liter, gallons, kopper, milliliter og mere.',
      keywords: [
        'væske omregner',
        'kopper til ml',
        'gallons til liter',
        'målenheder i madlavning',
        'dl til ml',
      ],
    },
    'speed-converter': {
      name: 'Hastighedsomregner',
      summary: 'Omregn mellem km/t, mph, m/s, knob og Mach.',
      keywords: ['km/t til mph', 'mph til km/t', 'knob til km/t', 'm/s til km/t'],
    },
    'data-size-converter': {
      name: 'Datastørrelsesomregner',
      summary: 'Omregn bit, byte, KB, MB, GB, TB og de binære KiB, MiB, GiB.',
      keywords: ['mb til gb', 'gb til mb', 'filstørrelse omregner', 'lagerplads omregner'],
    },
    'pressure-converter': {
      name: 'Trykomregner',
      summary: 'Omregn mellem pascal, bar, psi, atmosfærer og mmHg.',
      keywords: ['psi til bar', 'bar til psi', 'tryk omregner'],
    },
    'energy-converter': {
      name: 'Energiomregner',
      summary: 'Omregn mellem joule, kalorier, kWh og BTU.',
      keywords: ['kalorier til joule', 'kwh til joule', 'kalorier til kj'],
    },
    'time-converter': {
      name: 'Tidsomregner',
      summary: 'Omregn mellem sekunder, minutter, timer, dage, uger og år.',
      keywords: ['timer til minutter', 'dage til timer', 'sekunder omregner'],
    },
    'angle-converter': {
      name: 'Vinkelomregner',
      summary: 'Omregn mellem grader, radianer, gon og omdrejninger.',
      keywords: ['grader til radianer', 'radianer til grader', 'vinkel omregner'],
    },
    'power-converter': {
      name: 'Effektomregner',
      summary: 'Omregn mellem watt, kilowatt og hestekræfter.',
      keywords: ['hk til kw', 'kw til hk', 'hestekræfter'],
    },
    'scientific-calculator': {
      name: 'Videnskabelig lommeregner',
      summary: 'Trigonometri, logaritmer, potenser og hukommelse i en lommeregner, du kan skrive i.',
      keywords: ['lommeregner', 'trigonometri lommeregner', 'sin cos tan', 'matematik lommeregner'],
    },
    'graphing-calculator': {
      name: 'Grafregner',
      summary: 'Tegn funktioner, tilføj skydere, og aflæs værdier på grafen.',
      keywords: ['funktionstegner', 'tegn graf', 'tegn funktion', 'graftegner', 'desmos-alternativ'],
    },
    'percentage-calculator': {
      name: 'Procentregner',
      summary: 'X % af Y, hvor mange procent, procentændring og mere samlet på én side.',
      keywords: ['procent', 'hvor mange procent', 'procent af et tal', 'beregn procent'],
    },
    'percentage-change-calculator': {
      name: 'Procentændring',
      summary: 'Find den procentvise stigning eller nedgang fra ét tal til et andet.',
      keywords: ['procentvis ændring', 'procentvis stigning', 'procentvis nedgang', 'beregn procentændring'],
    },
    'percentage-increase-calculator': {
      name: 'Læg procent til',
      summary: 'Læg en procentdel til et tal.',
      keywords: ['læg procent til', 'øg med procent', 'tillæg i procent', 'avance'],
    },
    'percentage-decrease-calculator': {
      name: 'Træk procent fra',
      summary: 'Træk en procentdel fra et tal.',
      keywords: ['træk procent fra', 'nedsæt med procent', 'rabat i procent'],
    },
    'percentage-difference-calculator': {
      name: 'Procentforskel',
      summary: 'Find, hvor langt to tal er fra hinanden i procent.',
      keywords: ['procentvis forskel', 'relativ forskel', 'forskel i procent'],
    },
    'age-calculator': {
      name: 'Aldersberegner',
      summary: 'Din præcise alder i år, måneder og dage og din næste fødselsdag.',
      keywords: ['hvor gammel er jeg', 'fødselsdato beregner', 'beregn alder', 'nedtælling til fødselsdag'],
    },
    'date-difference-calculator': {
      name: 'Datoforskel',
      summary: 'Dage, uger, måneder og år mellem to datoer.',
      keywords: ['dage mellem datoer', 'datoberegner', 'hvor mange dage til', 'antal dage mellem to datoer'],
    },
    'add-days-to-date': {
      name: 'Læg dage til en dato',
      summary: 'Læg dage, uger, måneder eller år til en dato, eller træk dem fra.',
      keywords: ['datoberegner', 'dage fra dato', 'hvilken dato er om 90 dage', 'læg dage til dato'],
    },
    'working-days-calculator': {
      name: 'Arbejdsdagsberegner',
      summary: 'Tæl hverdage mellem datoer, eller læg arbejdsdage til, med helligdage.',
      keywords: ['hverdage', 'arbejdsdage', 'antal arbejdsdage', 'hverdage mellem datoer'],
    },
    'week-number-calculator': {
      name: 'Ugenummer',
      summary: 'Find ISO-ugenummer og dag i året for en vilkårlig dato.',
      keywords: ['hvilken uge er det', 'ugenummer', 'iso-uge', 'dag i året'],
    },
    'bmi-calculator': {
      name: 'BMI-beregner',
      summary: 'Beregn dit kropsmasseindeks og vægtintervallet for din højde.',
      keywords: ['kropsmasseindeks', 'bmi', 'normalvægt', 'beregn bmi'],
    },
    'loan-calculator': {
      name: 'Låneberegner',
      summary: 'Månedlig ydelse, samlet rente og en komplet afdragsplan.',
      keywords: ['lån beregner', 'afdragsplan', 'månedlig ydelse', 'lånekalkulator'],
    },
    'emi-calculator': {
      name: 'EMI-beregner',
      summary: 'Find din månedlige ydelse på et lån, og se fordelingen af rente.',
      keywords: ['månedlig ydelse', 'billån emi', 'boliglån emi', 'emi lån'],
    },
    'mortgage-calculator': {
      name: 'Boliglånsberegner',
      summary: 'Månedlig ydelse på boliglån med ejendomsskat, forsikring og gebyrer.',
      keywords: ['boliglån', 'realkreditlån beregner', 'månedlig ydelse bolig', 'huslån'],
    },
    'compound-interest-calculator': {
      name: 'Renters rente-beregner',
      summary: 'Se, hvordan opsparing vokser med rente og faste indbetalinger.',
      keywords: ['renters rente', 'opsparingsberegner', 'investeringsvækst', 'rente beregner'],
    },
    'discount-calculator': {
      name: 'Rabatberegner',
      summary: 'Prisen efter udsalgsrabat, med moms hvis du har brug for det.',
      keywords: ['udsalgspris', 'procent rabat', 'tilbudspris', 'beregn rabat'],
    },
    'tip-calculator': {
      name: 'Drikkepengeberegner',
      summary: 'Find drikkepengene, og del regningen mellem vennerne.',
      keywords: ['del regningen', 'drikkepenge', 'split regning', 'regningsdeler'],
    },
    'salary-converter': {
      name: 'Løn- og timelønsomregner',
      summary: 'Omregn timeløn til årsløn og tilbage, med et bud på udbetalt løn.',
      keywords: ['timeløn til månedsløn', 'årsløn', 'timeløn', 'løn omregner'],
    },
    'profit-margin-calculator': {
      name: 'Avanceberegner',
      summary: 'Fortjeneste, dækningsgrad og avance ud fra kostpris og salgspris.',
      keywords: ['avanceberegner', 'dækningsgrad', 'bruttoavance', 'salgspris', 'fortjeneste beregner'],
    },
    'break-even-calculator': {
      name: 'Break-even-beregner',
      summary: 'Hvor mange enheder du skal sælge for at dække dine omkostninger.',
      keywords: ['break even', 'nulpunkt', 'dækningspunkt', 'break even punkt'],
    },
    'roi-calculator': {
      name: 'ROI-beregner',
      summary: 'Afkast af investering som procent.',
      keywords: ['roi', 'afkast', 'afkast af investering', 'beregn roi'],
    },
    'fraction-calculator': {
      name: 'Brøkregner',
      summary: 'Læg sammen, træk fra, gang og divider brøker og blandede tal.',
      keywords: ['forkort brøker', 'blandede tal', 'brøk til decimaltal', 'regn med brøker'],
    },
    'quadratic-equation-solver': {
      name: 'Andengradsligning',
      summary: 'Løs ax² + bx + c = 0 trin for trin, også med komplekse rødder.',
      keywords: ['andengradsligning', 'diskriminant', 'rødder', 'parabel toppunkt', 'løs andengradsligning'],
    },
    'linear-equation-solver': {
      name: 'Ligningssystem',
      summary: 'Løs systemer af lineære ligninger med 2 til 6 ubekendte.',
      keywords: ['ligninger med to ubekendte', 'ligningssystem', 'løs ligningssystem', 'simultane ligninger'],
    },
    'matrix-calculator': {
      name: 'Matrixregner',
      summary: 'Læg sammen, gang, transponér, inverter og find determinanter for matricer.',
      keywords: ['determinant', 'invers matrix', 'matrixmultiplikation', 'matricer'],
    },
    'permutation-combination-calculator': {
      name: 'Permutationer og kombinationer',
      summary: 'nPr, nCr og fakultet, eksakt i enhver størrelse.',
      keywords: ['ncr', 'npr', 'fakultet', 'kombinationer', 'kombinatorik'],
    },
    'prime-factorization-calculator': {
      name: 'Primfaktorisering',
      summary: 'Del et tal op i primfaktorer, og tjek om det er et primtal.',
      keywords: ['primtal', 'er det et primtal', 'primfaktorer', 'primtalstjek'],
    },
    'statistics-calculator': {
      name: 'Statistikberegner',
      summary: 'Middelværdi, median, typetal, kvartiler og standardafvigelse for et vilkårligt datasæt.',
      keywords: [
        'deskriptiv statistik',
        'gennemsnit beregner',
        'median beregner',
        'variationsbredde',
        'typetal',
      ],
    },
    'standard-deviation-calculator': {
      name: 'Standardafvigelse',
      summary: 'Standardafvigelse og varians for stikprøve og population, med mellemregning.',
      keywords: ['varians beregner', 'spredning', 'standardafvigelse beregner', 'std'],
    },
    'number-base-converter': {
      name: 'Talsystemomregner',
      summary: 'Omregn mellem binær, oktal, decimal, hex og enhver base op til 36.',
      keywords: ['binær til decimal', 'hex til decimal', 'decimal til binær', 'talsystem'],
    },
    'currency-converter': {
      name: 'Valutaomregner',
      summary: 'Omregn penge med daglige valutakurser, gemt til brug uden net.',
      keywords: ['valutakurser', 'valuta', 'omregn valuta', 'valutaomregning', 'kurs'],
    },
    // Dev & Data
    'json-formatter': {
      name: 'JSON-formatering',
      summary: 'Formatér JSON pænt med præcis linje og kolonne for hver fejl.',
      keywords: ['json beautify', 'pæn json', 'indryk json', 'json viewer', 'formater json'],
    },
    'json-validator': {
      name: 'JSON-validator',
      summary: 'Tjek JSON, og se præcis, hvor den går i stykker, med forståelige ord.',
      keywords: ['json lint', 'json syntaks', 'tjek json', 'json fejl', 'valider json'],
    },
    'json-minifier': {
      name: 'JSON-minimering',
      summary: 'Fjern mellemrum fra JSON, så den bliver så lille som muligt.',
      keywords: ['komprimer json', 'minify json', 'kompakt json'],
    },
    'json-to-csv': {
      name: 'JSON til CSV',
      summary: 'Lav en JSON-liste om til en CSV-fil, der åbner i Excel eller Sheets.',
      keywords: ['konverter json til csv', 'excel', 'regneark', 'json til excel'],
    },
    'csv-to-json': {
      name: 'CSV til JSON',
      summary: 'Konvertér CSV-rækker til et JSON-array med automatisk genkendelse af skilletegn.',
      keywords: ['konverter csv til json', 'excel til json', 'tsv', 'csv til json online'],
    },
    'json-to-yaml': {
      name: 'JSON til YAML',
      summary: 'Konvertér JSON til ren YAML med ét klik.',
      keywords: ['konverter json til yaml', 'yml', 'json til yaml online'],
    },
    'yaml-to-json': {
      name: 'YAML til JSON',
      summary: 'Konvertér YAML (også med flere dokumenter) til formateret JSON.',
      keywords: ['konverter yaml til json', 'yml', 'yaml til json online'],
    },
    'json-to-typescript': {
      name: 'JSON til TypeScript',
      summary: 'Lav TypeScript-typer ud fra et JSON-eksempel.',
      keywords: ['interface', 'typer', 'ts', 'quicktype', 'json til ts'],
    },
    'json-sort-keys': {
      name: 'JSON-nøglesortering',
      summary: 'Sortér alle nøgler i en JSON-fil alfabetisk.',
      keywords: ['sortér json', 'alfabetisk', 'sortér nøgler'],
    },
    'base64-encode': {
      name: 'Base64-kodning',
      summary: 'Kod tekst eller en vilkårlig fil til Base64, standard eller URL-sikker.',
      keywords: ['encoder', 'base64 billede', 'data-uri', 'kod til base64'],
    },
    'base64-decode': {
      name: 'Base64-afkodning',
      summary: 'Afkod Base64 til tekst, eller download den som en fil.',
      keywords: ['decoder', 'base64 til tekst', 'base64 til fil', 'afkod base64'],
    },
    'url-encode': {
      name: 'URL-kodning',
      summary: 'Procentkod tekst, så den er sikker i et link.',
      keywords: ['procentkodning', 'urlencode', 'escape url', 'kod url'],
    },
    'url-decode': {
      name: 'URL-afkodning',
      summary: 'Afkod %20 og anden procentkodet tekst.',
      keywords: ['procentafkodning', 'urldecode', 'afkod url'],
    },
    'html-entities-encoder': {
      name: 'Kod HTML-enheder',
      summary: 'Escape < > & og citationstegn, så tekst er sikker i HTML.',
      keywords: ['escape html', 'html escape', 'html-enheder', 'html entities'],
    },
    'html-entities-decoder': {
      name: 'Afkod HTML-enheder',
      summary: 'Lav &amp; &lt; &#39; og andre enheder om til tekst igen.',
      keywords: ['unescape html', 'afkod html-enheder', 'html decode'],
    },
    'jwt-decoder': {
      name: 'JWT-afkoder',
      summary: 'Læs header og payload i et JSON Web Token uden at sende det nogen steder.',
      keywords: ['jwt', 'token', 'bearer', 'afkod jwt', 'claims'],
    },
    'hash-generator': {
      name: 'Hash-generator',
      summary: 'MD5-, SHA-1-, SHA-256-, SHA-512-, SHA-3- og BLAKE3-hashes af en vilkårlig tekst.',
      keywords: ['checksum', 'kontrolsum', 'md5', 'sha256', 'lav hash'],
    },
    'md5-hash-generator': {
      name: 'MD5-hash',
      summary: 'Få MD5-hashen af en tekst eller en fil.',
      keywords: ['md5 checksum', 'md5 online', 'md5 generator'],
    },
    'sha256-hash-generator': {
      name: 'SHA-256-hash',
      summary: 'Få SHA-256-hashen af en tekst eller en fil.',
      keywords: ['sha256 checksum', 'sha-256', 'sha256 generator'],
    },
    'hmac-generator': {
      name: 'HMAC-generator',
      summary: 'Signér en besked med en hemmelig nøgle med HMAC-SHA256 og andre.',
      keywords: ['hmac sha256', 'signatur', 'hash med nøgle', 'hmac online'],
    },
    'file-checksum': {
      name: 'Filchecksum',
      summary: 'Beregn og tjek hashen for en vilkårlig fil, også på flere gigabyte.',
      keywords: ['filhash', 'tjek download', 'sha256 fil', 'md5 fil', 'kontrolsum'],
    },
    'uuid-generator': {
      name: 'UUID-generator',
      summary: 'Lav UUID v4 og v7, en eller tusindvis ad gangen.',
      keywords: ['guid', 'uuid v4', 'uuid v7', "mange uuid'er"],
    },
    'nanoid-generator': {
      name: 'NanoID-generator',
      summary: "Lav korte, URL-sikre tilfældige id'er med din egen længde og dit eget alfabet.",
      keywords: ['nano id', 'kort id', 'tilfældig streng'],
    },
    'ulid-generator': {
      name: 'ULID-generator',
      summary: "Lav sorterbare ULID'er, og læs tidspunktet inde i dem.",
      keywords: ['ulid', 'sorterbart id', 'lav ulid'],
    },
    'unix-timestamp-converter': {
      name: 'Unix-tidsomregner',
      summary: 'Omregn Unix-tid til en dato og tilbage, i en vilkårlig tidszone.',
      keywords: ['epoch', 'timestamp', 'epoch omregner', 'millisekunder', 'unix timestamp'],
    },
    'regex-tester': {
      name: 'Regex-tester',
      summary: 'Test regulære udtryk live, med grupper, forklaringer og erstat.',
      keywords: ['regexp', 'regulært udtryk', 'regex forklaring', 'regex match', 'test regex'],
    },
    'cron-expression-explainer': {
      name: 'Cron-forklarer',
      summary: 'Forklar en cron-plan med ord, og list de næste kørselstidspunkter.',
      keywords: ['crontab', 'cron-hjælp', 'cron generator', 'tidsplan', 'forklar cron'],
    },
    'api-tester': {
      name: 'API-tester',
      summary: 'Send HTTP-forespørgsler, og læs svaret: parametre, headers, body, godkendelse og cURL.',
      keywords: [
        'rest-klient',
        'http-klient',
        'rest api tester',
        'curl',
        'api-forespørgsel',
        'test api online',
      ],
    },
    'xml-formatter': {
      name: 'XML-formatering',
      summary: 'Formatér og valider XML.',
      keywords: ['xml validator', 'pæn xml', 'formater xml'],
    },
    'sql-formatter': {
      name: 'SQL-formatering',
      summary: 'Formatér og minimer SQL-forespørgsler.',
      keywords: ['sql beautifier', 'pæn sql', 'formater sql'],
    },
    'code-beautifier': {
      name: 'HTML-, CSS- og JS-formatering',
      summary: 'Formatér og minimer HTML, CSS og JavaScript.',
      keywords: ['html formatter', 'css formatter', 'js minifier', 'kodeformatering'],
    },
    'csv-viewer': {
      name: 'CSV-viser og -editor',
      summary: 'Åbn, sortér, filtrér og rediger CSV-filer.',
      keywords: ['csv-editor', 'åbn csv', 'rens csv', 'csv viewer'],
    },
    'csv-charts': {
      name: 'CSV-diagrammer',
      summary: 'Lav et hurtigt diagram ud fra en CSV-fil.',
      keywords: ['diagram fra csv', 'graf fra csv', 'csv til diagram'],
    },
    'mock-data-generator': {
      name: 'Testdatagenerator',
      summary: 'Lav falske navne, adresser og rækker som JSON eller CSV.',
      keywords: ['falske data', 'testdata', 'faker', 'mock data'],
    },
    'http-status-codes': {
      name: 'HTTP-statuskoder',
      summary: 'Søgbar oversigt over alle HTTP-statuskoder.',
      keywords: ['404', '500', 'http-fejl', 'statuskoder'],
    },
    'curl-to-code': {
      name: 'cURL til kode',
      summary: 'Konvertér en cURL-kommando til fetch, axios eller Python.',
      keywords: ['curl til fetch', 'curl til python', 'konverter curl', 'curl til axios'],
    },
    // Color & Design
    'color-picker': {
      name: 'Farvevælger og farveomregner',
      summary: 'Vælg en farve, og få HEX, RGB, HSL, OKLCH og mere.',
      keywords: ['farveomregner', 'farvevælger', 'pipette', 'hex', 'farvekode'],
    },
    'hex-to-rgb': {
      name: 'HEX til RGB',
      summary: 'Omregn en HEX-farvekode til RGB.',
      keywords: ['hex til rgb omregner', 'rgb', 'hex farvekode til rgb'],
    },
    'rgb-to-hex': {
      name: 'RGB til HEX',
      summary: 'Omregn RGB-værdier til en HEX-farvekode.',
      keywords: ['rgb til hex omregner', 'hex-kode', 'rgb farvekode til hex'],
    },
    'hex-to-hsl': {
      name: 'HEX til HSL',
      summary: 'Omregn en HEX-farvekode til HSL.',
      keywords: ['hsl', 'hex til hsl omregner', 'hex farvekode til hsl'],
    },
    'oklch-converter': {
      name: 'OKLCH-farveomregner',
      summary: 'Omregn en vilkårlig farve til OKLCH, OKLAB og LCH.',
      keywords: ['oklab', 'oklch', 'lch', 'css color 4'],
    },
    'palette-generator': {
      name: 'Palettegenerator',
      summary: 'Byg farvepaletter, der passer sammen, ud fra én farve.',
      keywords: [
        'farvepalet',
        'farveskema',
        'komplementærfarver',
        'farveharmoni',
        'farver der passer sammen',
      ],
    },
    'color-palette-from-image': {
      name: 'Farvepalet fra billede',
      summary: 'Udtræk hovedfarverne fra et vilkårligt foto.',
      keywords: ['farver fra billede', 'farveudtræk', 'dominerende farve', 'find farver i foto'],
    },
    'gradient-generator': {
      name: 'CSS-gradientgenerator',
      summary: "Design lineære, radiale og koniske gradienter, og kopiér CSS'en.",
      keywords: ['css gradient', 'farveovergang', 'lineær gradient', 'konisk gradient', 'baggrund'],
    },
    'contrast-checker': {
      name: 'Kontrasttjek',
      summary: 'Tjek tekst- og baggrundsfarver mod WCAG AA og AAA.',
      keywords: ['wcag', 'tilgængelighed', 'farvekontrast', 'a11y', 'kontrastforhold'],
    },
    'color-shades-generator': {
      name: 'Farvenuancer',
      summary: 'Lav en nuanceskala fra 50 til 950 ud fra en vilkårlig farve.',
      keywords: ['nuancer af farve', 'tailwind-farver', 'farveskala', 'lysere og mørkere farver'],
    },
    'random-color-generator': {
      name: 'Tilfældig farve',
      summary: 'Lav behagelige tilfældige farver.',
      keywords: ['tilfældig hex', 'tilfældig farvevælger', 'farvegenerator'],
    },
    'box-shadow-generator': {
      name: 'CSS box-shadow-generator',
      summary: "Byg bløde skygger i flere lag, og kopiér CSS'en.",
      keywords: ['css skygge', 'drop shadow', 'skygge i lag', 'box shadow'],
    },
    'glassmorphism-generator': {
      name: 'Glassmorphism CSS-generator',
      summary: 'Lav matterede glaseffekter med baggrundsslør.',
      keywords: ['frosted glass', 'backdrop filter', 'glas-ui', 'glaseffekt css'],
    },
    'px-to-rem': {
      name: 'PX til REM',
      summary: 'Omregn pixels til rem og rem til pixels.',
      keywords: ['rem til px', 'css-enheder', 'em', 'px til rem omregner'],
    },
    'type-scale-calculator': {
      name: 'Skriftstørrelseskala',
      summary: 'Lav en modulær skala af skriftstørrelser ud fra en grundstørrelse og et forhold.',
      keywords: ['skriftstørrelser', 'modulær skala', 'typografi', 'type scale'],
    },
    // QR & Generators
    'qr-code-generator': {
      name: 'QR-kodegenerator',
      summary: 'Lav QR-koder til links, tekst, wi-fi, kontakter og mere. Download som SVG.',
      keywords: ['qr-kode', 'lav qr-kode', 'qr generator', 'gratis qr-kode'],
    },
    'url-qr-code': {
      name: 'QR-kode til link',
      summary: 'Lav en vilkårlig webadresse om til en QR-kode.',
      keywords: ['qr-kode til link', 'qr-kode til hjemmeside', 'url til qr-kode'],
    },
    'wifi-qr-code': {
      name: 'QR-kode til wi-fi',
      summary: 'Lad gæster komme på dit wi-fi ved at scanne en QR-kode.',
      keywords: ['wifi qr', 'qr-kode til wifi', 'netværk qr', 'trådløst netværk qr'],
    },
    'vcard-qr-code': {
      name: 'vCard QR-kode',
      summary: 'Del dine kontaktoplysninger med en QR-kode.',
      keywords: ['kontakt qr', 'visitkort qr', 'qr-kode til kontakt'],
    },
    'email-qr-code': {
      name: 'QR-kode til e-mail',
      summary: 'Lav en QR-kode, der åbner en e-mail, klar til at sende.',
      keywords: ['mailto qr', 'qr-kode til mail', 'e-mail qr-kode'],
    },
    'sms-qr-code': {
      name: 'QR-kode til SMS',
      summary: 'Lav en QR-kode, der åbner en sms.',
      keywords: ['sms qr', 'qr-kode til sms', 'tekstbesked qr'],
    },
    'qr-code-scanner': {
      name: 'QR-kodescanner',
      summary: 'Scan en QR-kode med dit kamera eller fra et billede.',
      keywords: ['qr-læser', 'scan qr', 'qr-scanner online', 'læs qr-kode'],
    },
    'invoice-generator': {
      name: 'Fakturagenerator',
      summary: 'Lav en specificeret faktura med moms og rabatter, kun gemt på din enhed.',
      keywords: ['lav faktura', 'gratis faktura', 'faktura skabelon', 'fakturering'],
    },
    'receipt-generator': {
      name: 'Kvitteringsgenerator',
      summary: 'Lav en enkel kvittering.',
      keywords: ['lav kvittering', 'kvittering skabelon', 'kvittering online'],
    },
    'wheel-spinner': {
      name: 'Lykkehjul',
      summary: 'Drej et hjul med navne eller valgmuligheder, og få en retfærdig tilfældig vinder.',
      keywords: ['tilfældigt hjul', 'drej hjulet', 'navnehjul', 'lykkehjul online'],
    },
    'random-name-picker': {
      name: 'Tilfældig navnevælger',
      summary: 'Vælg ét eller flere navne tilfældigt fra en liste.',
      keywords: ['tilfældig vælger', 'lodtrækning', 'konkurrence', 'træk et navn', 'navnetræk'],
    },
    'random-number-generator': {
      name: 'Tilfældigt tal',
      summary: 'Tilfældige tal i et vilkårligt interval, med eller uden gentagelser.',
      keywords: ['talgenerator', 'tilfældigt heltal', 'lottotal', 'tilfældigt tal mellem'],
    },
    'dice-roller': {
      name: 'Terningkast',
      summary: 'Slå med d6, d20 eller andre terninger som 3d8+2.',
      keywords: ['slå med terning', 'd20', 'rollespil terninger', 'kast terning'],
    },
    'coin-flip': {
      name: 'Slå plat eller krone',
      summary: 'Slå plat eller krone med en retfærdig mønt, én eller flere gange.',
      keywords: ['plat eller krone', 'kast en mønt', 'slå mønt'],
    },
    'team-generator': {
      name: 'Tilfældige hold',
      summary: 'Del en liste af navne op i retfærdige tilfældige hold.',
      keywords: ['holdgenerator', 'lav hold', 'tilfældige grupper', 'gruppeinddeling'],
    },
    'utm-link-builder': {
      name: 'UTM-linkbygger',
      summary: 'Tilføj UTM-sporingsparametre til et vilkårligt link.',
      keywords: ['utm builder', 'kampagne-url', 'sporingslink', 'utm-link'],
    },
    'tracking-link-cleaner': {
      name: 'Fjern sporing fra link',
      summary: 'Fjern utm_, fbclid og gclid-sporing fra links.',
      keywords: ['fjern utm', 'rens url', 'fjern sporing', 'fjern tracking fra link'],
    },
    'calendar-event-generator': {
      name: 'Kalenderbegivenhed (ICS)',
      summary: 'Lav en .ics-fil, der lægger en begivenhed ind i enhver kalender.',
      keywords: ['ics-fil', 'tilføj til kalender', 'icalendar', 'lav kalenderbegivenhed'],
    },
    'barcode-generator': {
      name: 'Stregkodegenerator',
      summary: 'Lav Code 128-, EAN- og UPC-stregkoder.',
      keywords: ['stregkode', 'ean', 'upc', 'code128', 'lav stregkode'],
    },
    'signature-maker': {
      name: 'Underskriftsgenerator',
      summary: 'Tegn eller skriv en underskrift, og download en gennemsigtig PNG.',
      keywords: ['digital underskrift', 'signaturgenerator', 'lav underskrift', 'e-signatur'],
    },
    // Privacy & Security
    'password-generator': {
      name: 'Adgangskodegenerator',
      summary: 'Lav stærke tilfældige adgangskoder med din browsers sikre tilfældighedsgenerator.',
      keywords: [
        'tilfældig adgangskode',
        'stærk adgangskode',
        'sikker adgangskode',
        'lav adgangskode',
        'kodeordsgenerator',
      ],
    },
    'password-strength-checker': {
      name: 'Tjek adgangskodens styrke',
      summary: 'Find ud af, hvor længe en adgangskode holder, uden at sende den nogen steder.',
      keywords: ['adgangskodetjek', 'test adgangskode', 'zxcvbn', 'hvor stærk er min kode'],
    },
    'passphrase-generator': {
      name: 'Adgangssætningsgenerator',
      summary: 'Lav adgangssætninger, der er lette at huske, ud fra tilfældige ord.',
      keywords: ['diceware', 'ordkode', 'kode du kan huske', 'adgangssætning'],
    },
    'api-key-generator': {
      name: 'API-nøglegenerator',
      summary: 'Lav tilfældige tokens i hex, Base64 eller bogstaver og tal.',
      keywords: ['tokengenerator', 'hemmelig nøgle', 'tilfældig hex', 'api-token'],
    },
    'text-encryptor': {
      name: 'Krypter og afkrypter tekst',
      summary: 'Krypter en besked med en adgangskode og AES-256. Intet bliver sendt online.',
      keywords: ['aes-kryptering', 'krypter tekst', 'afkrypter tekst', 'sikker besked'],
    },
    'file-encryptor': {
      name: 'Krypter og afkrypter fil',
      summary: 'Lås en vilkårlig fil med en adgangskode og AES-256 direkte i din browser.',
      keywords: ['krypter fil', 'adgangskode på fil', 'afkrypter fil', 'beskyt fil'],
    },
    'metadata-cleaner': {
      name: 'Metadatarenser',
      summary: "Fjern skjulte metadata fra billeder, PDF'er og Office-filer.",
      keywords: ['fjern metadata', 'rens fil', 'slet metadata', 'fjern filoplysninger'],
    },
    'browser-privacy-check': {
      name: 'Privatlivstjek af browser',
      summary: 'Se, hvad din browser afslører om dig.',
      keywords: ['hvilken browser bruger jeg', 'fingeraftryk', 'browser fingerprint', 'privatlivstest'],
    },
    'network-proof-badge': {
      name: 'Netværksbevis',
      summary: 'Live bevis for, at intet bliver uploadet, mens du bruger et værktøj.',
      keywords: ['ingen upload', 'bevis for privatliv', 'uploades ikke', 'privatliv bevis'],
    },
    // Time & Focus
    'pomodoro-timer': {
      name: 'Pomodoro-timer',
      summary: 'Fokus- og pausecyklusser med en lyd i slutningen af hver, i din browser.',
      keywords: ['pomodoro-teknikken', 'lærings-timer', 'fokus-timer', '25 minutters timer', 'pomodoro'],
    },
    'countdown-timer': {
      name: 'Nedtælling',
      summary: 'Tæl ned til en dato, og del linket med et navn på begivenheden.',
      keywords: ['nedtælling til dato', 'dage til', 'nedtælling til begivenhed', 'nedtælling til jul'],
    },
    'online-timer': {
      name: 'Online timer',
      summary: 'Sæt en timer på minutter eller timer, med pause og en alarm.',
      keywords: ['timer', 'køkkentimer', 'alarm', 'sæt en timer', 'nedtællingsur'],
    },
    'world-clock': {
      name: 'Verdensur',
      summary: 'Se klokken i en vilkårlig by, flere ad gangen side om side.',
      keywords: ['tid i byer', 'klokken verden over', 'ur', 'hvad er klokken i'],
    },
    'time-zone-converter': {
      name: 'Tidszoneomregner',
      summary: 'Omregn et klokkeslæt fra én zone til en anden, med sommertid håndteret.',
      keywords: ['tidszone omregner', 'omregn tid', 'tidsforskel', 'cet til est', 'gmt omregner'],
    },
    'meeting-planner': {
      name: 'Mødeplanlægger',
      summary: 'Find de tidspunkter, der passer alle, på tværs af tidszoner.',
      keywords: [
        'bedste tidspunkt til møde',
        'overlappende tider',
        'planlæg møde på tværs af tidszoner',
        'mødetid',
      ],
    },
    stopwatch: {
      name: 'Stopur',
      summary: 'Et stopur med omgangstider, der bliver ved med at tælle i baggrunden.',
      keywords: ['omgangstider', 'stopur online', 'timer med omgange', 'online stopur'],
    },
    'scratchpad-notes': {
      name: 'Notesblok',
      summary: 'Skriv noter, der gemmes, mens du skriver, med markdown. De forlader aldrig din enhed.',
      keywords: ['notesblok', 'noter online', 'hurtige noter', 'tekstblok'],
    },
    'todo-kanban-board': {
      name: 'Huskeliste og kanban-tavle',
      summary: 'Flyt opgaver mellem kolonner på en tavle, der bor på din enhed.',
      keywords: ['kanban', 'opgavetavle', 'huskeliste', 'to do-liste', 'trello-alternativ'],
    },
    'ambient-sounds': {
      name: 'Fokuslyde',
      summary: 'Regn, støj og binaurale rytmer, der hjælper dig med at koncentrere dig.',
      keywords: ['hvid støj', 'regnlyde', 'fokusmusik', 'binaurale rytmer', 'musik til at læse'],
    },
  },
}
