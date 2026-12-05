import type { RegistryTranslation } from './types'

export const nb: RegistryTranslation = {
  categories: {
    pdf: { name: 'PDF', blurb: 'Slå sammen, del opp, komprimer og signer PDF-er' },
    image: { name: 'Bilder', blurb: 'Konverter, komprimer, endre størrelse på og rydd opp i bilder' },
    media: { name: 'Video og lyd', blurb: 'Klipp, konverter og komprimer video og lyd' },
    convert: { name: 'Konverter og arkiver', blurb: 'Bytt format, og pakk filer i eller ut av ZIP' },
    writing: { name: 'Skriving', blurb: 'Tell, sammenlign, formater og siter tekst' },
    latex: { name: 'LaTeX', blurb: 'Skriv, kompiler og forhåndsvis LaTeX i nettleseren' },
    study: { name: 'Studier', blurb: 'Karakterer, flashcards og studiehjelp' },
    calc: { name: 'Kalkulatorer', blurb: 'Matte, enheter, prosent og datoer' },
    dev: { name: 'Utvikling og data', blurb: 'JSON, kodere, hasher og mer' },
    color: { name: 'Farger og design', blurb: 'Velg, konverter og sjekk farger' },
    generate: { name: 'QR og generatorer', blurb: 'QR-koder, fakturaer og tilfeldige valg' },
    privacy: { name: 'Personvern og sikkerhet', blurb: 'Passord og private filer' },
    time: { name: 'Tid og fokus', blurb: 'Timere, tidssoner og notater' },
  },
  tools: {
    // PDF
    'merge-pdf': {
      name: 'Slå sammen PDF',
      summary: 'Slå sammen flere PDF-er til én fil, i den rekkefølgen du vil.',
      keywords: ['slå sammen pdf-filer', 'kombiner pdf', 'sla sammen pdf', 'merge pdf', 'pdf sammenslåing'],
    },
    'split-pdf': {
      name: 'Del opp PDF',
      summary: 'Del opp en PDF etter sideområder, hver N-te side eller én fil per side.',
      keywords: ['splitt pdf', 'del pdf', 'dele opp pdf', 'skille ut sider', 'split pdf online'],
    },
    'organize-pdf': {
      name: 'Organiser PDF',
      summary: 'Endre rekkefølge, roter, slett og dupliser sider i en sideoversikt.',
      keywords: ['sorter pdf-sider', 'endre siderekkefølge', 'dupliser sider', 'rediger pdf-sider'],
    },
    'reorder-pdf-pages': {
      name: 'Endre rekkefølge på PDF-sider',
      summary: 'Dra sidene i en PDF i ny rekkefølge.',
      keywords: ['flytt sider i pdf', 'bytt rekkefølge pdf', 'sorter sider', 'omorganiser pdf'],
    },
    'rotate-pdf': {
      name: 'Roter PDF',
      summary: 'Drei alle eller noen sider i en PDF 90, 180 eller 270 grader.',
      keywords: ['drei pdf', 'snu pdf-sider', 'pdf på siden', 'pdf opp ned', 'roter pdf online'],
    },
    'delete-pdf-pages': {
      name: 'Slett sider fra PDF',
      summary: 'Fjern sidene du ikke vil ha fra en PDF.',
      keywords: ['fjern sider fra pdf', 'slette pdf-sider', 'fjern side pdf', 'kutt sider'],
    },
    'extract-pdf-pages': {
      name: 'Trekk ut sider fra PDF',
      summary: 'Lagre bare sidene du velger som en ny PDF.',
      keywords: ['hent ut sider fra pdf', 'velg sider pdf', 'lagre enkelte sider', 'ta ut sider'],
    },
    'add-page-numbers-to-pdf': {
      name: 'Legg til sidetall i PDF',
      summary: 'Nummerer PDF-sider som 3 / 10, i, ii, iii eller A, B, C, hvor du vil på siden.',
      keywords: ['sidetall pdf', 'sidenummer pdf', 'nummerer sider', 'paginering', 'romertall', 'bunntekst'],
    },
    'watermark-pdf': {
      name: 'Vannmerke i PDF',
      summary: 'Sett tekst eller en logo på PDF-sider, én gang eller gjentatt, med dekkevne og vinkel.',
      keywords: [
        'legg til vannmerke pdf',
        'stempel pdf',
        'konfidensielt',
        'utkast',
        'logo på pdf',
        'tekst på pdf',
      ],
    },
    'reverse-pdf-pages': {
      name: 'Snu rekkefølgen på PDF-sider',
      summary: 'Snu siderekkefølgen i en PDF så siste side kommer først.',
      keywords: ['baklengs pdf', 'omvendt rekkefølge', 'siste side først', 'snu sider'],
    },
    'n-up-pdf': {
      name: 'Flere PDF-sider per ark',
      summary: 'Skriv ut 2, 4, 6 eller 9 PDF-sider på ett ark for å spare papir.',
      keywords: [
        'flere sider per ark',
        'handout',
        '2 sider per ark',
        '4 sider per ark',
        'samle sider på ett ark',
      ],
    },
    'pdf-to-booklet': {
      name: 'PDF til hefte',
      summary: 'Endre siderekkefølgen så en tosidig utskrift kan brettes til et hefte.',
      keywords: ['skriv ut hefte', 'pdf hefte', 'brosjyre', 'bokutskrift', 'hefteutskrift'],
    },
    'flatten-pdf': {
      name: 'Flat ut PDF',
      summary: 'Gjør skjemafelt om til vanlig sideinnhold så ingen kan redigere dem.',
      keywords: [
        'lås pdf-skjema',
        'fjern skjemafelt',
        'gjør pdf ikke-redigerbar',
        'flatten pdf',
        'fyll ut og lås',
      ],
    },
    'split-pdf-odd-even': {
      name: 'Del PDF i oddetall- og partallssider',
      summary: 'Lagre oddetallssidene og partallssidene i en PDF som to filer.',
      keywords: [
        'oddetallssider',
        'partallssider',
        'kun odde sider',
        'kun partallssider',
        'dobbeltsidig utskrift',
      ],
    },
    'bates-numbering-pdf': {
      name: 'Bates-nummerering for PDF',
      summary: 'Stemple løpende dokumentnumre som DOC-000123 på hver side.',
      keywords: ['bates stempel', 'dokumentnummer', 'juridisk nummerering', 'bilagsnummer', 'batesnummer'],
    },
    'image-to-pdf': {
      name: 'Bilde til PDF',
      summary: 'Gjør JPG-, PNG- og WebP-bilder om til én PDF.',
      keywords: ['bilder til pdf', 'foto til pdf', 'konverter bilde til pdf', 'lag pdf av bilder'],
    },
    'jpg-to-pdf': {
      name: 'JPG til PDF',
      summary: 'Gjør JPG-bilder om til en PDF, med sidestørrelse og marger.',
      keywords: ['jpeg til pdf', 'foto til pdf', 'konverter jpg til pdf', 'jpg til pdf online'],
    },
    'png-to-pdf': {
      name: 'PNG til PDF',
      summary: 'Gjør PNG-bilder om til en PDF, med sidestørrelse og marger.',
      keywords: ['skjermbilde til pdf', 'konverter png til pdf', 'png til pdf online'],
    },
    'pdf-to-jpg': {
      name: 'PDF til JPG',
      summary: 'Lagre hver PDF-side som et JPG-bilde, samlet i en ZIP.',
      keywords: ['pdf til jpeg', 'pdf til bilde', 'konverter pdf til jpg', 'pdf til foto'],
    },
    'pdf-to-png': {
      name: 'PDF til PNG',
      summary: 'Lagre hver PDF-side som et skarpt PNG-bilde, samlet i en ZIP.',
      keywords: ['pdf til bilde', 'pdf til skjermbilde', 'konverter pdf til png'],
    },
    'pdf-to-webp': {
      name: 'PDF til WebP',
      summary: 'Lagre hver PDF-side som et lite WebP-bilde, samlet i en ZIP.',
      keywords: ['pdf til bilde', 'konverter pdf til webp', 'pdf til webp online'],
    },
    'unlock-pdf': {
      name: 'Lås opp PDF',
      summary: 'Fjern passordet på en PDF eller begrensningene for utskrift og kopiering.',
      keywords: [
        'fjern pdf-passord',
        'åpne beskyttet pdf',
        'fjern begrensninger',
        'dekrypter pdf',
        'lås opp pdf',
      ],
    },
    'protect-pdf': {
      name: 'Beskytt PDF',
      summary: 'Lås en PDF med passord og AES-256-kryptering.',
      keywords: ['passordbeskytt pdf', 'krypter pdf', 'lås pdf', 'sikre pdf', 'legg passord på pdf'],
    },
    'compress-pdf': {
      name: 'Komprimer PDF',
      summary: 'Gjør en PDF mindre: tapsfri pakking, sterkere bildekomprimering eller til en størrelse.',
      keywords: [
        'gjør pdf mindre',
        'reduser pdf-størrelse',
        'krymp pdf',
        'optimaliser pdf',
        'pdf for e-post',
      ],
    },
    'compress-pdf-to-1mb': {
      name: 'Komprimer PDF til 1 MB',
      summary: 'Krymp en PDF til den går under 1 MB, for skjemaer og opplasting.',
      keywords: ['pdf under 1 mb', 'reduser pdf til 1 mb', 'grense for opplasting', 'størrelse for e-post'],
    },
    'compress-pdf-to-200kb': {
      name: 'Komprimer PDF til 200 KB',
      summary: 'Krymp en PDF til den går under 200 KB, for strenge opplastingsgrenser.',
      keywords: ['pdf under 200 kb', 'reduser pdf til 200 kb', 'søknad opplasting', 'liten pdf'],
    },
    'pdf-to-text': {
      name: 'PDF til tekst',
      summary: 'Kopier den markerbare teksten ut av en PDF, side for side.',
      keywords: ['trekk ut tekst fra pdf', 'pdf til txt', 'kopier tekst fra pdf', 'les pdf'],
    },
    'sign-pdf': {
      name: 'Signer PDF',
      summary: 'Tegn eller last opp signaturen din og plasser den på en PDF-side.',
      keywords: [
        'signatur på pdf',
        'digital signatur',
        'legg til signatur',
        'signer dokument',
        'underskrift pdf',
      ],
    },
    'edit-pdf-metadata': {
      name: 'Rediger PDF-metadata',
      summary: 'Se og endre tittel, forfatter og emne i en PDF.',
      keywords: ['pdf-egenskaper', 'endre forfatter pdf', 'endre tittel pdf', 'dokumentinfo'],
    },
    'remove-pdf-metadata': {
      name: 'Fjern PDF-metadata',
      summary: 'Fjern forfatter, program og datoer fra en PDF før du deler den.',
      keywords: ['rens metadata', 'anonymiser pdf', 'fjern forfatter fra pdf', 'personvern'],
    },
    'pdf-page-counter': {
      name: 'Sideteller for PDF',
      summary: 'Tell sidene i en PDF og se sidestørrelsen.',
      keywords: ['hvor mange sider pdf', 'antall sider', 'pdf-størrelse', 'pdf-info'],
    },
    'pdf-to-word': {
      name: 'PDF til Word',
      summary: 'Gjør en PDF om til et redigerbart Word-dokument (tekst og enkel layout).',
      keywords: ['pdf til docx', 'konverter pdf til word', 'redigerbar pdf', 'pdf til word online'],
    },
    'word-to-pdf': {
      name: 'Word til PDF',
      summary: 'Gjør et Word-dokument om til en PDF med overskrifter, lister, tabeller og bilder.',
      keywords: ['docx til pdf', 'doc til pdf', 'konverter word til pdf', 'lagre word som pdf'],
    },
    'document-scanner': {
      name: 'Dokumentskanner',
      summary: 'Skann papir med kameraet: rett opp sider, rydd dem og lagre én PDF.',
      keywords: [
        'skann dokument',
        'skanner på mobil',
        'skann til pdf',
        'kameraskanner',
        'skann kvittering',
        'foto til pdf',
      ],
    },
    'ocr-pdf': {
      name: 'OCR for PDF',
      summary: 'Gjør en skannet PDF søkbar og kopierbar. Leser 17 språk på enheten din.',
      keywords: [
        'søkbar pdf',
        'skannet pdf',
        'bilde til tekst',
        'tekstgjenkjenning',
        'ocr',
        'kopier tekst fra skannet pdf',
      ],
    },
    'pdf-editor': {
      name: 'PDF-redigering',
      summary: 'Rediger ordene i en PDF, merk opp, signer, sladd private deler og flytt sider.',
      keywords: [
        'rediger pdf',
        'rediger tekst i pdf',
        'kommenter pdf',
        'legg til tekst i pdf',
        'pdf-editor',
        'sladd pdf',
      ],
    },
    'crop-pdf': {
      name: 'Beskjær PDF',
      summary: 'Trim margene på PDF-sider.',
      keywords: ['trim pdf', 'fjern marger', 'klipp pdf', 'endre sidestørrelse'],
    },
    'redact-pdf': {
      name: 'Sladd PDF',
      summary: 'Sladd privat tekst og områder i en PDF for godt.',
      keywords: [
        'sverte tekst',
        'skjul tekst i pdf',
        'sensurer pdf',
        'fjern tekst fra pdf',
        'sladd dokument',
        'sladde pdf',
      ],
    },
    'compare-pdfs': {
      name: 'Sammenlign PDF-er',
      summary: 'Finn ord- og sideendringer mellom to versjoner av en PDF.',
      keywords: ['pdf diff', 'forskjeller mellom pdf-er', 'sammenlign to pdf-filer', 'finn endringer pdf'],
    },
    // Image
    'image-converter': {
      name: 'Bildekonverterer',
      summary: 'Konverter mellom JPG, PNG, WebP, AVIF, BMP og ICO. Ingenting lastes opp.',
      keywords: ['konverter bilde', 'endre bildeformat', 'bildekonvertering', 'jpeg', 'png', 'webp'],
    },
    'heic-to-jpg': {
      name: 'HEIC til JPG',
      summary: 'Gjør iPhone-bilder i HEIC om til JPG som kan åpnes overalt.',
      keywords: ['heic til jpeg', 'iphone-bilde', 'heif', 'konverter heic', 'heic til jpg online'],
    },
    'heic-to-png': {
      name: 'HEIC til PNG',
      summary: 'Konverter iPhone-bilder i HEIC til tapsfri PNG.',
      keywords: ['heif til png', 'iphone-bilde', 'konverter heic til png'],
    },
    'png-to-jpg': {
      name: 'PNG til JPG',
      summary: 'Konverter PNG til en mindre JPG, med bakgrunn der bildet er gjennomsiktig.',
      keywords: ['png til jpeg', 'konverter png', 'png til jpg online'],
    },
    'jpg-to-png': {
      name: 'JPG til PNG',
      summary: 'Konverter JPG-bilder til tapsfri PNG.',
      keywords: ['jpeg til png', 'konverter jpg', 'jpg til png online'],
    },
    'webp-to-jpg': {
      name: 'WebP til JPG',
      summary: 'Konverter WebP-bilder til JPG som fungerer i alle apper.',
      keywords: ['webp til jpeg', 'konverter webp', 'webp til jpg online'],
    },
    'webp-to-png': {
      name: 'WebP til PNG',
      summary: 'Konverter WebP-bilder til PNG og behold gjennomsiktigheten.',
      keywords: ['konverter webp', 'webp til png online', 'webp til bilde'],
    },
    'png-to-webp': {
      name: 'PNG til WebP',
      summary: 'Gjør PNG-filer mye mindre som WebP, med gjennomsiktighet i behold.',
      keywords: ['konverter png', 'mindre png', 'png til webp online'],
    },
    'jpg-to-webp': {
      name: 'JPG til WebP',
      summary: 'Konverter JPG-bilder til mindre WebP-filer.',
      keywords: ['jpeg til webp', 'konverter jpg', 'jpg til webp online'],
    },
    'avif-to-jpg': {
      name: 'AVIF til JPG',
      summary: 'Konverter AVIF-bilder til JPG som åpnes overalt.',
      keywords: ['avif til jpeg', 'konverter avif', 'avif til jpg online'],
    },
    'avif-to-png': {
      name: 'AVIF til PNG',
      summary: 'Konverter AVIF-bilder til PNG.',
      keywords: ['konverter avif', 'avif til png online', 'avif til bilde'],
    },
    'jpg-to-avif': {
      name: 'JPG til AVIF',
      summary: 'Gjør bilder mindre med AVIF, det minste bildeformatet for nettet.',
      keywords: ['png til avif', 'konverter til avif', 'jpg til avif online'],
    },
    'gif-to-png': {
      name: 'GIF til PNG',
      summary: 'Lagre første bilderute i en GIF som PNG.',
      keywords: ['gif til jpg', 'gif første bilde', 'gif til bilde', 'konverter gif'],
    },
    'bmp-to-png': {
      name: 'BMP til PNG',
      summary: 'Konverter gamle BMP-bilder til kompakt PNG.',
      keywords: ['bmp til jpg', 'bitmap', 'konverter bmp'],
    },
    'image-to-bmp': {
      name: 'Bilde til BMP',
      summary: 'Konverter et hvilket som helst bilde til en 24-bits BMP-fil.',
      keywords: ['png til bmp', 'jpg til bmp', 'konverter til bmp'],
    },
    'image-to-ico': {
      name: 'Bilde til ICO',
      summary: 'Lag et Windows- eller nettleserikon (ICO) av et hvilket som helst bilde.',
      keywords: ['png til ico', 'jpg til ico', 'ikonlager', 'lag ikon'],
    },
    'compress-image': {
      name: 'Komprimer bilde',
      summary: 'Gjør JPG-, PNG-, WebP- og AVIF-filer mindre og se størrelsen før og etter.',
      keywords: [
        'bildekomprimering',
        'reduser bildestørrelse',
        'gjør bilde mindre',
        'optimaliser bilde',
        'komprimer foto',
      ],
    },
    'batch-compress-images': {
      name: 'Komprimer flere bilder',
      summary: 'Gjør mange bilder mindre samtidig og last dem ned samlet som ZIP.',
      keywords: [
        'komprimer mange bilder',
        'masse-komprimering',
        'komprimer bilder samtidig',
        'komprimer flere bilder',
      ],
    },
    'compress-jpg': {
      name: 'Komprimer JPG',
      summary: 'Gjør JPG-bilder mindre med MozJPEG, uten å miste skarpheten.',
      keywords: ['komprimer jpeg', 'reduser jpg-størrelse', 'gjør jpg mindre', 'jpg komprimering'],
    },
    'compress-png': {
      name: 'Komprimer PNG',
      summary: 'Tapsfri PNG-optimalisering: mindre filer, identiske piksler.',
      keywords: ['reduser png-størrelse', 'optimaliser png', 'gjør png mindre', 'png komprimering'],
    },
    'compress-webp': {
      name: 'Komprimer WebP',
      summary: 'Gjør WebP-bilder mindre og sammenlign størrelsen.',
      keywords: ['reduser webp-størrelse', 'gjør webp mindre', 'webp komprimering'],
    },
    'compress-image-to-100kb': {
      name: 'Komprimer bilde til 100 KB',
      summary: 'Krymp et bilde til under 100 KB, med best mulig kvalitet innenfor grensen.',
      keywords: ['bilde under 100 kb', 'reduser bilde til 100 kb', 'gjør bilde til 100 kb', 'bilde til kb'],
    },
    'compress-image-to-200kb': {
      name: 'Komprimer bilde til 200 KB',
      summary: 'Krymp et bilde til under 200 KB, med best mulig kvalitet innenfor grensen.',
      keywords: ['bilde under 200 kb', 'reduser bilde til 200 kb', 'gjør bilde til 200 kb'],
    },
    'resize-image': {
      name: 'Endre bildestørrelse',
      summary: 'Endre størrelsen på bilder i piksler, prosent eller forvalg, ett eller flere om gangen.',
      keywords: [
        'endre størrelse på bilde',
        'skaler bilde',
        'bildestørrelse',
        'forminsk bilde',
        'gjør bilde mindre',
      ],
    },
    'batch-resize-images': {
      name: 'Endre størrelse på flere bilder',
      summary: 'Endre størrelsen på mange bilder samtidig til én størrelse, og last dem ned som ZIP.',
      keywords: [
        'endre størrelse på mange bilder',
        'masse-endring av størrelse',
        'skaler flere bilder',
        'endre størrelse samtidig',
      ],
    },
    'watermark-image': {
      name: 'Vannmerke på bilde',
      summary: 'Legg til tekst eller en logo på bilder, i et hjørne eller gjentatt, med dekkevne.',
      keywords: [
        'legg til vannmerke på bilde',
        'vannmerke foto',
        'tekst på bilde',
        'logo på bilde',
        'stempel',
      ],
    },
    'social-image-resizer': {
      name: 'Bildestørrelse for sosiale medier',
      summary: 'Tilpass bildet til Instagram, Story, YouTube, X og LinkedIn med ett klikk.',
      keywords: [
        'instagram-størrelse',
        'youtube-miniatyr størrelse',
        'story-størrelse',
        'størrelse på delingsbilde',
        'bilde til sosiale medier',
      ],
    },
    'crop-image': {
      name: 'Beskjær bilde',
      summary: 'Beskjær et bilde til et valgfritt område eller format som 1:1, 4:5 eller 16:9.',
      keywords: ['klipp bilde', 'beskjær foto', 'bildebeskjæring', 'sideforhold', 'kutt bilde'],
    },
    'passport-photo-maker': {
      name: 'Passfoto',
      summary: 'Beskjær et bilde til pass- og visumformat, klart til utskrift.',
      keywords: ['passbilde', 'størrelse på passfoto', 'visumbilde', 'bilde til pass', 'id-foto'],
    },
    'rotate-image': {
      name: 'Roter bilde',
      summary: 'Drei et bilde 90 grader eller i en valgfri vinkel.',
      keywords: ['drei bilde', 'roter foto', 'snu bilde', 'rett opp bilde'],
    },
    'flip-image': {
      name: 'Speilvend bilde',
      summary: 'Speilvend et bilde vannrett eller loddrett.',
      keywords: ['speil bilde', 'vend bilde', 'speilvend foto', 'snu bilde speilvendt'],
    },
    'exif-remover': {
      name: 'Fjern EXIF',
      summary: 'Fjern posisjon, kamera og andre skjulte data fra bilder, uten å lagre dem på nytt.',
      keywords: [
        'fjern metadata fra bilde',
        'fjern exif-data',
        'fjern gps fra bilde',
        'fjern posisjon',
        'bilde personvern',
      ],
    },
    'exif-viewer': {
      name: 'EXIF-viser',
      summary: 'Se kamera, dato, innstillinger og GPS-posisjon som er skjult i et bilde.',
      keywords: [
        'metadata i bilde',
        'bildeinformasjon',
        'exif-data',
        'gps-posisjon i bilde',
        'hvor ble bildet tatt',
      ],
    },
    'svg-to-png': {
      name: 'SVG til PNG',
      summary: 'Gjør en SVG om til PNG i valgfri størrelse, med gjennomsiktighet.',
      keywords: ['konverter svg', 'svg til bilde', 'rasteriser svg', 'svg til png online'],
    },
    'svg-to-jpg': {
      name: 'SVG til JPG',
      summary: 'Gjør en SVG om til JPG i valgfri størrelse.',
      keywords: ['svg til jpeg', 'konverter svg', 'svg til jpg online'],
    },
    'favicon-generator': {
      name: 'Favicon-generator',
      summary: 'Lag et helt favicon-sett av ett bilde: ICO, PNG-er, manifest og HTML.',
      keywords: ['lag favicon', 'png til favicon', 'apple touch icon', 'nettstedsikon', 'favicon.ico'],
    },
    'remove-background': {
      name: 'Fjern bakgrunn',
      summary: 'Fjern bakgrunnen med KI på enheten. Gjennomsiktig PNG, ny farge eller uskarphet.',
      keywords: [
        'fjern bakgrunn fra bilde',
        'gjennomsiktig bakgrunn',
        'frilegg',
        'klipp ut bilde',
        'bytt bakgrunn',
        'gjør bakgrunnen gjennomsiktig',
      ],
    },
    'image-to-text': {
      name: 'Bilde til tekst (OCR)',
      summary: 'Kopier teksten ut av bilder og skjermbilder på 17 språk, på enheten din.',
      keywords: [
        'ocr',
        'skann tekst',
        'foto til tekst',
        'skjermbilde til tekst',
        'trekk ut tekst fra bilde',
        'tekstgjenkjenning',
      ],
    },
    'image-upscaler': {
      name: 'Bildeforstørrer',
      summary: 'Forstørr bilder 2x eller 4x med KI, på enheten din.',
      keywords: [
        'forstørr bilde',
        'øk bildeoppløsning',
        'forbedre bilde',
        'ki-oppskalering',
        'oppskaler bilde',
      ],
    },
    // Video & Audio
    'video-converter': {
      name: 'Videokonverterer',
      summary: 'Konverter video til MP4, WebM, MOV eller MKV i nettleseren. Ingenting lastes opp.',
      keywords: ['konverter video', 'endre videoformat', 'videoformat konverterer', 'mp4', 'webm', 'mov'],
    },
    'mov-to-mp4': {
      name: 'MOV til MP4',
      summary: 'Gjør iPhone- og QuickTime-videoer i MOV om til MP4 som spilles overalt.',
      keywords: ['konverter mov', 'iphone-video til mp4', 'quicktime til mp4', 'mov til mp4 online'],
    },
    'mp4-to-webm': {
      name: 'MP4 til WebM',
      summary: 'Konverter MP4 til WebM, et lite videoformat laget for nettsider.',
      keywords: ['konverter mp4 til webm', 'webm konverterer', 'mp4 til webm online'],
    },
    'webm-to-mp4': {
      name: 'WebM til MP4',
      summary: 'Gjør WebM-videoer og skjermopptak om til MP4 for alle avspillere.',
      keywords: ['konverter webm', 'webm til mp4 konverterer', 'webm til mp4 online'],
    },
    'mkv-to-mp4': {
      name: 'MKV til MP4',
      summary: 'Konverter MKV-videoer til MP4 så mobiler og TV-er kan spille dem.',
      keywords: ['konverter mkv', 'matroska til mp4', 'mkv til mp4 online'],
    },
    'mute-video': {
      name: 'Fjern lyd fra video',
      summary: 'Fjern lyden fra en video og la bildet være urørt.',
      keywords: ['video uten lyd', 'slå av lyd i video', 'fjern lydspor', 'mute video'],
    },
    'extract-audio': {
      name: 'Trekk ut lyd fra video',
      summary: 'Lagre lyden fra en video som M4A, WAV eller OGG.',
      keywords: [
        'video til lyd',
        'hent lyd fra video',
        'mp4 til mp3',
        'trekk ut lydspor',
        'video til lydfil',
      ],
    },
    'mp4-to-wav': {
      name: 'MP4 til WAV',
      summary: 'Lagre lyden fra en MP4-video som en ukomprimert WAV-fil.',
      keywords: ['video til wav', 'trekk ut wav', 'mov til wav', 'mp4 til wav online'],
    },
    'audio-converter': {
      name: 'Lydkonverterer',
      summary: 'Konverter lyd mellom M4A, WAV, OGG og WebM-lyd.',
      keywords: ['konverter lyd', 'lydformat konverterer', 'wav konverterer', 'konverter lydfil'],
    },
    'm4a-to-wav': {
      name: 'M4A til WAV',
      summary: 'Konverter M4A- og AAC-lyd til WAV for redigering.',
      keywords: ['konverter m4a', 'aac til wav', 'm4a til wav online'],
    },
    'wav-to-m4a': {
      name: 'WAV til M4A',
      summary: 'Gjør WAV-opptak om til små M4A-filer.',
      keywords: ['konverter wav', 'komprimer wav', 'wav til aac', 'wav til m4a online'],
    },
    'rotate-video': {
      name: 'Roter video',
      summary: 'Drei en video 90, 180 eller 270 grader, eller speilvend den, rett i nettleseren.',
      keywords: ['drei video', 'roter mp4', 'speilvend video', 'video på siden', 'snu video'],
    },
    'crop-video': {
      name: 'Beskjær video',
      summary: 'Beskjær en video til kvadrat, stående 9:16, 16:9 eller 4:5 for sosiale medier.',
      keywords: [
        'videobeskjæring',
        'kvadratisk video',
        'beskjær video til instagram',
        'stående video',
        '9:16',
      ],
    },
    'resize-video': {
      name: 'Endre videostørrelse',
      summary: 'Krymp en video til 1080p, 720p eller 480p for å få en mindre fil.',
      keywords: ['endre videooppløsning', 'forminsk video', 'reduser oppløsning', '720p', '1080p'],
    },
    'change-video-speed': {
      name: 'Endre videohastighet',
      summary: 'Spill av en video raskere eller saktere, fra halv fart til 4x.',
      keywords: ['øk hastighet på video', 'sakte ned video', 'videohastighet', 'hurtigspoling', 'sakte film'],
    },
    'normalize-audio': {
      name: 'Normaliser lyd',
      summary: 'Jevn ut lydstyrken i en lyd eller video så toppen havner rett under full utstyring.',
      keywords: ['lydnormalisering', 'gjør lyd høyere', 'lydstyrke', 'normalisere lyd'],
    },
    'change-audio-volume': {
      name: 'Endre lydvolum',
      summary: 'Gjør en lyd eller video høyere eller lavere, fra stille opp til 300 %.',
      keywords: ['øk volum', 'volumforsterker', 'gjør video høyere', 'senk volum', 'lydvolum'],
    },
    'stereo-to-mono': {
      name: 'Stereo til mono',
      summary: 'Miks en stereolyd ned til én kanal.',
      keywords: ['konverter stereo til mono', 'monolyd', 'slå sammen kanaler', 'stereo til mono online'],
    },
    'compress-video': {
      name: 'Komprimer video',
      summary: 'Gjør en video mye mindre med et kvalitetsvalg, rett i nettleseren.',
      keywords: [
        'videokomprimering',
        'reduser videostørrelse',
        'gjør video mindre',
        'krymp video',
        'komprimer mp4',
      ],
    },
    'compress-video-to-size': {
      name: 'Komprimer video til en størrelse',
      summary: 'Velg en filstørrelse, for eksempel 25 MB, så krymper vi videoen til den passer under.',
      keywords: [
        'video til bestemt størrelse',
        'reduser video til mb',
        'målstørrelse video',
        'komprimer video til mb',
      ],
    },
    'compress-video-to-10mb': {
      name: 'Komprimer video til 10 MB',
      summary: 'Krymp en video til under 10 MB så den kan sendes i chat og på forum.',
      keywords: ['video under 10 mb', 'discord videostørrelse', 'reduser video til 10 mb', 'video til 10 mb'],
    },
    'compress-video-to-25mb': {
      name: 'Komprimer video til 25 MB',
      summary: 'Krymp en video til under 25 MB så den passer i en e-post.',
      keywords: ['video under 25 mb', 'video for e-post', 'gmail videostørrelse', 'reduser video til 25 mb'],
    },
    'trim-video': {
      name: 'Klipp video',
      summary: 'Klipp bort start og slutt på en video, uten kvalitetstap når det er mulig.',
      keywords: ['videoklipper', 'kutt video', 'trim video', 'klipp ut video', 'forkort video'],
    },
    'video-to-gif': {
      name: 'Video til GIF',
      summary: 'Gjør et klipp om til en animert GIF. Velg start, lengde, hastighet og størrelse.',
      keywords: ['lag gif', 'konverter video til gif', 'gif-maker', 'klipp til gif', 'video til gif online'],
    },
    'mp4-to-gif': {
      name: 'MP4 til GIF',
      summary: 'Gjør en MP4-video om til en animert GIF i nettleseren.',
      keywords: ['konverter mp4 til gif', 'mp4 gif-maker', 'mp4 til gif online'],
    },
    'mov-to-gif': {
      name: 'MOV til GIF',
      summary: 'Gjør et MOV-klipp fra iPhone om til en animert GIF.',
      keywords: ['konverter mov til gif', 'iphone-video til gif', 'mov til gif online'],
    },
    'webm-to-gif': {
      name: 'WebM til GIF',
      summary: 'Gjør en WebM-video eller et skjermopptak om til en animert GIF.',
      keywords: ['konverter webm til gif', 'webm til gif online', 'skjermopptak til gif'],
    },
    'video-to-images': {
      name: 'Video til bilder',
      summary: 'Lagre bilder fra en video som PNG, JPG eller WebP, enkeltvis eller med jevne mellomrom.',
      keywords: [
        'trekk ut bilderuter',
        'bilder fra video',
        'video til jpg',
        'skjermbilde av video',
        'video til png',
      ],
    },
    'audio-trimmer': {
      name: 'Lydklipper',
      summary: 'Klipp en lyd på bølgeformen og legg til inn- og uttoning. Ingenting lastes opp.',
      keywords: ['klipp lyd', 'lydkutter', 'mp3-klipper', 'ringetone-maker', 'lydredigering', 'kutt lydfil'],
    },
    'audio-fade': {
      name: 'Inn- og uttoning av lyd',
      summary: 'Tone en lyd inn i starten og ut på slutten, med en bølgeform som veiledning.',
      keywords: ['tone ut lyd', 'tone inn musikk', 'fade out lyd', 'fade in lyd'],
    },
    'speech-to-text': {
      name: 'Tale til tekst',
      summary: 'Gjør forelesninger, talememoer og videoer om til tekst med tidskoder, på enheten din.',
      keywords: [
        'transkriber lyd',
        'lyd til tekst',
        'video til tekst',
        'forelesning til tekst',
        'transkribering',
        'undertekster',
      ],
    },
    'voice-recorder': {
      name: 'Lydopptaker',
      summary: 'Ta opp stemmen din med mikrofonen og last ned opptaket. Ingenting lastes opp.',
      keywords: ['ta opp lyd', 'stemmeopptak', 'diktafon', 'mikrofonopptak online', 'lydopptak'],
    },
    'screen-recorder': {
      name: 'Skjermopptak',
      summary: 'Ta opp skjermen, et vindu eller en fane, med lyd om du vil.',
      keywords: [
        'ta opp skjerm',
        'skjermopptaker',
        'ta opp nettleserfane',
        'skjermvideo',
        'skjermopptak online',
      ],
    },
    'webcam-recorder': {
      name: 'Webkameraopptak',
      summary: 'Ta opp video med kameraet og mikrofonen og last ned opptaket.',
      keywords: ['kameraopptak', 'ta opp webkamera', 'nettkamera opptak', 'ta opp video online'],
    },
    // Convert & Archive
    'zip-files': {
      name: 'Pakk filer i ZIP',
      summary: 'Legg filer og mapper i en ZIP, rett i nettleseren.',
      keywords: ['lag zip-fil', 'zip filer', 'komprimer filer', 'zip mappe', 'lag zip'],
    },
    'unzip-files': {
      name: 'Pakk ut ZIP',
      summary: 'Åpne en ZIP, se hva som er i den og lagre bare filene du vil ha.',
      keywords: ['åpne zip-fil', 'unzip', 'zip-viser', 'pakk ut zip online', 'zip uten program'],
    },
    'gzip-compress': {
      name: 'Gzip-komprimering',
      summary: 'Komprimer en hvilken som helst fil til .gz med nettleserens innebygde gzip.',
      keywords: ['gzip online', 'komprimer til gz', 'lag gz-fil', 'gz komprimering'],
    },
    'gunzip-file': {
      name: 'Gunzip (åpne .gz)',
      summary: 'Pakk ut .gz-filer i nettleseren.',
      keywords: ['åpne gz-fil', 'pakk ut gz', 'ungzip', 'gz til fil'],
    },
    // Writing
    'word-counter': {
      name: 'Ordteller',
      summary: 'Tell ord, tegn, setninger og lesetid mens du skriver.',
      keywords: ['tell ord', 'antall ord', 'lesetid', 'avsnittsteller', 'setningsteller'],
    },
    'character-counter': {
      name: 'Tegnteller',
      summary: 'Tell tegn med og uten mellomrom og sjekk grenser for plattformer.',
      keywords: [
        'antall tegn',
        'tell tegn',
        'bokstavteller',
        'tegnbegrensning',
        'sms-lengde',
        'instagram bildetekst grense',
      ],
    },
    'readability-score': {
      name: 'Lesbarhetstest',
      summary: 'Flesch-lesbarhet, nivå og tips om passiv form for teksten din.',
      keywords: ['lesbarhet', 'flesch', 'lesenivå', 'lix', 'tekstvanskelighet'],
    },
    'keyword-density-checker': {
      name: 'Nøkkelordtetthet',
      summary: 'Se de mest gjentatte ordene og frasene i teksten din og hvor ofte de brukes.',
      keywords: ['nøkkelordteller', 'ordfrekvens', 'seo', 'frasefrekvens', 'hyppigste ord'],
    },
    'reading-time-calculator': {
      name: 'Lesetidskalkulator',
      summary: 'Hvor lang tid teksten din tar å lese stille og å si høyt.',
      keywords: ['taletid', 'hvor lang tid å lese', 'tale lengde', 'beregn lesetid'],
    },
    'case-converter': {
      name: 'Store og små bokstaver',
      summary: 'STORE, små, Tittel, Setning, camelCase, snake_case og mer på ett sted.',
      keywords: [
        'endre store og små bokstaver',
        'stor forbokstav',
        'tekstformat',
        'store bokstaver små bokstaver',
      ],
    },
    'uppercase-converter': {
      name: 'Til store bokstaver',
      summary: 'Gjør hvilken som helst tekst om til STORE BOKSTAVER.',
      keywords: ['store bokstaver', 'versaler', 'gjør om til store bokstaver', 'caps'],
    },
    'lowercase-converter': {
      name: 'Til små bokstaver',
      summary: 'Gjør hvilken som helst tekst om til små bokstaver.',
      keywords: ['små bokstaver', 'minuskler', 'gjør om til små bokstaver', 'ingen store bokstaver'],
    },
    'title-case-converter': {
      name: 'Stor forbokstav i hvert ord',
      summary: 'Sett stor bokstav i overskrifter slik stilguider forventer.',
      keywords: [
        'title case',
        'stor forbokstav',
        'overskrift med store bokstaver',
        'gjør første bokstav stor',
      ],
    },
    'sentence-case-converter': {
      name: 'Stor forbokstav i setninger',
      summary: 'Rett opp tekst så bare det første ordet i hver setning har stor bokstav.',
      keywords: ['fiks caps lock', 'stor bokstav i setning', 'rett opp store bokstaver', 'setningsstart'],
    },
    'camel-case-converter': {
      name: 'camelCase-konverterer',
      summary: 'Gjør ord eller identifikatorer om til camelCase.',
      keywords: ['camelcase', 'pascalcase', 'variabelnavn', 'kamelnotasjon'],
    },
    'snake-case-converter': {
      name: 'snake_case-konverterer',
      summary: 'Gjør ord eller identifikatorer om til snake_case eller CONSTANT_CASE.',
      keywords: ['snake_case', 'understrek', 'constant case', 'slangenotasjon'],
    },
    'kebab-case-converter': {
      name: 'kebab-case-konverterer',
      summary: 'Gjør ord eller identifikatorer om til kebab-case.',
      keywords: ['kebab-case', 'bindestrek', 'dash case', 'kebabnotasjon'],
    },
    'text-diff-checker': {
      name: 'Tekstsammenligning',
      summary: 'Sammenlign to tekster side ved side og se hver linje som er lagt til eller fjernet.',
      keywords: ['sammenlign tekst', 'diff', 'finn forskjeller', 'sammenlign dokumenter', 'tekstforskjeller'],
    },
    'lorem-ipsum-generator': {
      name: 'Lorem ipsum-generator',
      summary: 'Lag fylltekst som avsnitt, setninger, ord eller lister med ett klikk.',
      keywords: ['fylltekst', 'dummytekst', 'plassholdertekst', 'lipsum', 'tekst til design'],
    },
    'markdown-editor': {
      name: 'Markdown-editor',
      summary: 'Skriv markdown med direkte forhåndsvisning og kopier eller last ned ren HTML.',
      keywords: ['markdown forhåndsvisning', 'md editor', 'markdown viser', 'markdown online'],
    },
    'markdown-to-html': {
      name: 'Markdown til HTML',
      summary: 'Gjør markdown om til trygg, ren HTML du kan lime inn hvor som helst.',
      keywords: ['md til html', 'konverter markdown', 'markdown til html online'],
    },
    'markdown-toc-generator': {
      name: 'Markdown-innholdsfortegnelse',
      summary: 'Lag en lenket innholdsfortegnelse av markdown-overskriftene dine.',
      keywords: ['innholdsfortegnelse', 'toc', 'readme innhold', 'markdown toc'],
    },
    'citation-generator': {
      name: 'Kildehenvisningsgenerator',
      summary: 'Siter en bok, nettside, artikkel eller video i APA, MLA, Chicago eller Harvard.',
      keywords: [
        'litteraturliste',
        'kildeliste',
        'referanser',
        'kildehenvisning',
        'lag kildehenvisning',
        'referansegenerator',
      ],
    },
    'apa-citation-generator': {
      name: 'APA-kildehenvisning',
      summary: 'Lag APA 7-referanser og henvisninger i teksten.',
      keywords: ['apa 7', 'apa-stil', 'apa referanse', 'apa kildeliste', 'apa generator'],
    },
    'mla-citation-generator': {
      name: 'MLA-kildehenvisning',
      summary: 'Lag MLA 9-kilder til kildelisten og henvisninger i teksten.',
      keywords: ['mla 9', 'mla-stil', 'mla kildeliste', 'mla generator'],
    },
    'chicago-citation-generator': {
      name: 'Chicago-kildehenvisning',
      summary: 'Lag Chicago 17-oppføringer til litteraturlisten og noter.',
      keywords: ['chicago-stil', 'turabian', 'fotnoter', 'chicago generator'],
    },
    'harvard-referencing-generator': {
      name: 'Harvard-referanser',
      summary: 'Lag referanser i Harvard-stil og henvisninger i teksten.',
      keywords: ['harvard-stil', 'harvard referanse', 'harvard kildeliste', 'harvard generator'],
    },
    'bibliography-manager': {
      name: 'Litteraturlisteverktøy',
      summary: 'Lagre kildehenvisninger på enheten din, sorter dem og eksporter BibTeX eller RIS.',
      keywords: ['bibtex', 'ris', 'zotero import', 'referansebehandler', 'kildeverktøy'],
    },
    'remove-duplicate-lines': {
      name: 'Fjern dupliserte linjer',
      summary: 'Slett gjentatte linjer fra en liste og behold den første av hver.',
      keywords: ['fjern duplikater', 'unike linjer', 'fjern dupliserte linjer', 'dedupliser liste'],
    },
    'sort-lines': {
      name: 'Sorter linjer',
      summary: 'Sorter linjer fra A til Å, etter tall eller lengde, stigende eller synkende.',
      keywords: ['sorter alfabetisk', 'sorter liste', 'alfabetiser', 'sorter tekstlinjer'],
    },
    'shuffle-lines': {
      name: 'Bland linjer',
      summary: 'Sett linjene i en liste i tilfeldig rekkefølge.',
      keywords: ['bland liste', 'tilfeldig rekkefølge', 'tilfeldig liste', 'stokk linjer'],
    },
    'reverse-lines': {
      name: 'Snu linjene',
      summary: 'Snu en liste opp ned så siste linje kommer først.',
      keywords: ['snu liste', 'omvendt rekkefølge', 'baklengs liste'],
    },
    'remove-empty-lines': {
      name: 'Fjern tomme linjer',
      summary: 'Slett blanke linjer fra hvilken som helst tekst.',
      keywords: ['fjern blanke linjer', 'slett tomme linjer', 'fjern linjeskift', 'tomme rader'],
    },
    'add-line-numbers': {
      name: 'Legg til linjenumre',
      summary: 'Sett et nummer foran hver linje i teksten.',
      keywords: ['nummerer linjer', 'nummerert liste', 'linjenummer', 'nummerer tekst'],
    },
    'find-and-replace': {
      name: 'Søk og erstatt',
      summary: 'Erstatt tekst alle steder på en gang, med regulære uttrykk om du vil.',
      keywords: ['finn og erstatt', 'masseerstatning', 'regex erstatt', 'bytt ut tekst'],
    },
    'text-cleaner': {
      name: 'Tekstrenser',
      summary: 'Fjern ekstra mellomrom og tomme linjer, fjern HTML og rett opp typografiske anførselstegn.',
      keywords: [
        'rens tekst',
        'fjern ekstra mellomrom',
        'fjern html-tagger',
        'fjern formatering',
        'fjern mellomrom',
      ],
    },
    'email-extractor': {
      name: 'E-postuttrekker',
      summary: 'Hent ut alle e-postadresser fra en hvilken som helst tekst.',
      keywords: ['hent ut e-postadresser', 'finn e-postadresser', 'trekk ut e-post', 'e-postsamler'],
    },
    'url-extractor': {
      name: 'URL-uttrekker',
      summary: 'Hent ut alle lenker fra en hvilken som helst tekst.',
      keywords: ['hent ut url-er', 'hent ut lenker', 'finn lenker', 'trekk ut url'],
    },
    'number-extractor': {
      name: 'Talluttrekker',
      summary: 'Hent ut alle tall fra en hvilken som helst tekst.',
      keywords: ['hent ut tall', 'finn tall', 'trekk ut tall fra tekst'],
    },
    'hashtag-extractor': {
      name: 'Hashtag-uttrekker',
      summary: 'Hent ut alle emneknagger fra en hvilken som helst tekst.',
      keywords: ['hent ut hashtags', 'finn hashtags', 'trekk ut emneknagger', 'hashtag uttrekker'],
    },
    'phone-number-extractor': {
      name: 'Telefonnummeruttrekker',
      summary: 'Hent ut alle telefonnumre fra en hvilken som helst tekst.',
      keywords: ['hent ut telefonnumre', 'finn telefonnumre', 'trekk ut telefonnummer'],
    },
    'fancy-text-generator': {
      name: 'Fancy tekstgenerator',
      summary: 'Gi teksten ny stil med fet, skjønnskrift, bobler og andre Unicode-skrifter til bios.',
      keywords: [
        'kule skrifttyper',
        'unicode-tekst',
        'skrifttyper til instagram',
        'skriftgenerator',
        'stilig tekst',
      ],
    },
    'bold-text-generator': {
      name: 'Fet tekstgenerator',
      summary: 'Lag fet tekst du kan lime inn i en hvilken som helst bio eller et innlegg.',
      keywords: ['fet skrift', 'fet tekst', 'unicode fet', 'fet font'],
    },
    'upside-down-text': {
      name: 'Tekst opp ned',
      summary: 'Snu teksten din opp ned med Unicode-tegn.',
      keywords: ['snu tekst', 'baklengs tekst', 'opp ned tekst', 'omvendt tekst'],
    },
    'strikethrough-text-generator': {
      name: 'Gjennomstreket tekst',
      summary: 'Stryk over tekst med en strek som fungerer overalt.',
      keywords: ['gjennomstreking', 'strek over tekst', 'overstreket tekst', 'stryk ut tekst'],
    },
    'slug-generator': {
      name: 'Slug-generator',
      summary: 'Gjør en tittel om til en ren URL-slug.',
      keywords: ['url slug', 'permalenke', 'slugify', 'seo-url', 'lag slug'],
    },
    'number-to-words': {
      name: 'Tall til engelske ord',
      summary: 'Skriv et hvilket som helst tall med engelske ord, også ordenstall.',
      keywords: [
        'tall til engelsk tekst',
        'skriv tall på engelsk',
        'tall med ord',
        'tall i bokstaver',
        'number to words',
      ],
    },
    'amount-in-words': {
      name: 'Beløp med ord',
      summary: 'Skriv et pengebeløp med ord, til sjekker og fakturaer.',
      keywords: ['beløp med bokstaver', 'sjekkbeløp', 'beløp på engelsk', 'valuta til ord'],
    },
    'text-summarizer': {
      name: 'Tekstsammendrag',
      summary: 'Plukk ut nøkkelsetningene i en lang tekst, uten nett og uten KI.',
      keywords: ['oppsummer tekst', 'sammendrag', 'kort ned tekst', 'tldr', 'lag sammendrag'],
    },
    'spell-checker': {
      name: 'Stavekontroll',
      summary: 'Finn skrivefeil og enkle grammatikkfeil uten å sende teksten noe sted.',
      keywords: [
        'rettskriving',
        'grammatikkontroll',
        'korrekturles',
        'sjekk stavemåte',
        'rettskrivingskontroll',
      ],
    },
    'text-to-handwriting': {
      name: 'Tekst til håndskrift',
      summary: 'Gjør skrevet tekst om til håndskrevne notatbokssider og lagre som PDF.',
      keywords: ['håndskriftgenerator', 'skriv for hånd', 'notatbokpapir', 'leksehjelp', 'håndskrift'],
    },
    // LaTeX
    'latex-editor': {
      name: 'LaTeX-editor',
      summary: 'Skriv LaTeX og kompiler ekte PDF-er i nettleseren, uten opplasting.',
      keywords: [
        'latex online',
        'overleaf-alternativ',
        'kompiler latex',
        'xelatex',
        'pdflatex',
        'tex-editor',
      ],
    },
    'latex-equation-editor': {
      name: 'LaTeX- og formeleditor',
      summary: 'Skriv formler med direkte forhåndsvisning og eksporter som PNG eller SVG.',
      keywords: ['katex', 'matematisk formel', 'latex forhåndsvisning', 'likningseditor', 'formelskriver'],
    },
    // Study
    'gpa-calculator': {
      name: 'GPA-kalkulator',
      summary: 'Regn ut semester-GPA med studiepoeng, på skalaen 4,0, 5,0 eller britisk.',
      keywords: ['snittkarakter', 'karaktersnitt', 'gpa utregning', 'semester gpa', 'regn ut gpa'],
    },
    'grade-calculator': {
      name: 'Karakterkalkulator',
      summary: 'Finn karakteren din i et fag ut fra vektede oppgaver, prøver og eksamener.',
      keywords: ['vektet karakter', 'regn ut karakter', 'fagkarakter', 'vektet snitt', 'karakterberegner'],
    },
    'final-grade-calculator': {
      name: 'Eksamenskalkulator',
      summary: 'Se hvilken poengsum du trenger på avsluttende eksamen for å nå målkarakteren.',
      keywords: [
        'hva må jeg ha på eksamen',
        'karakter jeg trenger',
        'eksamenskarakter kalkulator',
        'regn ut eksamensresultat',
      ],
    },
    'cumulative-gpa-calculator': {
      name: 'Samlet GPA-kalkulator',
      summary: 'Slå sammen forrige GPA med dette semesteret og få ny samlet GPA.',
      keywords: ['cgpa', 'total gpa', 'samlet snitt', 'gpa totalt'],
    },
    'weighted-gpa-calculator': {
      name: 'Vektet GPA-kalkulator',
      summary: 'Tell med honors- og AP-fag på en skala til 5,0.',
      keywords: ['ap gpa', 'honors gpa', 'skala 5,0', 'vektet snittkarakter'],
    },
    'percentage-to-gpa-converter': {
      name: 'Prosent til GPA',
      summary: 'Gjør en prosentkarakter om til bokstavkarakter og 4,0-poeng.',
      keywords: ['prosent til gpa', 'karakteromregning', 'prosent til bokstavkarakter', 'omregn karakter'],
    },
    'cgpa-to-percentage-calculator': {
      name: 'CGPA til prosent',
      summary: 'Gjør en CGPA på 10-poengsskalaen om til prosent og tilbake.',
      keywords: ['cgpa til prosent', 'prosent til cgpa', 'cbse cgpa'],
    },
    flashcards: {
      name: 'Flashcards',
      summary: 'Lag kortstokker og lær med spredt repetisjon. Kortene blir på enheten din.',
      keywords: [
        'spredt repetisjon',
        'anki-alternativ',
        'lærekort',
        'glosekort',
        'memorer',
        'spaced repetition',
      ],
    },
    'words-to-pages-calculator': {
      name: 'Ord til sider',
      summary: 'Hvor mange sider et antall ord fyller, etter skrift og linjeavstand.',
      keywords: ['ord til sider', 'hvor mange sider er 1000 ord', 'oppgavelengde', 'antall sider'],
    },
    'typing-speed-test': {
      name: 'Skrivehastighetstest',
      summary: 'Mål skrivehastigheten din i ord per minutt og nøyaktigheten.',
      keywords: ['skrivetest', 'tastaturtest', 'ord per minutt', 'wpm', 'skrivetrening', 'maskinskriving'],
    },
    'resume-builder': {
      name: 'CV-generator',
      summary: 'Lag en CV fra maler med direkte forhåndsvisning og lagre den som PDF.',
      keywords: ['lag cv', 'cv-maler', 'cv maker', 'curriculum vitae', 'jobbsøknad cv'],
    },
    'class-timetable-maker': {
      name: 'Timeplanlegger',
      summary: 'Sett opp ukeplanen din og eksporter den som bilde eller PDF.',
      keywords: ['lag timeplan', 'timeplan', 'ukeplan', 'skoleplan', 'timeplan mal'],
    },
    'assignment-tracker': {
      name: 'Oppgave- og fristoversikt',
      summary: 'Hold styr på oppgaver og frister på din egen enhet.',
      keywords: [
        'lekseplanlegger',
        'fristoversikt',
        'studentplanlegger',
        'innleveringsfrist',
        'oppgaveliste',
      ],
    },
    'cover-letter-builder': {
      name: 'Søknadsbrevgenerator',
      summary: 'Fyll ut en mal og lagre et søknadsbrev som PDF.',
      keywords: ['søknadsbrev', 'søknadsbrev mal', 'lag søknad', 'jobbsøknad'],
    },
    'chemical-equation-balancer': {
      name: 'Kjemiske likninger',
      summary: 'Balanser kjemiske likninger og regn ut molar masse.',
      keywords: [
        'balanser likning',
        'molmasse kalkulator',
        'støkiometri',
        'balansere reaksjonslikning',
        'kjemi likning',
      ],
    },
    'periodic-table': {
      name: 'Periodesystemet',
      summary: 'Et interaktivt periodesystem med faktaene elever slår opp.',
      keywords: ['grunnstoffer', 'atommasse', 'kjemi oppslag', 'periodesystemet'],
    },
    // Calculators
    'unit-converter': {
      name: 'Enhetsomregner',
      summary: 'Regn om lengde, vekt, temperatur, areal, volum, hastighet, data og mer.',
      keywords: ['måleenheter', 'metrisk til imperial', 'omregner', 'regn om enheter', 'enhetskonverterer'],
    },
    'length-converter': {
      name: 'Lengdeomregner',
      summary: 'Regn om mellom meter, fot, tommer, miles, kilometer og mer.',
      keywords: ['avstand omregner', 'km til miles', 'fot til meter', 'cm til tommer', 'tommer til cm'],
    },
    'weight-converter': {
      name: 'Vektomregner',
      summary: 'Regn om mellom kilogram, pund, unser, stone og tonn.',
      keywords: ['masse omregner', 'kg til pund', 'pund til kg', 'kilo til pund'],
    },
    'temperature-converter': {
      name: 'Temperaturomregner',
      summary: 'Regn om mellom celsius, fahrenheit, kelvin og rankine.',
      keywords: ['celsius til fahrenheit', 'fahrenheit til celsius', 'kelvin', 'grader omregner'],
    },
    'area-converter': {
      name: 'Arealomregner',
      summary: 'Regn om mellom kvadratmeter, acre, hektar og kvadratfot.',
      keywords: [
        'kvadratfot til kvadratmeter',
        'acres til hektar',
        'mål til kvadratmeter',
        'areal omregning',
      ],
    },
    'volume-converter': {
      name: 'Volumomregner',
      summary: 'Regn om mellom liter, gallon, kopper, milliliter og mer.',
      keywords: ['væske omregner', 'kopper til ml', 'gallon til liter', 'liter til dl', 'matlaging mål'],
    },
    'speed-converter': {
      name: 'Hastighetsomregner',
      summary: 'Regn om mellom km/t, mph, m/s, knop og Mach.',
      keywords: ['km/t til mph', 'mph til km/t', 'knop til km/t', 'fart omregner'],
    },
    'data-size-converter': {
      name: 'Datastørrelsesomregner',
      summary: 'Regn om mellom bit, byte, KB, MB, GB, TB og de binære KiB, MiB og GiB.',
      keywords: ['mb til gb', 'gb til mb', 'filstørrelse omregner', 'lagring omregner'],
    },
    'pressure-converter': {
      name: 'Trykkomregner',
      summary: 'Regn om mellom pascal, bar, psi, atmosfærer og mmHg.',
      keywords: ['psi til bar', 'bar til psi', 'trykk omregner'],
    },
    'energy-converter': {
      name: 'Energiomregner',
      summary: 'Regn om mellom joule, kalorier, kWh og BTU.',
      keywords: ['kalorier til joule', 'kwh til joule', 'energi omregner', 'kcal til kj'],
    },
    'time-converter': {
      name: 'Tidsomregner',
      summary: 'Regn om mellom sekunder, minutter, timer, dager, uker og år.',
      keywords: ['timer til minutter', 'dager til timer', 'sekunder omregner', 'tid omregner'],
    },
    'angle-converter': {
      name: 'Vinkelomregner',
      summary: 'Regn om mellom grader, radianer, gon og omdreininger.',
      keywords: ['grader til radianer', 'radianer til grader', 'vinkel omregner'],
    },
    'power-converter': {
      name: 'Effektomregner',
      summary: 'Regn om mellom watt, kilowatt og hestekrefter.',
      keywords: ['hk til kw', 'kw til hk', 'hestekrefter', 'watt omregner'],
    },
    'scientific-calculator': {
      name: 'Vitenskapelig kalkulator',
      summary: 'Trigonometri, logaritmer, potenser og minne i en kalkulator du kan skrive i.',
      keywords: [
        'kalkulator',
        'trigonometri kalkulator',
        'sin cos tan',
        'mattekalkulator',
        'vitenskapelig regnemaskin',
      ],
    },
    'graphing-calculator': {
      name: 'Graftegner',
      summary: 'Tegn funksjoner, legg til glidere og les verdier av grafen.',
      keywords: ['funksjonstegner', 'tegn graf', 'tegn funksjon', 'desmos-alternativ', 'grafkalkulator'],
    },
    'percentage-calculator': {
      name: 'Prosentkalkulator',
      summary: 'X % av Y, hvor mange prosent, prosentvis endring og mer på én side.',
      keywords: ['prosent', 'regn ut prosent', 'hvor mange prosent', 'prosent av tall', 'prosentregning'],
    },
    'percentage-change-calculator': {
      name: 'Prosentendringskalkulator',
      summary: 'Finn prosentvis økning eller nedgang fra ett tall til et annet.',
      keywords: ['prosentvis endring', 'prosentøkning', 'prosentnedgang', 'endring i prosent'],
    },
    'percentage-increase-calculator': {
      name: 'Prosentøkningskalkulator',
      summary: 'Legg en prosentandel til et tall.',
      keywords: ['legg til prosent', 'øk med prosent', 'påslag', 'legg på prosent'],
    },
    'percentage-decrease-calculator': {
      name: 'Prosentnedgangskalkulator',
      summary: 'Trekk en prosentandel fra et tall.',
      keywords: ['trekk fra prosent', 'reduser med prosent', 'trekk prosent fra tall'],
    },
    'percentage-difference-calculator': {
      name: 'Prosentforskjellskalkulator',
      summary: 'Finn hvor langt to tall er fra hverandre i prosent.',
      keywords: ['prosentforskjell', 'relativ forskjell', 'forskjell i prosent'],
    },
    'age-calculator': {
      name: 'Alderskalkulator',
      summary: 'Din nøyaktige alder i år, måneder og dager, og neste bursdag.',
      keywords: ['hvor gammel er jeg', 'regn ut alder', 'fødselsdato kalkulator', 'nedtelling til bursdag'],
    },
    'date-difference-calculator': {
      name: 'Dager mellom datoer',
      summary: 'Dager, uker, måneder og år mellom to datoer.',
      keywords: ['antall dager mellom datoer', 'datokalkulator', 'hvor mange dager til', 'dagberegner'],
    },
    'add-days-to-date': {
      name: 'Legg til dager på dato',
      summary: 'Legg til eller trekk fra dager, uker, måneder eller år på en dato.',
      keywords: ['datokalkulator', 'dager fra dato', 'hvilken dato er om 90 dager', 'legg til dager'],
    },
    'working-days-calculator': {
      name: 'Arbeidsdagskalkulator',
      summary: 'Tell virkedager mellom datoer, eller legg til arbeidsdager, med helligdager.',
      keywords: ['virkedager', 'arbeidsdager', 'antall virkedager', 'virkedager mellom datoer'],
    },
    'week-number-calculator': {
      name: 'Ukenummerkalkulator',
      summary: 'Finn ISO-ukenummeret og dagen i året for en hvilken som helst dato.',
      keywords: ['hvilken uke er det', 'ukenummer', 'iso-uke', 'dag i året'],
    },
    'bmi-calculator': {
      name: 'BMI-kalkulator',
      summary: 'Regn ut kroppsmasseindeksen din og vektområdet som er sunt for høyden din.',
      keywords: ['bmi kalkulator', 'kroppsmasseindeks', 'kmi', 'sunn vekt', 'regn ut bmi'],
    },
    'loan-calculator': {
      name: 'Lånekalkulator',
      summary: 'Månedlig betaling, totale renter og en full nedbetalingsplan.',
      keywords: ['lånebetaling', 'nedbetalingsplan', 'avdrag', 'lån utregning', 'annuitetslån'],
    },
    'emi-calculator': {
      name: 'EMI-kalkulator',
      summary: 'Regn ut den månedlige terminen på et lån og se fordelingen av renter.',
      keywords: ['månedlig termin', 'billån emi', 'boliglån emi', 'terminbeløp'],
    },
    'mortgage-calculator': {
      name: 'Boliglånskalkulator',
      summary: 'Månedlig boliglånsbetaling med eiendomsskatt, forsikring og gebyrer.',
      keywords: ['boliglån', 'husbetaling', 'boliglån utregning', 'månedlig boliglån'],
    },
    'compound-interest-calculator': {
      name: 'Rentesrentekalkulator',
      summary: 'Se hvordan sparing vokser med renter og faste innskudd.',
      keywords: ['sparekalkulator', 'rentes rente', 'investering vekst', 'rentekalkulator', 'sparing'],
    },
    'discount-calculator': {
      name: 'Rabattkalkulator',
      summary: 'Pris etter salgsrabatt, med mva. om du trenger det.',
      keywords: ['salgspris', 'prosent rabatt', 'kupongkalkulator', 'regn ut rabatt'],
    },
    'tip-calculator': {
      name: 'Driksberegner',
      summary: 'Regn ut driks og del regningen mellom vennene.',
      keywords: ['del regning', 'driks', 'regningsdeler', 'tips kalkulator'],
    },
    'salary-converter': {
      name: 'Timelønn og årslønn',
      summary: 'Regn om timelønn til årslønn og tilbake, med anslag for lønn etter skatt.',
      keywords: ['timelønn til årslønn', 'årslønn', 'timelønn', 'lønn omregner', 'månedslønn'],
    },
    'profit-margin-calculator': {
      name: 'Fortjenestemargin-kalkulator',
      summary: 'Fortjeneste, margin og påslag ut fra kostnad og pris.',
      keywords: ['påslag kalkulator', 'bruttomargin', 'salgspris', 'dekningsbidrag', 'avanse'],
    },
    'break-even-calculator': {
      name: 'Break-even-kalkulator',
      summary: 'Hvor mange enheter du må selge for å dekke kostnadene.',
      keywords: ['break even', 'nullpunkt', 'nullpunktsanalyse', 'lønnsomhetsgrense'],
    },
    'roi-calculator': {
      name: 'ROI-kalkulator',
      summary: 'Avkastning på investering som prosent.',
      keywords: ['roi', 'avkastning', 'avkastning på investering'],
    },
    'fraction-calculator': {
      name: 'Brøkkalkulator',
      summary: 'Legg til, trekk fra, gang og del brøker og blandede tall.',
      keywords: ['forkort brøk', 'blandede tall', 'brøk til desimal', 'brøkregning'],
    },
    'quadratic-equation-solver': {
      name: 'Andregradslikning',
      summary: 'Løs ax² + bx + c = 0 steg for steg, med komplekse røtter.',
      keywords: [
        'andregradsformelen',
        'diskriminant',
        'andregradslikning kalkulator',
        'abc-formel',
        'toppunkt parabel',
      ],
    },
    'linear-equation-solver': {
      name: 'Likningssystem',
      summary: 'Løs systemer av lineære likninger med 2 til 6 ukjente.',
      keywords: ['likningssett', 'to likninger med to ukjente', 'lineære likninger', 'likningssystem'],
    },
    'matrix-calculator': {
      name: 'Matrisekalkulator',
      summary: 'Legg sammen, gang, transponer, inverter og finn determinanten til matriser.',
      keywords: ['determinant', 'invers matrise', 'matrisemultiplikasjon', 'matriseregning'],
    },
    'permutation-combination-calculator': {
      name: 'Permutasjoner og kombinasjoner',
      summary: 'nPr, nCr og fakultet, eksakt uansett størrelse.',
      keywords: ['ncr', 'npr', 'fakultet kalkulator', 'kombinatorikk', 'kombinasjoner'],
    },
    'prime-factorization-calculator': {
      name: 'Primtallsfaktorisering',
      summary: 'Del et tall opp i primfaktorer og sjekk om det er et primtall.',
      keywords: ['primtallssjekk', 'er det et primtall', 'primfaktorer', 'primtallsfaktorer'],
    },
    'statistics-calculator': {
      name: 'Statistikk-kalkulator',
      summary: 'Gjennomsnitt, median, typetall, kvartiler og standardavvik for ethvert datasett.',
      keywords: ['deskriptiv statistikk', 'gjennomsnitt kalkulator', 'median kalkulator', 'variasjonsbredde'],
    },
    'standard-deviation-calculator': {
      name: 'Standardavvikskalkulator',
      summary: 'Standardavvik og varians for utvalg og populasjon, med utregning.',
      keywords: ['varians kalkulator', 'standardavvik', 'regn ut standardavvik'],
    },
    'number-base-converter': {
      name: 'Tallsystemomregner',
      summary: 'Regn om mellom binær, oktal, desimal, heksadesimal og et hvilket som helst system til 36.',
      keywords: ['binær til desimal', 'hex til desimal', 'desimal til binær', 'tallsystemer', 'titallsystem'],
    },
    'currency-converter': {
      name: 'Valutakalkulator',
      summary: 'Regn om penger med daglige valutakurser, lagret for bruk uten nett.',
      keywords: ['valutakurs', 'valutaomregner', 'regn om valuta', 'omregning av kroner', 'forex'],
    },
    // Dev & Data
    'json-formatter': {
      name: 'JSON-formaterer',
      summary: 'Formater JSON pent, med nøyaktig linje og kolonne for hver feil.',
      keywords: [
        'formater json',
        'json pretty print',
        'json-viser',
        'rydd opp json',
        'json formatter',
        'json beautifier',
      ],
    },
    'json-validator': {
      name: 'JSON-validator',
      summary: 'Sjekk JSON og se nøyaktig hvor den går i stykker, med enkle ord.',
      keywords: ['valider json', 'sjekk json', 'json-feil', 'json syntaks', 'json lint'],
    },
    'json-minifier': {
      name: 'JSON-minifierer',
      summary: 'Fjern mellomrom fra JSON så den blir så liten som mulig.',
      keywords: ['minifiser json', 'komprimer json', 'json kompakt', 'gjør json mindre'],
    },
    'json-to-csv': {
      name: 'JSON til CSV',
      summary: 'Gjør en JSON-liste om til en CSV-fil som åpnes i Excel eller Sheets.',
      keywords: ['konverter json til csv', 'json til excel', 'json til regneark', 'flat ut json'],
    },
    'csv-to-json': {
      name: 'CSV til JSON',
      summary: 'Gjør CSV-rader om til en JSON-array, med automatisk gjenkjenning av skilletegn.',
      keywords: ['konverter csv til json', 'excel til json', 'tsv til json', 'csv til json online'],
    },
    'json-to-yaml': {
      name: 'JSON til YAML',
      summary: 'Gjør JSON om til ren YAML med ett klikk.',
      keywords: ['konverter json til yaml', 'yml', 'json til yml'],
    },
    'yaml-to-json': {
      name: 'YAML til JSON',
      summary: 'Gjør YAML (også YAML med flere dokumenter) om til formatert JSON.',
      keywords: ['konverter yaml til json', 'yml til json', 'yaml til json online'],
    },
    'json-to-typescript': {
      name: 'JSON til TypeScript',
      summary: 'Lag TypeScript-typer fra et JSON-eksempel.',
      keywords: ['interface', 'typer', 'json til ts', 'quicktype', 'typescript-typer'],
    },
    'json-sort-keys': {
      name: 'JSON-nøkkelsortering',
      summary: 'Sorter alle nøklene i en JSON-fil alfabetisk.',
      keywords: ['sorter json', 'alfabetisk json', 'sorter nøkler', 'json sortering'],
    },
    'base64-encode': {
      name: 'Base64-koding',
      summary: 'Kode tekst eller en hvilken som helst fil til Base64, standard eller URL-trygg.',
      keywords: ['base64 koder', 'base64 bilde', 'data-uri', 'kode til base64', 'base64 online'],
    },
    'base64-decode': {
      name: 'Base64-dekoding',
      summary: 'Dekode Base64 tilbake til tekst, eller last ned som fil.',
      keywords: ['base64 dekoder', 'base64 til tekst', 'base64 til fil', 'dekode base64'],
    },
    'url-encode': {
      name: 'URL-koding',
      summary: 'Prosentkode tekst så den er trygg i en lenke.',
      keywords: ['prosentkoding', 'urlencode', 'kode url', 'url escape'],
    },
    'url-decode': {
      name: 'URL-dekoding',
      summary: 'Dekode %20 og annen prosentkodet tekst.',
      keywords: ['prosentdekoding', 'urldecode', 'dekode url', 'url unescape'],
    },
    'html-entities-encoder': {
      name: 'HTML-koding',
      summary: 'Gjør < > & og anførselstegn om til HTML-entiteter, så teksten er trygg i HTML.',
      keywords: [
        'escape html',
        'html escape',
        'html-entiteter',
        'html spesialtegn',
        'html entities',
        'html encode',
      ],
    },
    'html-entities-decoder': {
      name: 'HTML-dekoding',
      summary: 'Gjør &amp; &lt; &#39; og andre entiteter om til tekst igjen.',
      keywords: [
        'unescape html',
        'html unescape',
        'dekode entiteter',
        'html-entiteter til tekst',
        'html decode',
      ],
    },
    'jwt-decoder': {
      name: 'JWT-dekoder',
      summary: 'Les header og payload i et JSON Web Token uten å sende det noe sted.',
      keywords: ['jwt', 'token', 'bearer', 'dekode jwt', 'claims'],
    },
    'hash-generator': {
      name: 'Hash-generator',
      summary: 'MD5-, SHA-1-, SHA-256-, SHA-512-, SHA-3- og BLAKE3-hasher av hvilken som helst tekst.',
      keywords: ['sjekksum', 'digest', 'md5', 'sha256', 'lag hash'],
    },
    'md5-hash-generator': {
      name: 'MD5-hash-generator',
      summary: 'Få MD5-hashen til tekst eller en fil.',
      keywords: ['md5 sjekksum', 'md5 online', 'lag md5', 'md5 hash'],
    },
    'sha256-hash-generator': {
      name: 'SHA-256-hash-generator',
      summary: 'Få SHA-256-hashen til tekst eller en fil.',
      keywords: ['sha256 sjekksum', 'sha-256', 'lag sha256', 'sha256 hash'],
    },
    'hmac-generator': {
      name: 'HMAC-generator',
      summary: 'Signer en melding med en hemmelig nøkkel ved hjelp av HMAC-SHA256 og andre.',
      keywords: ['hmac sha256', 'signatur', 'nøkkelhash', 'lag hmac'],
    },
    'file-checksum': {
      name: 'Filsjekksum',
      summary: 'Regn ut og verifiser hashen til en hvilken som helst fil, selv på flere gigabyte.',
      keywords: ['filhash', 'verifiser nedlasting', 'sha256 fil', 'md5 fil', 'sjekksum fil'],
    },
    'uuid-generator': {
      name: 'UUID-generator',
      summary: 'Lag UUID v4 og v7, én eller tusenvis om gangen.',
      keywords: ['guid', 'uuid v4', 'uuid v7', 'masse uuid', 'lag uuid'],
    },
    'nanoid-generator': {
      name: 'NanoID-generator',
      summary: 'Lag korte, URL-trygge tilfeldige ID-er med egen lengde og eget alfabet.',
      keywords: ['nano id', 'kort id', 'tilfeldig streng', 'tilfeldig id'],
    },
    'ulid-generator': {
      name: 'ULID-generator',
      summary: 'Lag sorterbare ULID-er og les tidspunktet inni en.',
      keywords: ['ulid', 'sorterbar id', 'lag ulid'],
    },
    'unix-timestamp-converter': {
      name: 'Unix-tidsstempel og dato',
      summary: 'Gjør Unix-tid om til dato og tilbake, i en hvilken som helst tidssone.',
      keywords: ['epoch', 'tidsstempel', 'epoch-konverterer', 'millisekunder', 'unix timestamp'],
    },
    'regex-tester': {
      name: 'Regex-tester',
      summary: 'Test regulære uttrykk live, med grupper, forklaringer og erstatning.',
      keywords: ['regexp', 'regulært uttrykk', 'regex forklaring', 'regex match', 'test regex'],
    },
    'cron-expression-explainer': {
      name: 'Cron-forklarer',
      summary: 'Forklar en cron-plan med ord og list opp de neste kjøretidene.',
      keywords: ['crontab', 'cron-hjelper', 'cron-generator', 'tidsplan', 'cron uttrykk'],
    },
    'api-tester': {
      name: 'API-tester',
      summary: 'Send HTTP-forespørsler og les svaret: parametere, headere, body, autentisering og cURL.',
      keywords: [
        'rest-klient',
        'http-klient',
        'rest api tester',
        'curl',
        'api-forespørsel',
        'test api online',
      ],
    },
    'xml-formatter': {
      name: 'XML-formaterer',
      summary: 'Formater og valider XML.',
      keywords: ['xml-validator', 'valider xml', 'pen xml', 'formater xml'],
    },
    'sql-formatter': {
      name: 'SQL-formaterer',
      summary: 'Formater og minifiser SQL-spørringer.',
      keywords: ['sql beautifier', 'pen sql', 'formater sql', 'sql-spørring'],
    },
    'code-beautifier': {
      name: 'HTML-, CSS- og JS-formaterer',
      summary: 'Formater og minifiser HTML, CSS og JavaScript.',
      keywords: ['html-formaterer', 'css-formaterer', 'js-minifierer', 'formater kode', 'minifiser kode'],
    },
    'csv-viewer': {
      name: 'CSV-viser og -editor',
      summary: 'Åpne, sorter, filtrer og rediger CSV-filer.',
      keywords: ['csv-editor', 'åpne csv', 'csv-rens', 'rediger csv', 'csv online'],
    },
    'csv-charts': {
      name: 'CSV-diagrammer',
      summary: 'Lag et raskt diagram av en CSV-fil.',
      keywords: ['diagram fra csv', 'graf av csv', 'csv til diagram', 'csv til graf'],
    },
    'mock-data-generator': {
      name: 'Testdatagenerator',
      summary: 'Lag falske navn, adresser og rader som JSON eller CSV.',
      keywords: ['falske data', 'testdata', 'faker', 'dummydata', 'tilfeldige data'],
    },
    'http-status-codes': {
      name: 'HTTP-statuskoder',
      summary: 'Søkbar oversikt over alle HTTP-statuskoder.',
      keywords: ['404', '500', 'http-feil', 'statuskode', 'feilkoder'],
    },
    'curl-to-code': {
      name: 'cURL til kode',
      summary: 'Gjør en cURL-kommando om til fetch, axios eller Python.',
      keywords: ['curl til fetch', 'curl til python', 'konverter curl', 'curl til axios'],
    },
    // Color & Design
    'color-picker': {
      name: 'Fargevelger og fargekonverterer',
      summary: 'Velg en farge og få HEX, RGB, HSL, OKLCH og mer.',
      keywords: ['fargekonverterer', 'fargeplukker', 'pipette', 'hex-farge', 'fargekode'],
    },
    'hex-to-rgb': {
      name: 'HEX til RGB',
      summary: 'Gjør en HEX-fargekode om til RGB.',
      keywords: ['hex til rgb konverterer', 'rgb', 'hex til rgb online', 'fargekode til rgb'],
    },
    'rgb-to-hex': {
      name: 'RGB til HEX',
      summary: 'Gjør RGB-verdier om til en HEX-fargekode.',
      keywords: ['rgb til hex konverterer', 'hex-kode', 'rgb til hex online', 'rgb til fargekode'],
    },
    'hex-to-hsl': {
      name: 'HEX til HSL',
      summary: 'Gjør en HEX-fargekode om til HSL.',
      keywords: ['hsl', 'hex til hsl konverterer', 'hex til hsl online'],
    },
    'oklch-converter': {
      name: 'OKLCH-fargekonverterer',
      summary: 'Gjør en hvilken som helst farge om til OKLCH, OKLAB og LCH.',
      keywords: ['oklab', 'oklch', 'lch', 'css color 4'],
    },
    'palette-generator': {
      name: 'Fargepalettgenerator',
      summary: 'Lag fargepaletter som passer sammen ut fra én farge.',
      keywords: ['fargepalett', 'fargeskjema', 'komplementærfarge', 'triade', 'fargeharmoni'],
    },
    'color-palette-from-image': {
      name: 'Fargepalett fra bilde',
      summary: 'Hent ut hovedfargene fra et hvilket som helst bilde.',
      keywords: ['farger fra bilde', 'fargeuttrekker', 'dominerende farge', 'finn farger i bilde'],
    },
    'gradient-generator': {
      name: 'CSS-gradientgenerator',
      summary: 'Design lineære, radiale og koniske gradienter og kopier CSS-en.',
      keywords: ['css gradient', 'fargegradient', 'lineær gradient', 'konisk gradient', 'bakgrunnsgradient'],
    },
    'contrast-checker': {
      name: 'Kontrastsjekker',
      summary: 'Sjekk tekst- og bakgrunnsfarger mot WCAG AA og AAA.',
      keywords: ['wcag', 'universell utforming', 'fargekontrast', 'a11y', 'kontrastforhold'],
    },
    'color-shades-generator': {
      name: 'Fargenyansegenerator',
      summary: 'Lag en nyanseskala fra 50 til 950 ut fra en hvilken som helst farge.',
      keywords: ['nyanser av farge', 'tailwind-farger', 'fargeskala', 'lysere og mørkere farger'],
    },
    'random-color-generator': {
      name: 'Tilfeldig farge',
      summary: 'Lag fine, tilfeldige farger.',
      keywords: ['tilfeldig hex', 'tilfeldig fargevelger', 'fargegenerator', 'tilfeldig fargekode'],
    },
    'box-shadow-generator': {
      name: 'CSS-skyggegenerator',
      summary: 'Bygg myke skygger i flere lag og kopier CSS-en.',
      keywords: ['css box shadow', 'css skygge', 'slagskygge', 'skygge i flere lag'],
    },
    'glassmorphism-generator': {
      name: 'Glassmorphism-generator',
      summary: 'Lag frostede glasseffekter med uskarp bakgrunn.',
      keywords: ['frostet glass', 'backdrop filter', 'glass-ui', 'glassmorphism css'],
    },
    'px-to-rem': {
      name: 'PX til REM',
      summary: 'Regn om piksler til rem og rem til piksler.',
      keywords: ['rem til px', 'css-enheter', 'em', 'px til rem kalkulator'],
    },
    'type-scale-calculator': {
      name: 'Skriftskalakalkulator',
      summary: 'Lag en modulær skriftstørrelsesskala ut fra en grunnstørrelse og et forhold.',
      keywords: ['skriftstørrelser', 'modulær skala', 'typografi', 'skriftskala'],
    },
    // QR & Generators
    'qr-code-generator': {
      name: 'QR-kodegenerator',
      summary: 'Lag QR-koder for lenker, tekst, Wi-Fi, kontakter og mer. Last ned som SVG.',
      keywords: ['qr-kode', 'lag qr-kode', 'qr maker', 'gratis qr-kode', 'qr kode online'],
    },
    'url-qr-code': {
      name: 'QR-kode for URL',
      summary: 'Gjør en hvilken som helst nettadresse om til en QR-kode.',
      keywords: ['qr-kode for lenke', 'qr-kode nettside', 'lenke til qr', 'url til qr-kode'],
    },
    'wifi-qr-code': {
      name: 'QR-kode for Wi-Fi',
      summary: 'La gjestene koble til Wi-Fi ved å skanne en QR-kode.',
      keywords: ['wifi qr', 'qr-kode wifi', 'trådløst nett qr', 'wi-fi passord qr-kode'],
    },
    'vcard-qr-code': {
      name: 'QR-kode for vCard',
      summary: 'Del kontaktinformasjonen din med en QR-kode.',
      keywords: ['kontakt qr', 'visittkort qr', 'qr-kode kontakt', 'vcard qr'],
    },
    'email-qr-code': {
      name: 'QR-kode for e-post',
      summary: 'Lag en QR-kode som åpner en ferdig e-post.',
      keywords: ['mailto qr', 'qr-kode e-post', 'e-postadresse qr'],
    },
    'sms-qr-code': {
      name: 'QR-kode for SMS',
      summary: 'Lag en QR-kode som åpner en tekstmelding.',
      keywords: ['tekstmelding qr', 'qr-kode sms', 'sms qr'],
    },
    'qr-code-scanner': {
      name: 'QR-kodeskanner',
      summary: 'Skann en QR-kode med kameraet eller fra et bilde.',
      keywords: ['qr-leser', 'skann qr', 'qr-kode leser', 'les qr-kode'],
    },
    'invoice-generator': {
      name: 'Fakturagenerator',
      summary: 'Lag en spesifisert faktura med mva. og rabatter, lagret bare på enheten din.',
      keywords: ['lag faktura', 'gratis faktura', 'fakturamal', 'fakturering', 'faktura online'],
    },
    'receipt-generator': {
      name: 'Kvitteringsgenerator',
      summary: 'Lag en enkel kvittering.',
      keywords: ['lag kvittering', 'kvitteringsmal', 'kvittering online'],
    },
    'wheel-spinner': {
      name: 'Lykkehjul',
      summary: 'Snurr et hjul med navn eller valg og få en rettferdig, tilfeldig vinner.',
      keywords: ['trekkehjul', 'snurr hjulet', 'navnehjul', 'tilfeldig hjul', 'lykkehjul online'],
    },
    'random-name-picker': {
      name: 'Tilfeldig navnetrekker',
      summary: 'Trekk ett eller flere navn tilfeldig fra en liste.',
      keywords: ['trekk tilfeldig navn', 'lodtrekning', 'konkurranse', 'trekning', 'navnetrekning'],
    },
    'random-number-generator': {
      name: 'Tilfeldig tall',
      summary: 'Tilfeldige tall i et hvilket som helst område, med eller uten gjentakelser.',
      keywords: ['tilfeldig tallgenerator', 'trekk tall', 'lottotall', 'tilfeldig heltall'],
    },
    'dice-roller': {
      name: 'Terningkast',
      summary: 'Kast d6, d20 eller hvilke som helst terninger, som 3d8+2.',
      keywords: ['kast terning', 'd20', 'rollespill terninger', 'terning online', 'terningkaster'],
    },
    'coin-flip': {
      name: 'Kron eller mynt',
      summary: 'Kast en rettferdig mynt én gang eller mange ganger.',
      keywords: ['kast mynt', 'mynt eller krone', 'kron og mynt', 'myntkast'],
    },
    'team-generator': {
      name: 'Tilfeldig lagdeler',
      summary: 'Del en liste med navn inn i rettferdige, tilfeldige lag.',
      keywords: ['lagtrekker', 'lag grupper', 'tilfeldige grupper', 'del inn i lag', 'gruppegenerator'],
    },
    'utm-link-builder': {
      name: 'UTM-lenkebygger',
      summary: 'Legg til UTM-sporingsparametere på en hvilken som helst lenke.',
      keywords: ['utm builder', 'kampanje-url', 'sporingslenke', 'utm-parametere', 'lag utm-lenke'],
    },
    'tracking-link-cleaner': {
      name: 'Fjern sporing fra lenker',
      summary: 'Fjern utm_-, fbclid- og gclid-sporing fra lenker.',
      keywords: ['fjern utm', 'rens url', 'fjern sporingsparametere', 'rens lenke'],
    },
    'calendar-event-generator': {
      name: 'Kalenderhendelse (ICS)',
      summary: 'Lag en .ics-fil som legger en hendelse i en hvilken som helst kalender.',
      keywords: ['ics-fil', 'legg til i kalender', 'icalendar', 'kalenderinvitasjon', 'lag ics'],
    },
    'barcode-generator': {
      name: 'Strekkodegenerator',
      summary: 'Lag Code 128-, EAN- og UPC-strekkoder.',
      keywords: ['strekkode', 'ean', 'upc', 'code128', 'lag strekkode'],
    },
    'signature-maker': {
      name: 'Signaturgenerator',
      summary: 'Tegn eller skriv en signatur og last ned en gjennomsiktig PNG.',
      keywords: ['digital signatur', 'lag signatur', 'signatur generator', 'elektronisk signatur'],
    },
    // Privacy & Security
    'password-generator': {
      name: 'Passordgenerator',
      summary: 'Lag sterke, tilfeldige passord med nettleserens sikre tilfeldighetsgenerator.',
      keywords: ['tilfeldig passord', 'sterkt passord', 'trygt passord', 'lag passord', 'passord generator'],
    },
    'password-strength-checker': {
      name: 'Passordstyrkesjekker',
      summary: 'Finn ut hvor lenge et passord ville holde, uten å sende det noe sted.',
      keywords: ['passordsjekker', 'passordtest', 'hvor sterkt er passordet mitt', 'zxcvbn', 'test passord'],
    },
    'passphrase-generator': {
      name: 'Passfrasegenerator',
      summary: 'Lag passfraser som er lette å huske, av tilfeldige ord.',
      keywords: ['diceware', 'ordpassord', 'passfrase', 'passord av ord', 'husk passord'],
    },
    'api-key-generator': {
      name: 'API-nøkkel- og hemmelighetsgenerator',
      summary: 'Lag tilfeldige tokens i hex, Base64 eller bokstaver og tall.',
      keywords: ['token-generator', 'hemmelig nøkkel', 'tilfeldig hex', 'api-token', 'lag token'],
    },
    'text-encryptor': {
      name: 'Krypter og dekrypter tekst',
      summary: 'Krypter en melding med et passord med AES-256. Ingenting sendes på nett.',
      keywords: ['aes-kryptering', 'krypter tekst', 'dekrypter tekst', 'sikker melding', 'tekstkryptering'],
    },
    'file-encryptor': {
      name: 'Krypter og dekrypter fil',
      summary: 'Lås en hvilken som helst fil med passord og AES-256, rett i nettleseren.',
      keywords: ['krypter fil', 'passordbeskytt fil', 'dekrypter fil', 'fil kryptering'],
    },
    'metadata-cleaner': {
      name: 'Metadatarenser',
      summary: 'Fjern skjulte metadata fra bilder, PDF-er og Office-filer.',
      keywords: ['fjern metadata', 'rens fil', 'fjern skjult informasjon', 'slett metadata'],
    },
    'browser-privacy-check': {
      name: 'Personvernsjekk for nettleser',
      summary: 'Se hva nettleseren din avslører om deg.',
      keywords: [
        'hvilken nettleser har jeg',
        'fingeravtrykk',
        'nettleser personvern',
        'hva vet nettsider om meg',
      ],
    },
    'network-proof-badge': {
      name: 'Nettverksbevis',
      summary: 'Bevis i sanntid på at ingenting lastes opp mens du bruker et verktøy.',
      keywords: ['ingen opplasting', 'personvernbevis', 'ingenting sendes', 'bevis ingen opplasting'],
    },
    // Time & Focus
    'pomodoro-timer': {
      name: 'Pomodoro-timer',
      summary: 'Fokus- og pauseperioder med en lyd i slutten av hver, i nettleseren.',
      keywords: ['pomodoro-teknikken', 'studietimer', 'fokustimer', '25 minutter timer', 'pomodoro online'],
    },
    'countdown-timer': {
      name: 'Nedtelling',
      summary: 'Tell ned til en dato og del lenken med et navn på hendelsen.',
      keywords: [
        'nedtelling til dato',
        'dager til',
        'nedtelling til jul',
        'hendelse nedtelling',
        'nedtellingsur',
      ],
    },
    'online-timer': {
      name: 'Online timer',
      summary: 'Still inn en timer for minutter eller timer, med pause og alarm.',
      keywords: ['timer', 'kjøkkentimer', 'alarm', 'stille inn timer', 'tidtaker'],
    },
    'world-clock': {
      name: 'Verdensur',
      summary: 'Se klokkeslettet i flere byer samtidig, side ved side.',
      keywords: ['klokken i byer', 'tid rundt i verden', 'klokke', 'hva er klokken i', 'tidssoner verden'],
    },
    'time-zone-converter': {
      name: 'Tidssoneomregner',
      summary: 'Regn om et klokkeslett fra én tidssone til en annen, med hensyn til sommertid.',
      keywords: ['tidssone konverterer', 'regn om tid', 'norsk tid til', 'tidsforskjell', 'utc'],
    },
    'meeting-planner': {
      name: 'Møteplanlegger',
      summary: 'Finn timene som passer for alle på tvers av tidssoner.',
      keywords: ['beste tid for møte', 'felles tid', 'planlegg møte tidssoner', 'møtetid'],
    },
    stopwatch: {
      name: 'Stoppeklokke',
      summary: 'En stoppeklokke med rundetider som fortsetter å telle i bakgrunnen.',
      keywords: ['rundetider', 'stoppeklokke online', 'tidtaking', 'stoppeklokke med runder'],
    },
    'scratchpad-notes': {
      name: 'Notatblokk',
      summary: 'Skriv notater som lagres mens du skriver, med markdown. De forlater aldri enheten din.',
      keywords: ['notatblokk', 'notater online', 'raske notater', 'tekstblokk', 'blokk'],
    },
    'todo-kanban-board': {
      name: 'Gjøremål og kanban-tavle',
      summary: 'Flytt oppgaver mellom kolonner på en tavle som ligger på enheten din.',
      keywords: ['kanban', 'oppgavetavle', 'gjøremålsliste', 'huskeliste', 'trello-alternativ'],
    },
    'ambient-sounds': {
      name: 'Fokuslyder',
      summary: 'Regn, støy og binaurale beats som hjelper deg å konsentrere deg.',
      keywords: ['hvit støy', 'regnlyd', 'konsentrasjonsmusikk', 'binaural beats', 'studielyder'],
    },
  },
}
