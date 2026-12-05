import type { RegistryTranslation } from './types'

export const fi: RegistryTranslation = {
  categories: {
    pdf: { name: 'PDF', blurb: 'Yhdistä, jaa, pienennä ja allekirjoita PDF-tiedostoja' },
    image: { name: 'Kuvat', blurb: 'Muunna, pienennä, rajaa ja siisti valokuvia' },
    media: { name: 'Video ja ääni', blurb: 'Leikkaa, muunna ja pienennä videoita ja ääntä' },
    convert: {
      name: 'Muunnos ja arkistot',
      blurb: 'Vaihda tiedostomuotoja sekä pakkaa ja pura ZIP-tiedostoja',
    },
    writing: { name: 'Kirjoittaminen', blurb: 'Laske, vertaile, muotoile ja lainaa tekstiä' },
    latex: { name: 'LaTeX', blurb: 'Kirjoita, käännä ja esikatsele LaTeXia selaimessa' },
    study: { name: 'Opiskelu', blurb: 'Arvosanat, muistikortit ja opiskelun apuvälineet' },
    calc: { name: 'Laskimet', blurb: 'Matematiikka, yksiköt, prosentit ja päivämäärät' },
    dev: { name: 'Kehitys ja data', blurb: 'JSON, koodaajat, tiivisteet ja muuta' },
    color: { name: 'Värit ja suunnittelu', blurb: 'Valitse, muunna ja tarkista värejä' },
    generate: { name: 'QR ja generaattorit', blurb: 'QR-koodit, laskut ja satunnaisarvonnat' },
    privacy: { name: 'Yksityisyys ja turvallisuus', blurb: 'Salasanat ja yksityiset tiedostot' },
    time: { name: 'Aika ja keskittyminen', blurb: 'Ajastimet, aikavyöhykkeet ja muistiinpanot' },
  },
  tools: {
    // PDF
    'merge-pdf': {
      name: 'Yhdistä PDF',
      summary: 'Yhdistä PDF-tiedostot yhdeksi tiedostoksi haluamassasi järjestyksessä.',
      keywords: [
        'yhdistä pdf-tiedostot',
        'liitä pdf yhteen',
        'pdf yhdistäminen',
        'yhdista pdf online',
        'useita pdf:iä yhdeksi',
      ],
    },
    'split-pdf': {
      name: 'Jaa PDF',
      summary: 'Leikkaa PDF sivuvälien mukaan, joka N. sivulta tai yksi tiedosto sivua kohden.',
      keywords: ['pilko pdf', 'jaa pdf osiin', 'erota sivut pdf:stä', 'pdf jakaminen', 'jaa pdf online'],
    },
    'organize-pdf': {
      name: 'Järjestä PDF',
      summary: 'Järjestä, kierrä, poista ja kopioi sivuja sivuruudukossa.',
      keywords: ['pdf sivujen järjestys', 'järjestä pdf sivut', 'muokkaa pdf sivuja', 'kopioi pdf sivuja'],
    },
    'reorder-pdf-pages': {
      name: 'Vaihda PDF-sivujen järjestys',
      summary: 'Vedä PDF:n sivut uuteen järjestykseen.',
      keywords: [
        'järjestä pdf sivut uudelleen',
        'siirrä pdf sivuja',
        'pdf sivujärjestys',
        'vaihda sivujen paikkaa',
      ],
    },
    'rotate-pdf': {
      name: 'Kierrä PDF',
      summary: 'Käännä PDF:n kaikkia tai joitakin sivuja 90, 180 tai 270 astetta.',
      keywords: ['käännä pdf', 'pdf sivut sivuttain', 'pdf väärinpäin', 'kierrä pdf sivuja'],
    },
    'delete-pdf-pages': {
      name: 'Poista PDF-sivuja',
      summary: 'Poista ei-toivotut sivut PDF-tiedostosta.',
      keywords: ['poista sivuja pdf:stä', 'pdf sivun poisto', 'leikkaa sivuja pois', 'poista pdf sivu'],
    },
    'extract-pdf-pages': {
      name: 'Poimi PDF-sivuja',
      summary: 'Tallenna vain valitsemasi sivut uudeksi PDF:ksi.',
      keywords: ['pura sivuja pdf:stä', 'valitse pdf sivut', 'tallenna tietyt sivut', 'erota sivuja pdf:stä'],
    },
    'add-page-numbers-to-pdf': {
      name: 'Lisää sivunumerot PDF:ään',
      summary: 'Numeroi PDF-sivut muodossa 3 / 10, i, ii, iii tai A, B, C mihin kohtaan sivua tahansa.',
      keywords: [
        'sivunumerot pdf',
        'numeroi pdf sivut',
        'sivunumerointi',
        'alatunniste',
        'roomalaiset numerot',
        'ylätunniste',
      ],
    },
    'watermark-pdf': {
      name: 'PDF-vesileima',
      summary: 'Leimaa PDF-sivuille teksti tai logo kerran tai toistettuna, läpinäkyvyys säädettävissä.',
      keywords: [
        'vesileima pdf',
        'lisää vesileima',
        'luonnos leima',
        'luottamuksellinen',
        'logo pdf:ään',
        'lisää kuva pdf:ään',
      ],
    },
    'reverse-pdf-pages': {
      name: 'Käännä PDF-sivujen järjestys',
      summary: 'Käännä PDF:n sivujärjestys niin, että viimeinen sivu tulee ensimmäiseksi.',
      keywords: ['käänteinen järjestys', 'pdf takaperin', 'viimeinen sivu ensin', 'käännä sivujärjestys'],
    },
    'n-up-pdf': {
      name: 'PDF useita sivuja arkille',
      summary: 'Tulosta 2, 4, 6 tai 9 PDF-sivua yhdelle arkille ja säästä paperia.',
      keywords: [
        'useita sivuja arkille',
        'pdf monta sivua yhdelle sivulle',
        '2 sivua arkille',
        '4 sivua arkille',
        'pdf tulostus säästä paperia',
      ],
    },
    'pdf-to-booklet': {
      name: 'PDF vihkoksi',
      summary: 'Järjestä sivut niin, että kaksipuolinen tuloste taittuu vihkoksi.',
      keywords: ['vihkotulostus', 'pdf vihko', 'taitettava vihko', 'pdf esite tulostus'],
    },
    'flatten-pdf': {
      name: 'Litistä PDF',
      summary: 'Muuta lomakekentät tavalliseksi sivusisällöksi, jotta kukaan ei voi muokata niitä.',
      keywords: ['litistä lomake', 'lukitse lomakekentät', 'poista täytettävyys', 'pdf lomake kiinteäksi'],
    },
    'split-pdf-odd-even': {
      name: 'Jaa PDF parittomiin ja parillisiin sivuihin',
      summary: 'Tallenna PDF:n parittomat ja parilliset sivut kahdeksi tiedostoksi.',
      keywords: [
        'parittomat sivut',
        'parilliset sivut',
        'pdf parittomat parilliset',
        'kaksipuolinen tulostus',
      ],
    },
    'bates-numbering-pdf': {
      name: 'Bates-numerointi PDF:lle',
      summary: 'Leimaa jokaiselle sivulle juokseva asiakirjanumero, esimerkiksi DOC-000123.',
      keywords: ['bates numerointi', 'asiakirjanumero', 'juokseva numerointi', 'liitenumerot'],
    },
    'image-to-pdf': {
      name: 'Kuva PDF:ksi',
      summary: 'Muuta JPG-, PNG- ja WebP-kuvat yhdeksi PDF:ksi.',
      keywords: ['kuvat pdf:ksi', 'valokuva pdf:ksi', 'kuva pdf muotoon', 'muunna kuva pdf'],
    },
    'jpg-to-pdf': {
      name: 'JPG PDF:ksi',
      summary: 'Muuta JPG-kuvat PDF:ksi sivukoolla ja marginaaleilla.',
      keywords: ['jpeg pdf:ksi', 'valokuva pdf:ksi', 'muunna jpg pdf', 'jpg pdf online'],
    },
    'png-to-pdf': {
      name: 'PNG PDF:ksi',
      summary: 'Muuta PNG-kuvat PDF:ksi sivukoolla ja marginaaleilla.',
      keywords: ['kuvakaappaus pdf:ksi', 'muunna png pdf', 'png pdf online'],
    },
    'pdf-to-jpg': {
      name: 'PDF JPG:ksi',
      summary: 'Tallenna jokainen PDF-sivu JPG-kuvana, ZIP-tiedostossa.',
      keywords: ['pdf jpeg:ksi', 'pdf kuvaksi', 'muunna pdf jpg', 'pdf jpg online'],
    },
    'pdf-to-png': {
      name: 'PDF PNG:ksi',
      summary: 'Tallenna jokainen PDF-sivu terävänä PNG-kuvana, ZIP-tiedostossa.',
      keywords: ['pdf kuvaksi', 'pdf kuvakaappaus', 'muunna pdf png', 'pdf png online'],
    },
    'pdf-to-webp': {
      name: 'PDF WebP:ksi',
      summary: 'Tallenna jokainen PDF-sivu pienenä WebP-kuvana, ZIP-tiedostossa.',
      keywords: ['pdf kuvaksi', 'pdf webp muotoon', 'muunna pdf webp'],
    },
    'unlock-pdf': {
      name: 'Avaa PDF:n lukitus',
      summary: 'Poista PDF:n salasana tai tulostus- ja kopiointirajoitukset.',
      keywords: [
        'poista pdf salasana',
        'pdf salasanan poisto',
        'pura salaus',
        'poista rajoitukset',
        'avaa suojattu pdf',
      ],
    },
    'protect-pdf': {
      name: 'Suojaa PDF salasanalla',
      summary: 'Lukitse PDF salasanalla AES-256-salauksella.',
      keywords: ['pdf salasana', 'salaa pdf', 'lukitse pdf', 'suojaa pdf'],
    },
    'compress-pdf': {
      name: 'Pienennä PDF',
      summary: 'Pienennä PDF:n kokoa: häviötön pakkaus, vahvempi kuvien pienennys tai tiettyyn kokoon.',
      keywords: ['pdf pakkaus', 'pakkaa pdf', 'pienennä pdf koko', 'pdf pienemmäksi', 'pdf sähköpostiin'],
    },
    'compress-pdf-to-1mb': {
      name: 'Pienennä PDF alle 1 MB',
      summary: 'Pienennä PDF alle 1 MB:n kokoon lomakkeita ja lähetyksiä varten.',
      keywords: ['pdf alle 1mb', 'pienennä pdf 1 mb', 'latausraja', 'sähköpostin kokoraja'],
    },
    'compress-pdf-to-200kb': {
      name: 'Pienennä PDF alle 200 KB',
      summary: 'Pienennä PDF alle 200 KB:n kokoon tiukkoja lähetysrajoja varten.',
      keywords: ['pdf alle 200kb', 'pienennä pdf 200 kb', 'hakemuksen liite'],
    },
    'pdf-to-text': {
      name: 'PDF tekstiksi',
      summary: 'Kopioi PDF:n valittavissa oleva teksti sivu kerrallaan.',
      keywords: ['pura teksti pdf:stä', 'pdf txt-muotoon', 'kopioi teksti pdf:stä', 'lue pdf'],
    },
    'sign-pdf': {
      name: 'Allekirjoita PDF',
      summary: 'Piirrä tai lataa allekirjoituksesi ja aseta se PDF-sivulle.',
      keywords: [
        'allekirjoitus pdf',
        'sähköinen allekirjoitus',
        'lisää allekirjoitus',
        'allekirjoita asiakirja',
      ],
    },
    'edit-pdf-metadata': {
      name: 'Muokkaa PDF:n metatietoja',
      summary: 'Katso ja muuta PDF:n otsikkoa, tekijää ja aihetta.',
      keywords: ['pdf ominaisuudet', 'pdf tekijä', 'pdf otsikko', 'asiakirjan tiedot'],
    },
    'remove-pdf-metadata': {
      name: 'Poista PDF:n metatiedot',
      summary: 'Poista tekijä, ohjelma ja päivämäärät PDF:stä ennen jakamista.',
      keywords: ['puhdista metatiedot', 'poista tekijätiedot', 'anonymisoi pdf', 'yksityisyys'],
    },
    'pdf-page-counter': {
      name: 'PDF-sivulaskuri',
      summary: 'Laske PDF:n sivut ja katso sivukoko.',
      keywords: ['montako sivua', 'sivumäärä', 'pdf koko', 'pdf tiedot'],
    },
    'pdf-to-word': {
      name: 'PDF Wordiksi',
      summary: 'Muuta PDF muokattavaksi Word-asiakirjaksi (teksti ja perusasettelu).',
      keywords: ['pdf docx-muotoon', 'muunna wordiksi', 'muokattava pdf', 'pdf word online'],
    },
    'word-to-pdf': {
      name: 'Word PDF:ksi',
      summary: 'Muuta Word-asiakirja PDF:ksi otsikoineen, listoineen, taulukoineen ja kuvineen.',
      keywords: [
        'docx pdf:ksi',
        'doc pdf:ksi',
        'muunna word pdf',
        'word-asiakirja pdf:ksi',
        'tallenna word pdf:nä',
      ],
    },
    'document-scanner': {
      name: 'Asiakirjaskanneri',
      summary: 'Skannaa paperi kameralla: oikaise sivut, siisti ne ja tallenna yhdeksi PDF:ksi.',
      keywords: [
        'skannaa asiakirja',
        'kameraskanneri',
        'skannaa pdf:ksi',
        'puhelinskanneri',
        'valokuva pdf:ksi',
        'skannaa kuitti',
      ],
    },
    'ocr-pdf': {
      name: 'PDF OCR',
      summary: 'Tee skannatusta PDF:stä haettava ja kopioitava. Lukee 17 kieltä laitteellasi.',
      keywords: [
        'haettava pdf',
        'skannattu pdf',
        'kuva tekstiksi',
        'tekstintunnistus',
        'ocr',
        'kopioi teksti skannatusta pdf:stä',
      ],
    },
    'pdf-editor': {
      name: 'PDF-editori',
      summary: 'Muokkaa PDF:n sanoja, merkitse, allekirjoita, peitä yksityiset kohdat ja järjestä sivuja.',
      keywords: [
        'muokkaa pdf',
        'muokkaa pdf tekstiä',
        'korosta pdf',
        'lisää teksti pdf:ään',
        'lisää kuva pdf:ään',
        'mustaa teksti',
      ],
    },
    'crop-pdf': {
      name: 'Rajaa PDF',
      summary: 'Leikkaa PDF-sivujen marginaalit pois.',
      keywords: ['leikkaa pdf', 'poista marginaalit', 'muuta sivukokoa'],
    },
    'redact-pdf': {
      name: 'Sensuroi PDF',
      summary: 'Peitä yksityinen teksti ja alueet PDF:stä pysyvästi mustalla.',
      keywords: ['mustaa teksti', 'piilota teksti', 'sensuroi', 'poista teksti pdf:stä', 'puhdista pdf'],
    },
    'compare-pdfs': {
      name: 'Vertaa PDF-tiedostoja',
      summary: 'Näe sanojen ja sivujen muutokset PDF:n kahden version välillä.',
      keywords: ['pdf vertailu', 'pdf erot', 'muutokset pdf:ien välillä', 'vertaa kahta pdf:ää'],
    },
    // Image
    'image-converter': {
      name: 'Kuvamuunnin',
      summary: 'Muunna JPG-, PNG-, WebP-, AVIF-, BMP- ja ICO-muotojen välillä. Mitään ei lähetetä.',
      keywords: [
        'muunna kuva',
        'vaihda kuvan tiedostomuoto',
        'valokuvamuunnin',
        'kuvan muunnin',
        'jpeg png webp',
      ],
    },
    'heic-to-jpg': {
      name: 'HEIC JPG:ksi',
      summary: 'Muuta iPhonen HEIC-kuvat JPG:ksi, jonka voi avata missä tahansa.',
      keywords: ['heic jpeg:ksi', 'iphone kuva', 'heif', 'muunna heic', 'heic jpg online'],
    },
    'heic-to-png': {
      name: 'HEIC PNG:ksi',
      summary: 'Muuta iPhonen HEIC-kuvat häviöttömäksi PNG:ksi.',
      keywords: ['heif png:ksi', 'iphone kuva', 'muunna heic png'],
    },
    'png-to-jpg': {
      name: 'PNG JPG:ksi',
      summary: 'Muuta PNG pienemmäksi JPG:ksi, läpinäkyvyydelle taustaväri.',
      keywords: ['png jpeg:ksi', 'muunna png', 'png jpg online'],
    },
    'jpg-to-png': {
      name: 'JPG PNG:ksi',
      summary: 'Muuta JPG-kuvat häviöttömäksi PNG:ksi.',
      keywords: ['jpeg png:ksi', 'muunna jpg', 'jpg png online'],
    },
    'webp-to-jpg': {
      name: 'WebP JPG:ksi',
      summary: 'Muuta WebP-kuvat JPG:ksi, joka toimii kaikissa sovelluksissa.',
      keywords: ['webp jpeg:ksi', 'muunna webp', 'webp jpg online'],
    },
    'webp-to-png': {
      name: 'WebP PNG:ksi',
      summary: 'Muuta WebP-kuvat PNG:ksi säilyttäen läpinäkyvyyden.',
      keywords: ['muunna webp', 'webp png online', 'webp kuva png muotoon'],
    },
    'png-to-webp': {
      name: 'PNG WebP:ksi',
      summary: 'Pienennä PNG-tiedostot WebP:ksi säilyttäen läpinäkyvyyden.',
      keywords: ['muunna png', 'pienempi png', 'png webp online'],
    },
    'jpg-to-webp': {
      name: 'JPG WebP:ksi',
      summary: 'Muuta JPG-kuvat pienemmiksi WebP-tiedostoiksi.',
      keywords: ['jpeg webp:ksi', 'muunna jpg', 'jpg webp online'],
    },
    'avif-to-jpg': {
      name: 'AVIF JPG:ksi',
      summary: 'Muuta AVIF-kuvat JPG:ksi, joka aukeaa kaikkialla.',
      keywords: ['avif jpeg:ksi', 'muunna avif', 'avif jpg online'],
    },
    'avif-to-png': {
      name: 'AVIF PNG:ksi',
      summary: 'Muuta AVIF-kuvat PNG:ksi.',
      keywords: ['muunna avif', 'avif png online', 'avif kuva png muotoon'],
    },
    'jpg-to-avif': {
      name: 'JPG AVIF:ksi',
      summary: 'Pienennä kuvat AVIF:llä, verkon pienimmällä kuvamuodolla.',
      keywords: ['png avif:ksi', 'muunna avif muotoon', 'jpg avif online'],
    },
    'gif-to-png': {
      name: 'GIF PNG:ksi',
      summary: 'Tallenna GIF:n ensimmäinen ruutu PNG-kuvana.',
      keywords: ['gif jpg:ksi', 'gifin ruutu', 'gif kuvaksi'],
    },
    'bmp-to-png': {
      name: 'BMP PNG:ksi',
      summary: 'Muuta vanhat BMP-kuvat pienikokoisiksi PNG:iksi.',
      keywords: ['bmp jpg:ksi', 'bittikartta', 'muunna bmp'],
    },
    'image-to-bmp': {
      name: 'Kuva BMP:ksi',
      summary: 'Muuta mikä tahansa kuva 24-bittiseksi BMP-tiedostoksi.',
      keywords: ['png bmp:ksi', 'jpg bmp:ksi', 'muunna bmp muotoon'],
    },
    'image-to-ico': {
      name: 'Kuva ICO:ksi',
      summary: 'Tee Windows- tai selainkuvake (ICO) mistä tahansa kuvasta.',
      keywords: ['png ico:ksi', 'jpg ico:ksi', 'kuvakkeen tekijä', 'ico muunnin'],
    },
    'compress-image': {
      name: 'Pienennä kuvan tiedostokoko',
      summary: 'Pienennä JPG-, PNG-, WebP- ja AVIF-tiedostoja ja näe koot ennen ja jälkeen.',
      keywords: ['kuvan pakkaus', 'pakkaa kuva', 'pienennä kuvan koko', 'optimoi kuva', 'kuvapakkaaja'],
    },
    'batch-compress-images': {
      name: 'Pienennä useita kuvia',
      summary: 'Pienennä monta kuvaa kerralla ja lataa ne yhdessä ZIP-tiedostona.',
      keywords: ['pakkaa useita kuvia', 'massapakkaus kuvat', 'pienennä kuvat kerralla', 'pakkaa valokuvat'],
    },
    'compress-jpg': {
      name: 'Pienennä JPG',
      summary: 'Pienennä JPG-kuvia MozJPEG:llä säilyttäen terävyyden.',
      keywords: ['pakkaa jpeg', 'pienennä jpg koko', 'jpg pakkaus', 'jpg pienemmäksi'],
    },
    'compress-png': {
      name: 'Pienennä PNG',
      summary: 'Häviötön PNG-optimointi: pienemmät tiedostot, samat pikselit.',
      keywords: ['png pakkaus', 'pienennä png koko', 'optimoi png', 'pakkaa png'],
    },
    'compress-webp': {
      name: 'Pienennä WebP',
      summary: 'Pienennä WebP-kuvia ja vertaa kokoa.',
      keywords: ['pienennä webp koko', 'webp pakkaus', 'pakkaa webp'],
    },
    'compress-image-to-100kb': {
      name: 'Pienennä kuva alle 100 KB',
      summary: 'Pienennä kuva alle 100 KB:n kokoon mahdollisimman hyvällä laadulla.',
      keywords: ['kuva alle 100kb', 'pienennä kuva 100 kb', 'kuvan koko kb'],
    },
    'compress-image-to-200kb': {
      name: 'Pienennä kuva alle 200 KB',
      summary: 'Pienennä kuva alle 200 KB:n kokoon mahdollisimman hyvällä laadulla.',
      keywords: ['kuva alle 200kb', 'pienennä kuva 200 kb', 'kuvan koko kb'],
    },
    'resize-image': {
      name: 'Muuta kuvan kokoa',
      summary: 'Muuta kuvien kokoa pikseleinä, prosentteina tai esiasetuksella, yksi tai monta kerralla.',
      keywords: [
        'kuvan koon muutos',
        'muuta kuvan kokoa',
        'skaalaa kuva',
        'pienennä kuva',
        'kuvien koon muutos kerralla',
      ],
    },
    'batch-resize-images': {
      name: 'Muuta useiden kuvien kokoa',
      summary: 'Muuta monen kuvan koko kerralla samaksi ja lataa ne ZIP-tiedostona.',
      keywords: [
        'massakoon muutos',
        'muuta usean kuvan kokoa',
        'pienennä kuvat kerralla',
        'kuvien koon muutos',
      ],
    },
    'watermark-image': {
      name: 'Lisää vesileima kuvaan',
      summary: 'Lisää kuviin tekstiä tai logo kulmaan tai toistettuna, läpinäkyvyydellä.',
      keywords: ['lisää vesileima kuvaan', 'kuvan vesileima', 'lisää teksti kuvaan', 'logo kuvaan', 'leima'],
    },
    'social-image-resizer': {
      name: 'Muuta kuvan koko someen',
      summary: 'Muuta kuva Instagramin, Storyn, YouTuben, X:n ja LinkedInin kokoon yhdellä napsautuksella.',
      keywords: [
        'instagram kuvan koko',
        'youtube pikkukuvan koko',
        'story koko',
        'og kuvan koko',
        'some kuvakoot',
      ],
    },
    'crop-image': {
      name: 'Rajaa kuva',
      summary: 'Rajaa kuva mille tahansa alueelle tai kuvasuhteelle, esim. 1:1, 4:5 tai 16:9.',
      keywords: ['kuvan rajaus', 'rajaa valokuva', 'kuvasuhde', 'leikkaa kuva'],
    },
    'passport-photo-maker': {
      name: 'Passikuvan tekijä',
      summary: 'Rajaa kuva passin ja viisumin kokoon tulostusvalmiiksi.',
      keywords: ['passikuvan koko', 'henkilökuva', 'viisumikuva', 'passikuva itse'],
    },
    'rotate-image': {
      name: 'Kierrä kuva',
      summary: 'Käännä kuvaa 90 astetta tai mihin kulmaan tahansa.',
      keywords: ['käännä kuva', 'kierrä valokuva', 'kuvan kääntö'],
    },
    'flip-image': {
      name: 'Peilaa kuva',
      summary: 'Peilaa kuva vaaka- tai pystysuunnassa.',
      keywords: ['käännä kuva peilikuvaksi', 'peilikuva', 'peilaa valokuva'],
    },
    'exif-remover': {
      name: 'EXIF-tietojen poisto',
      summary: 'Poista sijainti, kamera ja muut piilotiedot kuvista ilman uudelleentallennusta.',
      keywords: [
        'poista metatiedot',
        'poista exif',
        'poista gps kuvasta',
        'poista sijainti',
        'kuvan yksityisyys',
      ],
    },
    'exif-viewer': {
      name: 'EXIF-katselin',
      summary: 'Näe kuvaan piilotettu kamera, päivämäärä, asetukset ja GPS-sijainti.',
      keywords: [
        'kuvan metatiedot',
        'valokuvan tiedot',
        'exif tiedot',
        'kuvan gps sijainti',
        'missä kuva on otettu',
      ],
    },
    'svg-to-png': {
      name: 'SVG PNG:ksi',
      summary: 'Muuta SVG PNG:ksi mihin kokoon tahansa säilyttäen läpinäkyvyyden.',
      keywords: ['muunna svg', 'svg rasteriksi', 'svg kuvaksi'],
    },
    'svg-to-jpg': {
      name: 'SVG JPG:ksi',
      summary: 'Muuta SVG JPG:ksi mihin kokoon tahansa.',
      keywords: ['svg jpeg:ksi', 'muunna svg', 'svg jpg online'],
    },
    'favicon-generator': {
      name: 'Favicon-generaattori',
      summary: 'Tee koko favicon-paketti yhdestä kuvasta: ICO, PNG:t, manifesti ja HTML.',
      keywords: ['favicon tekijä', 'png faviconiksi', 'apple touch icon', 'sivuston kuvake', 'favicon.ico'],
    },
    'remove-background': {
      name: 'Poista tausta kuvasta',
      summary: 'Poista kuvan tausta laitteella toimivalla tekoälyllä: läpinäkyvä, uusi väri tai sumennus.',
      keywords: [
        'poista tausta',
        'läpinäkyvä tausta',
        'taustan poisto kuvasta',
        'rajaa kohde',
        'taustan vaihto',
        'sumenna tausta',
      ],
    },
    'image-to-text': {
      name: 'Kuva tekstiksi (OCR)',
      summary: 'Kopioi teksti kuvista ja kuvakaappauksista 17 kielellä, laitteellasi.',
      keywords: [
        'ocr',
        'skannaa teksti',
        'valokuva tekstiksi',
        'kuvakaappaus tekstiksi',
        'pura teksti kuvasta',
        'tekstintunnistus',
      ],
    },
    'image-upscaler': {
      name: 'Suurenna kuva tekoälyllä',
      summary: 'Suurenna kuvat 2- tai 4-kertaisiksi tekoälyllä, laitteellasi.',
      keywords: ['suurenna kuva', 'paranna kuvan laatua', 'tekoäly suurennus'],
    },
    // Video & Audio
    'video-converter': {
      name: 'Videomuunnin',
      summary: 'Muunna video MP4-, WebM-, MOV- tai MKV-muotoon selaimessa. Mitään ei lähetetä.',
      keywords: ['muunna video', 'vaihda videon tiedostomuoto', 'videomuodon muunnin', 'mp4', 'webm', 'mov'],
    },
    'mov-to-mp4': {
      name: 'MOV MP4:ksi',
      summary: 'Muuta iPhonen ja QuickTimen MOV-videot MP4:ksi, joka toimii kaikkialla.',
      keywords: ['muunna mov', 'iphone video mp4:ksi', 'quicktime mp4:ksi', 'mov mp4 online'],
    },
    'mp4-to-webm': {
      name: 'MP4 WebM:ksi',
      summary: 'Muunna MP4 WebM:ksi, pieneksi videomuodoksi verkkosivuille.',
      keywords: ['muunna mp4 webm muotoon', 'webm muunnin', 'mp4 webm online'],
    },
    'webm-to-mp4': {
      name: 'WebM MP4:ksi',
      summary: 'Muuta WebM-videot ja näyttötallenteet MP4:ksi mille tahansa soittimelle.',
      keywords: ['muunna webm', 'webm mp4 muunnin', 'webm mp4 online'],
    },
    'mkv-to-mp4': {
      name: 'MKV MP4:ksi',
      summary: 'Muunna MKV-videot MP4:ksi, jotta puhelimet ja televisiot toistavat ne.',
      keywords: ['muunna mkv', 'matroska mp4:ksi', 'mkv mp4 online'],
    },
    'mute-video': {
      name: 'Mykistä video',
      summary: 'Poista videon ääni ja jätä kuva koskemattomaksi.',
      keywords: ['poista ääni videosta', 'video ilman ääntä', 'äänen poisto', 'hiljennä video'],
    },
    'extract-audio': {
      name: 'Irrota ääni videosta',
      summary: 'Tallenna videon ääni M4A-, WAV- tai OGG-tiedostona.',
      keywords: ['video äänitiedostoksi', 'irrota ääni', 'mp4 mp3:ksi', 'ääni videosta', 'video mp3'],
    },
    'mp4-to-wav': {
      name: 'MP4 WAV:ksi',
      summary: 'Tallenna MP4-videon ääni pakkaamattomana WAV-tiedostona.',
      keywords: ['video wav:ksi', 'pura wav', 'mov wav:ksi'],
    },
    'audio-converter': {
      name: 'Äänimuunnin',
      summary: 'Muunna ääni M4A-, WAV-, OGG- ja WebM-äänimuotojen välillä.',
      keywords: ['muunna ääni', 'äänitiedoston muunnin', 'wav muunnin', 'äänimuodon vaihto'],
    },
    'm4a-to-wav': {
      name: 'M4A WAV:ksi',
      summary: 'Muunna M4A- ja AAC-ääni WAV:ksi muokkausta varten.',
      keywords: ['muunna m4a', 'aac wav:ksi', 'm4a wav online'],
    },
    'wav-to-m4a': {
      name: 'WAV M4A:ksi',
      summary: 'Pienennä WAV-äänitteet pieniksi M4A-tiedostoiksi.',
      keywords: ['muunna wav', 'pakkaa wav', 'wav aac:ksi'],
    },
    'rotate-video': {
      name: 'Kierrä video',
      summary: 'Käännä videota 90, 180 tai 270 astetta tai peilaa se suoraan selaimessa.',
      keywords: [
        'kierrä mp4',
        'peilaa video',
        'korjaa sivuttain oleva video',
        'käännä video',
        'video väärinpäin',
      ],
    },
    'crop-video': {
      name: 'Rajaa video',
      summary: 'Rajaa video neliöksi, pystyyn 9:16, 16:9 tai 4:5 somejulkaisuja varten.',
      keywords: ['videon rajaus', 'neliövideo', 'rajaa video instagramiin', 'pystyvideo', '9:16'],
    },
    'resize-video': {
      name: 'Muuta videon kokoa',
      summary: 'Pienennä video 1080p-, 720p- tai 480p-kokoon, jotta tiedosto pienenee.',
      keywords: [
        'vaihda videon resoluutio',
        'videon koon muutos',
        'pienennä videon resoluutio',
        '720p',
        '1080p',
      ],
    },
    'change-video-speed': {
      name: 'Muuta videon nopeutta',
      summary: 'Nopeuta tai hidasta videota puolesta nopeudesta nelinkertaiseen.',
      keywords: ['nopeuta videota', 'hidasta videota', 'videon nopeus', 'pikakelaus', 'hidastus'],
    },
    'normalize-audio': {
      name: 'Normalisoi ääni',
      summary: 'Tasaa äänen tai videon voimakkuus niin, että huippu on aivan täyden asteikon alapuolella.',
      keywords: ['äänen normalisointi', 'tee äänestä kovempi', 'äänenvoimakkuus', 'huippunormalisointi'],
    },
    'change-audio-volume': {
      name: 'Muuta äänenvoimakkuutta',
      summary: 'Tee äänestä tai videosta kovempi tai hiljaisempi: 0–300 %.',
      keywords: [
        'lisää äänenvoimakkuutta',
        'äänen vahvistus',
        'tee videosta kovempi',
        'hiljennä ääni',
        'äänenvoimakkuus',
      ],
    },
    'stereo-to-mono': {
      name: 'Stereo monoksi',
      summary: 'Sekoita stereoääni yhdelle kanavalle.',
      keywords: ['muunna stereo monoksi', 'monoääni', 'yhdistä kanavat'],
    },
    'compress-video': {
      name: 'Pienennä videon koko',
      summary: 'Pienennä videota reilusti valmiilla laatuasetuksella suoraan selaimessa.',
      keywords: ['videon pakkaus', 'pakkaa video', 'pienennä videon tiedostokoko', 'video pienemmäksi'],
    },
    'compress-video-to-size': {
      name: 'Pienennä video tiettyyn kokoon',
      summary: 'Valitse tiedostokoko, esim. 25 MB, ja pienennämme videon sen alle.',
      keywords: ['video tiettyyn kokoon', 'pienennä video mb', 'tavoitekoko video'],
    },
    'compress-video-to-10mb': {
      name: 'Pienennä video alle 10 MB',
      summary: 'Pienennä video alle 10 MB:n kokoon, jotta sen voi lähettää viesteissä ja foorumeilla.',
      keywords: ['video alle 10mb', 'discord videon koko', 'pienennä video 10mb'],
    },
    'compress-video-to-25mb': {
      name: 'Pienennä video alle 25 MB',
      summary: 'Pienennä video alle 25 MB:n kokoon, jotta se mahtuu sähköpostiin.',
      keywords: ['video alle 25mb', 'sähköpostin videon koko', 'gmail video', 'pienennä video 25mb'],
    },
    'trim-video': {
      name: 'Leikkaa video',
      summary: 'Leikkaa videon alku ja loppu, mahdollisuuksien mukaan laadun heikkenemättä.',
      keywords: ['videon leikkuri', 'katkaise video', 'videon leikkaus', 'pätkä videosta', 'lyhennä video'],
    },
    'video-to-gif': {
      name: 'Video GIF:ksi',
      summary: 'Muuta pätkä animoiduksi GIF:ksi. Valitse alku, pituus, nopeus ja koko.',
      keywords: ['gif tekijä', 'muunna video gif', 'tee gif', 'pätkä gif:ksi'],
    },
    'mp4-to-gif': {
      name: 'MP4 GIF:ksi',
      summary: 'Muunna MP4-video animoiduksi GIF:ksi selaimessa.',
      keywords: ['muunna mp4 gif', 'mp4 gif online', 'gif tekijä'],
    },
    'mov-to-gif': {
      name: 'MOV GIF:ksi',
      summary: 'Muuta iPhonen MOV-pätkä animoiduksi GIF:ksi.',
      keywords: ['muunna mov gif', 'iphone video gif:ksi', 'mov gif online'],
    },
    'webm-to-gif': {
      name: 'WebM GIF:ksi',
      summary: 'Muuta WebM-video tai näyttötallenne animoiduksi GIF:ksi.',
      keywords: ['muunna webm gif', 'webm gif online', 'webm animaatioksi'],
    },
    'video-to-images': {
      name: 'Video kuviksi',
      summary: 'Tallenna videon ruutuja PNG-, JPG- tai WebP-kuvina: yksi, useita tai tasaisin välein.',
      keywords: [
        'pura ruudut videosta',
        'videon ruudut',
        'video jpg:ksi',
        'kuvakaappaus videosta',
        'video png:ksi',
      ],
    },
    'audio-trimmer': {
      name: 'Äänen leikkuri',
      summary: 'Leikkaa ääntä aaltomuodosta ja lisää sisään- ja uloshäivytys. Mitään ei lähetetä.',
      keywords: ['äänen leikkaus', 'leikkaa ääni', 'mp3 leikkuri', 'soittoäänen tekijä', 'äänieditori'],
    },
    'audio-fade': {
      name: 'Äänen häivytys',
      summary: 'Häivytä ääni sisään alussa ja ulos lopussa, aaltomuoto apunasi.',
      keywords: ['häivytä ääni ulos', 'musiikin häivytys sisään', 'fade out', 'äänen häivytys'],
    },
    'speech-to-text': {
      name: 'Puhe tekstiksi',
      summary: 'Muuta luennot, puheviestit ja videot tekstiksi aikaleimoilla. Toimii laitteellasi.',
      keywords: [
        'litteroi ääni',
        'ääni tekstiksi',
        'video tekstiksi',
        'luennon litterointi',
        'puheentunnistus',
        'tekstitys',
      ],
    },
    'voice-recorder': {
      name: 'Äänitallennin',
      summary: 'Äänitä puheesi mikrofonilla ja lataa tallenne. Mitään ei lähetetä.',
      keywords: ['äänitys', 'äänitä ääntä', 'mikrofonitallennin', 'sanelukone'],
    },
    'screen-recorder': {
      name: 'Näytön tallennin',
      summary: 'Tallenna näyttösi, ikkuna tai välilehti, halutessasi äänen kanssa.',
      keywords: [
        'näytön tallennus',
        'tallenna näyttö',
        'näyttövideo',
        'selaimen välilehden tallennus',
        'työpöydän tallennin',
      ],
    },
    'webcam-recorder': {
      name: 'Verkkokameran tallennin',
      summary: 'Tallenna video kameralla ja mikrofonilla ja lataa se.',
      keywords: ['kameran tallennus', 'tallenna webcam', 'videon tallennus verkossa', 'webkamera'],
    },
    // Convert & Archive
    'zip-files': {
      name: 'Pakkaa ZIP-tiedostoksi',
      summary: 'Pakkaa tiedostoja ja kansioita ZIP-tiedostoksi suoraan selaimessa.',
      keywords: ['luo zip', 'zip tekijä', 'pakkaa tiedostot', 'pakkaa kansio', 'tee zip'],
    },
    'unzip-files': {
      name: 'Pura ZIP-tiedosto',
      summary: 'Avaa ZIP, selaa sen sisältöä ja tallenna vain haluamasi tiedostot.',
      keywords: ['pura zip', 'avaa zip', 'zip katselin', 'zip purku online', 'unzip'],
    },
    'gzip-compress': {
      name: 'Gzip-pakkaus',
      summary: 'Pakkaa mikä tahansa tiedosto .gz-muotoon selaimen omalla gzipillä.',
      keywords: ['gzip online', 'gz pakkaus', 'luo gz'],
    },
    'gunzip-file': {
      name: 'Gunzip (avaa .gz)',
      summary: 'Pura .gz-tiedostot selaimessa.',
      keywords: ['gz purku', 'avaa gz', 'ungzip', 'gz tiedostoksi'],
    },
    // Writing
    'word-counter': {
      name: 'Sanalaskuri',
      summary: 'Laske sanat, merkit, lauseet ja lukuaika kirjoittaessasi.',
      keywords: ['sanamäärä', 'laske sanat', 'lukuaika', 'kappalelaskuri', 'lauselaskuri'],
    },
    'character-counter': {
      name: 'Merkkilaskuri',
      summary: 'Laske merkit välilyönteineen ja ilman ja tarkista alustojen rajat.',
      keywords: [
        'merkkimäärä',
        'kirjainlaskuri',
        'merkkien laskuri',
        'twitter merkkiraja',
        'instagram kuvatekstin raja',
        'tekstiviestin pituus',
      ],
    },
    'readability-score': {
      name: 'Luettavuusindeksi',
      summary: 'Fleschin luettavuusindeksi, luokka-aste ja vihjeitä passiivin käytöstä.',
      keywords: ['luettavuus', 'flesch', 'tekstin vaikeustaso', 'lukutaso', 'selkeä teksti'],
    },
    'keyword-density-checker': {
      name: 'Avainsanatiheys',
      summary: 'Näe tekstisi useimmin toistuvat sanat ja ilmaukset ja kuinka usein ne esiintyvät.',
      keywords: [
        'avainsanalaskuri',
        'sanojen esiintymät',
        'seo',
        'ilmausten tiheys',
        'avainsanatiheyden tarkistus',
      ],
    },
    'reading-time-calculator': {
      name: 'Lukuaikalaskuri',
      summary: 'Kuinka kauan tekstin lukeminen hiljaa ja ääneen kestää.',
      keywords: ['puheen kesto', 'lukemiseen kuluva aika', 'puheen pituus', 'puheaika'],
    },
    'case-converter': {
      name: 'Muuta kirjainkokoa',
      summary: 'ISOT, pienet, Otsikko, Lause, camelCase, snake_case ja muut samassa paikassa.',
      keywords: [
        'isot kirjaimet pieniksi',
        'muuta kirjainkokoa',
        'kirjainkoon vaihto',
        'isoiksi ja pieniksi',
      ],
    },
    'uppercase-converter': {
      name: 'Isoiksi kirjaimiksi',
      summary: 'Muuta mikä tahansa teksti ISOIKSI KIRJAIMIKSI.',
      keywords: ['isot kirjaimet', 'kaikki isoilla', 'versaalit', 'muuta isoiksi kirjaimiksi'],
    },
    'lowercase-converter': {
      name: 'Pieniksi kirjaimiksi',
      summary: 'Muuta mikä tahansa teksti pieniksi kirjaimiksi.',
      keywords: ['pienet kirjaimet', 'gemenat', 'muuta pieniksi kirjaimiksi'],
    },
    'title-case-converter': {
      name: 'Otsikon kirjainkoko',
      summary: 'Kirjoita otsikko isoin alkukirjaimin tyyliohjeiden mukaan.',
      keywords: ['otsikon isot kirjaimet', 'isot alkukirjaimet', 'title case', 'otsikkomuoto'],
    },
    'sentence-case-converter': {
      name: 'Lauseen kirjainkoko',
      summary: 'Korjaa teksti niin, että vain lauseen ensimmäinen sana alkaa isolla.',
      keywords: ['korjaa caps lock', 'isot alkukirjaimet lauseisiin', 'sentence case'],
    },
    'camel-case-converter': {
      name: 'camelCase-muunnin',
      summary: 'Muuta sanat tai tunnisteet camelCase-muotoon.',
      keywords: ['camelcase', 'pascal case', 'muuttujan nimi'],
    },
    'snake-case-converter': {
      name: 'snake_case-muunnin',
      summary: 'Muuta sanat tai tunnisteet snake_case- tai CONSTANT_CASE-muotoon.',
      keywords: ['snake_case', 'alaviiva', 'constant case'],
    },
    'kebab-case-converter': {
      name: 'kebab-case-muunnin',
      summary: 'Muuta sanat tai tunnisteet kebab-case-muotoon.',
      keywords: ['kebab-case', 'viiva-muoto', 'yhdysmerkki-muoto'],
    },
    'text-diff-checker': {
      name: 'Tekstien vertailu',
      summary: 'Vertaa kahta tekstiä vierekkäin ja näe jokainen lisätty ja poistettu rivi.',
      keywords: ['vertaa tekstejä', 'diff', 'erojen etsintä', 'etsi erot', 'vertaa asiakirjoja'],
    },
    'lorem-ipsum-generator': {
      name: 'Lorem ipsum -generaattori',
      summary: 'Tee täyteteksti kappaleina, lauseina, sanoina tai listoina yhdellä napsautuksella.',
      keywords: ['täyteteksti', 'paikkatäyteteksti', 'lorem ipsum', 'tekstin täyte', 'lipsum'],
    },
    'markdown-editor': {
      name: 'Markdown-editori',
      summary: 'Kirjoita markdownia reaaliaikaisella esikatselulla ja kopioi tai lataa siisti HTML.',
      keywords: ['markdown esikatselu', 'md editori', 'markdown katselin', 'markdown verkossa'],
    },
    'markdown-to-html': {
      name: 'Markdown HTML:ksi',
      summary: 'Muuta markdown turvalliseksi, siistiksi HTML:ksi, jonka voit liittää minne tahansa.',
      keywords: ['md html:ksi', 'muunna markdown', 'markdown html online'],
    },
    'markdown-toc-generator': {
      name: 'Markdown-sisällysluettelo',
      summary: 'Tee linkitetty sisällysluettelo markdown-otsikoistasi.',
      keywords: ['toc', 'sisällysluettelo', 'readme sisällysluettelo', 'markdown sisällys'],
    },
    'citation-generator': {
      name: 'Lähdeviitegeneraattori',
      summary: 'Viittaa kirjaan, sivuun, artikkeliin tai videoon APA-, MLA-, Chicago- tai Harvardilla.',
      keywords: ['lähdeluettelo', 'lähdeviite', 'lähteiden merkintä', 'viittaus', 'lähdeluettelon tekijä'],
    },
    'apa-citation-generator': {
      name: 'APA-lähdeviitegeneraattori',
      summary: 'Tee APA 7 -lähdeviitteet ja tekstinsisäiset viittaukset.',
      keywords: ['apa 7', 'apa lähdeviite', 'apa lähdeluettelo', 'apa viittaus'],
    },
    'mla-citation-generator': {
      name: 'MLA-lähdeviitegeneraattori',
      summary: 'Tee MLA 9 -lähdeluettelon merkinnät ja tekstinsisäiset viittaukset.',
      keywords: ['mla 9', 'mla lähdeviite', 'mla viittaus'],
    },
    'chicago-citation-generator': {
      name: 'Chicago-lähdeviitegeneraattori',
      summary: 'Tee Chicago 17 -lähdeluettelon merkinnät ja alaviitteet.',
      keywords: ['chicago tyyli', 'turabian', 'alaviitteet', 'chicago lähdeviite'],
    },
    'harvard-referencing-generator': {
      name: 'Harvard-lähdeviitegeneraattori',
      summary: 'Tee Harvard-tyyliset lähdeviitteet ja tekstinsisäiset viittaukset.',
      keywords: ['harvard tyyli', 'harvard viittaus', 'harvard lähdeluettelo'],
    },
    'bibliography-manager': {
      name: 'Lähdeluettelon hallinta',
      summary: 'Tallenna lähdeviitteet laitteellesi, järjestä ne ja vie BibTeX- tai RIS-muotoon.',
      keywords: ['bibtex', 'ris', 'zotero tuonti', 'lähteiden hallinta'],
    },
    'remove-duplicate-lines': {
      name: 'Poista päällekkäiset rivit',
      summary: 'Poista toistuvat rivit listasta ja säilytä kustakin ensimmäinen.',
      keywords: ['poista duplikaatit', 'uniikit rivit', 'poista tuplat', 'poista kaksoiskappaleet'],
    },
    'sort-lines': {
      name: 'Järjestä rivit',
      summary: 'Järjestä rivit A–Ö, numeron tai pituuden mukaan, nousevasti tai laskevasti.',
      keywords: ['aakkosjärjestys', 'järjestä lista', 'rivien järjestys', 'järjestä aakkosjärjestykseen'],
    },
    'shuffle-lines': {
      name: 'Sekoita rivit',
      summary: 'Laita listan rivit satunnaiseen järjestykseen.',
      keywords: ['satunnaista lista', 'satunnainen järjestys', 'sekoita lista'],
    },
    'reverse-lines': {
      name: 'Käännä rivien järjestys',
      summary: 'Käännä lista ylösalaisin niin, että viimeinen rivi tulee ensimmäiseksi.',
      keywords: ['käännä lista', 'käänteinen järjestys', 'rivit takaperin'],
    },
    'remove-empty-lines': {
      name: 'Poista tyhjät rivit',
      summary: 'Poista tyhjät rivit mistä tahansa tekstistä.',
      keywords: ['poista tyhjät rivit tekstistä', 'tyhjien rivien poisto', 'poista rivinvaihdot'],
    },
    'add-line-numbers': {
      name: 'Lisää rivinumerot',
      summary: 'Lisää numero jokaisen tekstirivin eteen.',
      keywords: ['numeroi rivit', 'numeroitu lista', 'rivien numerointi'],
    },
    'find-and-replace': {
      name: 'Etsi ja korvaa',
      summary: 'Korvaa tekstiä kerralla, halutessasi säännöllisillä lausekkeilla.',
      keywords: ['etsi korvaa', 'massakorvaus', 'regex korvaus', 'hae ja korvaa'],
    },
    'text-cleaner': {
      name: 'Tekstin siivooja',
      summary: 'Poista ylimääräiset välilyönnit, tyhjät rivit ja HTML-tagit sekä oikaise lainausmerkit.',
      keywords: [
        'siivoa teksti',
        'poista ylimääräiset välilyönnit',
        'poista html-tagit',
        'älylainausmerkit',
        'välilyöntien poisto',
      ],
    },
    'email-extractor': {
      name: 'Sähköpostiosoitteiden poimija',
      summary: 'Poimi kaikki sähköpostiosoitteet mistä tahansa tekstistä.',
      keywords: ['poimi sähköpostit', 'etsi sähköpostiosoitteet', 'sähköpostien erottelu'],
    },
    'url-extractor': {
      name: 'URL-osoitteiden poimija',
      summary: 'Poimi kaikki linkit mistä tahansa tekstistä.',
      keywords: ['poimi urlit', 'poimi linkit', 'etsi linkit'],
    },
    'number-extractor': {
      name: 'Numeroiden poimija',
      summary: 'Poimi kaikki luvut mistä tahansa tekstistä.',
      keywords: ['poimi numerot', 'etsi numerot', 'poimi luvut'],
    },
    'hashtag-extractor': {
      name: 'Hashtagien poimija',
      summary: 'Poimi kaikki hashtagit mistä tahansa tekstistä.',
      keywords: ['poimi hashtagit', 'etsi hashtagit', 'tunnisteiden poimija'],
    },
    'phone-number-extractor': {
      name: 'Puhelinnumeroiden poimija',
      summary: 'Poimi kaikki puhelinnumerot mistä tahansa tekstistä.',
      keywords: ['poimi puhelinnumerot', 'etsi puhelinnumerot', 'numeroiden poimija'],
    },
    'fancy-text-generator': {
      name: 'Hienot kirjaimet',
      summary: 'Muotoile teksti lihavoiduilla, kaunokirjoitus- ja kuplakirjaimilla esittelyihin.',
      keywords: [
        'hienot fontit',
        'unicode teksti',
        'instagram fontit',
        'fonttigeneraattori',
        'tyylikäs teksti',
      ],
    },
    'bold-text-generator': {
      name: 'Lihavoitu teksti',
      summary: 'Tee lihavoitua tekstiä, jonka voit liittää mihin tahansa esittelyyn tai julkaisuun.',
      keywords: ['lihavoitu fontti', 'unicode lihavointi', 'lihavoi teksti', 'bold teksti'],
    },
    'upside-down-text': {
      name: 'Teksti ylösalaisin',
      summary: 'Käännä teksti ylösalaisin Unicode-merkeillä.',
      keywords: ['käännä teksti', 'teksti ylösalaisin', 'käänteinen teksti'],
    },
    'strikethrough-text-generator': {
      name: 'Yliviivattu teksti',
      summary: 'Yliviivaa teksti viivalla, joka toimii kaikkialla.',
      keywords: ['yliviivaus', 'yliviivaa teksti', 'yliviivattu fontti'],
    },
    'slug-generator': {
      name: 'Slug-generaattori',
      summary: 'Muuta otsikko siistiksi URL-osoitteen slugiksi.',
      keywords: ['url slug', 'pysyvä linkki', 'slugify', 'seo url'],
    },
    'number-to-words': {
      name: 'Luku sanoiksi',
      summary: 'Kirjoita mikä tahansa luku englanninkielisinä sanoina, myös järjestysluvut.',
      keywords: ['luku tekstiksi', 'luvun kirjoitus sanoin', 'numerot sanoiksi'],
    },
    'amount-in-words': {
      name: 'Summa sanoina',
      summary: 'Kirjoita rahamäärä sanoina sekkejä ja laskuja varten.',
      keywords: ['sekin summa', 'summa kirjaimin', 'valuutta sanoiksi', 'rahamäärä sanoin'],
    },
    'text-summarizer': {
      name: 'Tekstin tiivistäjä',
      summary: 'Poimi pitkän tekstin tärkeimmät lauseet laitteellasi ja ilman tekoälyä.',
      keywords: ['tiivistä teksti', 'tiivistelmä', 'lyhennä teksti', 'tl;dr'],
    },
    'spell-checker': {
      name: 'Oikoluku ja kielioppi',
      summary: 'Löydä kirjoitus- ja yksinkertaiset kielioppivirheet lähettämättä tekstiäsi minnekään.',
      keywords: ['oikoluku', 'kielioppitarkistus', 'oikolue teksti', 'kirjoitusvirheet'],
    },
    'text-to-handwriting': {
      name: 'Teksti käsialaksi',
      summary: 'Muuta kirjoitettu teksti käsinkirjoitetuiksi vihkosivuiksi ja tallenna PDF-tiedostona.',
      keywords: ['käsialageneraattori', 'tehtävien kirjoittaja', 'vihkopaperi', 'käsin kirjoitettu teksti'],
    },
    // LaTeX
    'latex-editor': {
      name: 'LaTeX-editori',
      summary: 'Kirjoita LaTeXia ja käännä oikeita PDF-tiedostoja selaimessa, mitään lähettämättä.',
      keywords: [
        'latex verkossa',
        'overleaf vaihtoehto',
        'käännä latex',
        'xelatex',
        'pdflatex',
        'tex editori',
      ],
    },
    'latex-equation-editor': {
      name: 'LaTeX- ja yhtälöeditori',
      summary: 'Kirjoita yhtälöitä reaaliaikaisella esikatselulla ja vie PNG tai SVG.',
      keywords: ['katex', 'matemaattinen yhtälö', 'latex esikatselu', 'kaavaeditori'],
    },
    // Study
    'gpa-calculator': {
      name: 'GPA-laskuri',
      summary: 'Laske lukukauden GPA opintopisteillä 4,0-, 5,0- tai UK-asteikolla.',
      keywords: ['arvosanojen keskiarvo', 'gpa laskuri', 'lukukauden keskiarvo', 'yliopiston gpa'],
    },
    'grade-calculator': {
      name: 'Arvosanalaskuri',
      summary: 'Laske kurssin arvosana painotetuista tehtävistä, kokeista ja tentistä.',
      keywords: ['painotettu arvosana', 'kurssin arvosana', 'painotettu keskiarvo', 'arvosanan laskenta'],
    },
    'final-grade-calculator': {
      name: 'Loppukokeen arvosanalaskuri',
      summary: 'Katso, minkä tuloksen tarvitset loppukokeessa tavoitearvosanaasi varten.',
      keywords: ['loppukoe laskuri', 'paljonko tarvitsen kokeesta', 'tarvittava tentin tulos'],
    },
    'cumulative-gpa-calculator': {
      name: 'Kumulatiivinen GPA',
      summary: 'Yhdistä aiempi GPA ja tämän lukukauden GPA uudeksi kumulatiiviseksi GPA:ksi.',
      keywords: ['cgpa', 'kokonais gpa', 'gpa yhteensä', 'kokonaiskeskiarvo'],
    },
    'weighted-gpa-calculator': {
      name: 'Painotettu GPA',
      summary: 'Laske honors- ja AP-kurssit mukaan 5,0-asteikolla.',
      keywords: ['ap gpa', 'honors gpa', '5,0 asteikko', 'painotettu keskiarvo'],
    },
    'percentage-to-gpa-converter': {
      name: 'Prosentit GPA:ksi',
      summary: 'Muuta prosenttitulos kirjainarvosanaksi ja 4,0-asteikon pisteiksi.',
      keywords: ['prosentti gpa:ksi', 'arvosanan muunnos', 'prosentti kirjainarvosanaksi'],
    },
    'cgpa-to-percentage-calculator': {
      name: 'CGPA prosenteiksi',
      summary: 'Muuta 10-pisteinen CGPA prosenteiksi ja takaisin.',
      keywords: ['cgpa prosentiksi', 'prosentti cgpa:ksi', 'cbse cgpa'],
    },
    flashcards: {
      name: 'Muistikortit',
      summary: 'Tee korttipakkoja ja opiskele hajautetulla kertauksella. Kortit pysyvät laitteellasi.',
      keywords: [
        'hajautettu kertaus',
        'välitetty toisto',
        'anki vaihtoehto',
        'opiskelukortit',
        'opettele ulkoa',
        'sanakortit',
      ],
    },
    'words-to-pages-calculator': {
      name: 'Sanat sivuiksi',
      summary: 'Montako sivua sanamäärä täyttää fontin ja rivivälin mukaan.',
      keywords: ['sivua sanamäärästä', 'montako sivua on 1000 sanaa', 'esseen pituus', 'sivumäärä'],
    },
    'typing-speed-test': {
      name: 'Kirjoitusnopeustesti',
      summary: 'Mittaa kirjoitusnopeutesi sanoina minuutissa ja tarkkuutesi.',
      keywords: [
        'wpm testi',
        'kirjoitustesti',
        'sanaa minuutissa',
        'kirjoitusharjoitus',
        'kymmensormijärjestelmä',
      ],
    },
    'resume-builder': {
      name: 'CV-tekijä',
      summary: 'Tee ansioluettelo malleilla ja reaaliaikaisella esikatselulla ja tallenna PDF:nä.',
      keywords: ['cv tekijä', 'ansioluettelo', 'cv pohja', 'tee cv', 'ansioluettelon tekijä'],
    },
    'class-timetable-maker': {
      name: 'Lukujärjestyksen tekijä',
      summary: 'Laadi viikkoaikataulusi ja vie se kuvana tai PDF:nä.',
      keywords: ['lukujärjestys', 'aikataulun tekijä', 'viikkosuunnitelma', 'tuntijärjestys'],
    },
    'assignment-tracker': {
      name: 'Tehtävä- ja määräaikaseuranta',
      summary: 'Seuraa tehtäviä ja eräpäiviä omalla laitteellasi.',
      keywords: ['läksysuunnittelija', 'määräaikojen seuranta', 'opiskelijan suunnittelija', 'tehtävälista'],
    },
    'cover-letter-builder': {
      name: 'Hakukirjeen tekijä',
      summary: 'Täytä mallipohja ja tallenna hakukirje PDF:nä.',
      keywords: ['hakukirje', 'työhakemus', 'hakemuksen pohja', 'saatekirje'],
    },
    'chemical-equation-balancer': {
      name: 'Reaktioyhtälön tasapainotus',
      summary: 'Tasapainota kemialliset reaktioyhtälöt ja laske moolimassa.',
      keywords: ['tasapainota yhtälö', 'moolimassa laskuri', 'stoikiometria', 'reaktioyhtälö'],
    },
    'periodic-table': {
      name: 'Jaksollinen järjestelmä',
      summary: 'Vuorovaikutteinen jaksollinen järjestelmä, jossa on opiskelijoiden tarvitsemat tiedot.',
      keywords: ['alkuaineet', 'atomimassa', 'kemian taulukko', 'jaksollinen taulukko'],
    },
    // Calculators
    'unit-converter': {
      name: 'Yksikkömuunnin',
      summary: 'Muunna pituus, paino, lämpötila, pinta-ala, tilavuus, nopeus, tietomäärä ja muuta.',
      keywords: ['mittayksiköiden muunnin', 'yksiköiden muunnos', 'metrijärjestelmä', 'muunna yksiköt'],
    },
    'length-converter': {
      name: 'Pituusmuunnin',
      summary: 'Muunna metrejä, jalkoja, tuumia, maileja, kilometrejä ja muita pituusyksiköitä.',
      keywords: ['matkan muunnin', 'km mailiksi', 'jalat metreiksi', 'cm tuumiksi', 'tuumat senttimetreiksi'],
    },
    'weight-converter': {
      name: 'Painomuunnin',
      summary: 'Muunna kilogrammoja, puntia, unsseja, stoneja ja tonneja.',
      keywords: ['massan muunnin', 'kg paunoiksi', 'punnat kiloiksi', 'paino muunnin'],
    },
    'temperature-converter': {
      name: 'Lämpötilamuunnin',
      summary: 'Muunna celsius-, fahrenheit-, kelvin- ja rankine-asteiden välillä.',
      keywords: ['celsius fahrenheitiksi', 'fahrenheit celsiukseksi', 'kelvin', 'asteet muunnin'],
    },
    'area-converter': {
      name: 'Pinta-alamuunnin',
      summary: 'Muunna neliömetrejä, eekkereitä, hehtaareja ja neliöjalkoja.',
      keywords: ['neliöjalat neliömetreiksi', 'eekkerit hehtaareiksi', 'ala muunnin', 'neliömetri muunnin'],
    },
    'volume-converter': {
      name: 'Tilavuusmuunnin',
      summary: 'Muunna litroja, gallonia, kuppeja, millilitroja ja muita tilavuusyksiköitä.',
      keywords: [
        'nestemuunnin',
        'kupit millilitroiksi',
        'gallonat litroiksi',
        'ruoanlaiton mitat',
        'desilitra muunnin',
      ],
    },
    'speed-converter': {
      name: 'Nopeusmuunnin',
      summary: 'Muunna km/h, mph, m/s, solmuja ja Mach-lukuja.',
      keywords: ['kmh mph:ksi', 'mph kmh:ksi', 'solmut', 'm/s km/h'],
    },
    'data-size-converter': {
      name: 'Tietomäärämuunnin',
      summary: 'Muunna bittejä, tavuja, KB, MB, GB, TB sekä binaarisia KiB, MiB ja GiB.',
      keywords: ['mb gb:ksi', 'gb mb:ksi', 'tiedostokoon muunnin', 'tallennustilan muunnin'],
    },
    'pressure-converter': {
      name: 'Painemuunnin',
      summary: 'Muunna pascaleita, baareja, psi:tä, ilmakehiä ja mmHg:tä.',
      keywords: ['psi baariksi', 'baari psi:ksi', 'paineen yksiköt'],
    },
    'energy-converter': {
      name: 'Energiamuunnin',
      summary: 'Muunna joulejen, kalorien, kWh:n ja BTU:n välillä.',
      keywords: ['kalorit jouleiksi', 'kwh jouleiksi', 'energian yksiköt'],
    },
    'time-converter': {
      name: 'Aikayksikkömuunnin',
      summary: 'Muunna sekunteja, minuutteja, tunteja, päiviä, viikkoja ja vuosia.',
      keywords: ['tunnit minuuteiksi', 'päivät tunneiksi', 'sekuntimuunnin', 'ajan muunnin'],
    },
    'angle-converter': {
      name: 'Kulmamuunnin',
      summary: 'Muunna asteita, radiaaneja, gooneja ja kierroksia.',
      keywords: ['asteet radiaaneiksi', 'radiaanit asteiksi', 'kulman yksiköt'],
    },
    'power-converter': {
      name: 'Tehomuunnin',
      summary: 'Muunna watteja, kilowatteja ja hevosvoimia.',
      keywords: ['hv kw:ksi', 'kw hv:ksi', 'hevosvoimat'],
    },
    'scientific-calculator': {
      name: 'Tieteellinen laskin',
      summary: 'Trigonometria, logaritmit, potenssit ja muisti laskimessa, johon voi kirjoittaa.',
      keywords: [
        'laskin',
        'funktiolaskin',
        'trigonometrinen laskin',
        'sin cos tan',
        'matematiikan laskin',
        'tieteislaskin',
      ],
    },
    'graphing-calculator': {
      name: 'Graafinen laskin',
      summary: 'Piirrä funktioita, lisää liukusäätimiä ja lue arvoja kuvaajasta.',
      keywords: ['funktion piirtäjä', 'piirrä yhtälö', 'funktion kuvaaja', 'desmos vaihtoehto'],
    },
    'percentage-calculator': {
      name: 'Prosenttilaskuri',
      summary: 'X % luvusta Y, montako prosenttia, prosentin muutos ja muuta yhdellä sivulla.',
      keywords: ['prosentti', 'prosenttilasku', 'kuinka monta prosenttia', 'prosentti luvusta'],
    },
    'percentage-change-calculator': {
      name: 'Muutosprosentin laskuri',
      summary: 'Laske prosentuaalinen kasvu tai lasku luvusta toiseen.',
      keywords: ['prosentin muutos', 'prosentuaalinen kasvu', 'prosentuaalinen lasku', 'muutosprosentti'],
    },
    'percentage-increase-calculator': {
      name: 'Prosenttikasvun laskuri',
      summary: 'Lisää prosenttiosuus lukuun.',
      keywords: ['lisää prosentti', 'korota prosentilla', 'kate', 'prosenttilisäys'],
    },
    'percentage-decrease-calculator': {
      name: 'Prosenttivähennyksen laskuri',
      summary: 'Vähennä prosenttiosuus luvusta.',
      keywords: ['vähennä prosentti', 'pienennä prosentilla', 'prosenttivähennys'],
    },
    'percentage-difference-calculator': {
      name: 'Prosenttieron laskuri',
      summary: 'Laske, kuinka kaukana kaksi lukua ovat toisistaan prosentteina.',
      keywords: ['prosenttiero', 'suhteellinen ero', 'lukujen prosenttiero'],
    },
    'age-calculator': {
      name: 'Ikälaskuri',
      summary: 'Tarkka ikäsi vuosina, kuukausina ja päivinä sekä seuraava syntymäpäiväsi.',
      keywords: ['kuinka vanha olen', 'iän laskenta', 'syntymäpäivälaskuri', 'syntymäaika laskuri'],
    },
    'date-difference-calculator': {
      name: 'Päivämäärien ero',
      summary: 'Päivät, viikot, kuukaudet ja vuodet kahden päivämäärän välillä.',
      keywords: ['päivien määrä', 'päivämäärälaskuri', 'päiviä päivämäärien välillä', 'kuinka monta päivää'],
    },
    'add-days-to-date': {
      name: 'Lisää päiviä päivämäärään',
      summary: 'Lisää tai vähennä päiviä, viikkoja, kuukausia tai vuosia päivämäärästä.',
      keywords: [
        'päivämäärälaskuri',
        'päiviä päivämäärästä',
        'mikä päivä on 90 päivän päästä',
        'lisää päiviä',
      ],
    },
    'working-days-calculator': {
      name: 'Työpäivälaskuri',
      summary: 'Laske arkipäivät päivämäärien välillä tai lisää työpäiviä, pyhät huomioiden.',
      keywords: ['arkipäivät', 'työpäivät', 'työpäivien määrä', 'pankkipäivät'],
    },
    'week-number-calculator': {
      name: 'Viikkonumerolaskuri',
      summary: 'Selvitä ISO-viikkonumero ja vuoden päivä mille tahansa päivälle.',
      keywords: ['monesko viikko on', 'viikkonumero', 'iso viikko', 'vuoden päivä'],
    },
    'bmi-calculator': {
      name: 'BMI-laskuri',
      summary: 'Laske painoindeksisi ja pituuttasi vastaava normaali painoalue.',
      keywords: ['painoindeksi', 'bmi', 'normaalipaino', 'laske painoindeksi'],
    },
    'loan-calculator': {
      name: 'Lainalaskuri',
      summary: 'Kuukausierä, korot yhteensä ja koko takaisinmaksuaikataulu.',
      keywords: ['lainan lyhennys', 'lainan kuukausierä', 'lyhennysohjelma', 'lainan maksuaikataulu'],
    },
    'emi-calculator': {
      name: 'EMI-laskuri',
      summary: 'Laske lainan kuukausierä ja näe korkojen osuus.',
      keywords: ['kuukausierä', 'autolaina erä', 'kotilaina erä', 'lainan emi'],
    },
    'mortgage-calculator': {
      name: 'Asuntolainalaskuri',
      summary: 'Asuntolainan kuukausierä kiinteistöveron, vakuutuksen ja kulujen kanssa.',
      keywords: ['asuntolaina', 'asuntolainan kuukausierä', 'kotilaina', 'asuntolainan lyhennys'],
    },
    'compound-interest-calculator': {
      name: 'Korkoa korolle -laskuri',
      summary: 'Katso, miten säästösi kasvavat korolla ja säännöllisillä talletuksilla.',
      keywords: ['korkoa korolle', 'säästölaskuri', 'sijoituksen kasvu', 'korkolaskuri'],
    },
    'discount-calculator': {
      name: 'Alennuslaskuri',
      summary: 'Hinta alennuksen jälkeen, tarvittaessa verolla.',
      keywords: ['alennushinta', 'alennusprosentti', 'tarjoushinta', 'kuponkilaskuri', 'alennus laskuri'],
    },
    'tip-calculator': {
      name: 'Tippilaskuri',
      summary: 'Laske tippi ja jaa lasku kavereiden kesken.',
      keywords: ['jaa lasku', 'juomaraha', 'laskun jako', 'tipin laskeminen'],
    },
    'salary-converter': {
      name: 'Tuntipalkka ja kuukausipalkka',
      summary: 'Muunna tuntipalkka vuosipalkaksi ja takaisin, nettopalkka-arviolla.',
      keywords: ['tuntipalkka kuukausipalkaksi', 'vuosipalkka', 'palkkalaskuri', 'tuntipalkan laskeminen'],
    },
    'profit-margin-calculator': {
      name: 'Katelaskuri',
      summary: 'Voitto, kate ja lisäkate kustannuksesta ja hinnasta.',
      keywords: ['kateprosentti', 'myyntikate', 'myyntihinta', 'voittomarginaali'],
    },
    'break-even-calculator': {
      name: 'Kannattavuusrajalaskuri',
      summary: 'Kuinka monta yksikköä on myytävä kulujen kattamiseksi.',
      keywords: ['kannattavuusraja', 'break even', 'nollapiste'],
    },
    'roi-calculator': {
      name: 'ROI-laskuri',
      summary: 'Sijoituksen tuotto prosentteina.',
      keywords: ['sijoituksen tuotto', 'roi', 'tuottoprosentti'],
    },
    'fraction-calculator': {
      name: 'Murtolukulaskuri',
      summary: 'Laske yhteen, vähennä, kerro ja jaa murtolukuja ja sekalukuja.',
      keywords: ['supista murtoluku', 'sekaluku', 'murtoluku desimaaliluvuksi', 'murtolukujen laskeminen'],
    },
    'quadratic-equation-solver': {
      name: 'Toisen asteen yhtälön ratkaisu',
      summary: 'Ratkaise ax² + bx + c = 0 vaihe vaiheelta, kompleksijuuret mukaan lukien.',
      keywords: [
        'toisen asteen yhtälön ratkaisukaava',
        'diskriminantti',
        'juurten laskin',
        'paraabelin huippu',
      ],
    },
    'linear-equation-solver': {
      name: 'Yhtälöryhmän ratkaisija',
      summary: 'Ratkaise lineaarisia yhtälöryhmiä, joissa on 2–6 tuntematonta.',
      keywords: ['yhtälöryhmä', 'yhtälöparin ratkaisu', 'lineaarinen yhtälöryhmä'],
    },
    'matrix-calculator': {
      name: 'Matriisilaskin',
      summary: 'Laske matriisien summa, tulo, transpoosi, käänteismatriisi ja determinantti.',
      keywords: ['determinantti', 'käänteismatriisi', 'matriisin kertolasku', 'matriisilaskuri'],
    },
    'permutation-combination-calculator': {
      name: 'Permutaatiot ja kombinaatiot',
      summary: 'nPr, nCr ja kertomat, tarkasti minkä kokoisina tahansa.',
      keywords: ['ncr', 'npr', 'kertoman laskin', 'kombinaatiot', 'binomikerroin'],
    },
    'prime-factorization-calculator': {
      name: 'Alkutekijöihin jako',
      summary: 'Jaa luku alkutekijöihin ja tarkista, onko se alkuluku.',
      keywords: ['alkuluku testi', 'onko alkuluku', 'alkutekijät', 'alkulukulaskuri'],
    },
    'statistics-calculator': {
      name: 'Tilastolaskin',
      summary: 'Keskiarvo, mediaani, tyyppiarvo, kvartiilit ja keskihajonta mille tahansa aineistolle.',
      keywords: ['kuvaileva tilastotiede', 'keskiarvon laskeminen', 'mediaanilaskuri', 'vaihteluväli'],
    },
    'standard-deviation-calculator': {
      name: 'Keskihajonnan laskuri',
      summary: 'Otoksen ja perusjoukon keskihajonta ja varianssi laskuineen.',
      keywords: ['varianssi', 'keskihajonta', 'varianssilaskuri', 'keskihajonnan laskeminen'],
    },
    'number-base-converter': {
      name: 'Lukujärjestelmämuunnin',
      summary: 'Muunna binääri-, oktaali-, desimaali- ja heksaluvut sekä mikä tahansa kanta 36:een asti.',
      keywords: ['binääri desimaaliksi', 'heksa desimaaliksi', 'desimaali binääriksi', 'kantaluku'],
    },
    'currency-converter': {
      name: 'Valuuttamuunnin',
      summary: 'Muunna rahaa päivittäisillä kursseilla, jotka toimivat myös ilman verkkoyhteyttä.',
      keywords: ['valuuttakurssi', 'valuuttalaskuri', 'muunna valuutta', 'euro dollariksi'],
    },
    // Dev & Data
    'json-formatter': {
      name: 'JSON-muotoilija',
      summary: 'Muotoile JSON luettavaksi ja näe virheen tarkka rivi ja sarake.',
      keywords: ['json beautifier', 'json prettify', 'json sisennys', 'json katselin', 'muotoile json'],
    },
    'json-validator': {
      name: 'JSON-validaattori',
      summary: 'Tarkista JSON ja näe selkokielellä, missä se rikkoutuu.',
      keywords: ['json lint', 'json syntaksi', 'tarkista json', 'json virhe', 'json validointi'],
    },
    'json-minifier': {
      name: 'JSON-tiivistäjä',
      summary: 'Poista JSON:ista ylimääräiset välilyönnit ja rivinvaihdot, jotta siitä tulee pieni.',
      keywords: ['pakkaa json', 'json minify', 'json tiiviiksi'],
    },
    'json-to-csv': {
      name: 'JSON CSV:ksi',
      summary: 'Muuta JSON-lista CSV-tiedostoksi, joka aukeaa Excelissä ja Sheetsissä.',
      keywords: ['muunna json csv', 'json exceliin', 'json taulukoksi', 'litistä json'],
    },
    'csv-to-json': {
      name: 'CSV JSON:ksi',
      summary: 'Muuta CSV-rivit JSON-taulukoksi, erotin tunnistetaan automaattisesti.',
      keywords: ['muunna csv json', 'excel jsoniksi', 'tsv', 'csv json online'],
    },
    'json-to-yaml': {
      name: 'JSON YAML:ksi',
      summary: 'Muuta JSON siistiksi YAML:ksi yhdellä napsautuksella.',
      keywords: ['muunna json yaml', 'yml', 'json yaml online'],
    },
    'yaml-to-json': {
      name: 'YAML JSON:ksi',
      summary: 'Muuta YAML (myös monen dokumentin YAML) muotoilluksi JSON-tiedostoksi.',
      keywords: ['muunna yaml json', 'yml json:ksi', 'yaml json online'],
    },
    'json-to-typescript': {
      name: 'JSON TypeScriptiksi',
      summary: 'Luo TypeScript-tyypit JSON-esimerkistä.',
      keywords: ['interface', 'tyypit', 'ts', 'quicktype'],
    },
    'json-sort-keys': {
      name: 'JSON-avainten järjestäjä',
      summary: 'Järjestä JSON-tiedoston kaikki avaimet aakkosjärjestykseen.',
      keywords: ['järjestä json', 'aakkosjärjestys', 'avainten järjestys'],
    },
    'base64-encode': {
      name: 'Base64-koodaus',
      summary: 'Koodaa teksti tai mikä tahansa tiedosto Base64:ksi, tavallinen tai URL-turvallinen.',
      keywords: ['koodaaja', 'base64 kuva', 'data uri', 'base64 muunnin'],
    },
    'base64-decode': {
      name: 'Base64-purku',
      summary: 'Pura Base64 takaisin tekstiksi tai lataa se tiedostona.',
      keywords: ['dekooderi', 'base64 tekstiksi', 'base64 tiedostoksi', 'pura base64'],
    },
    'url-encode': {
      name: 'URL-koodaus',
      summary: 'Prosenttikoodaa teksti, jotta se on turvallinen linkin sisällä.',
      keywords: ['prosenttikoodaus', 'urlencode', 'url escape'],
    },
    'url-decode': {
      name: 'URL-purku',
      summary: 'Pura %20 ja muu prosenttikoodattu teksti.',
      keywords: ['prosenttikoodauksen purku', 'urldecode', 'url unescape'],
    },
    'html-entities-encoder': {
      name: 'HTML-entiteettien koodaus',
      summary: 'Muunna < > & ja lainausmerkit HTML-entiteeteiksi, jotta teksti on turvallista HTML:ssä.',
      keywords: ['html escape', 'escape html', 'entiteetit'],
    },
    'html-entities-decoder': {
      name: 'HTML-entiteettien purku',
      summary: 'Muuta &amp; &lt; &#39; ja muut entiteetit takaisin tekstiksi.',
      keywords: ['html unescape', 'pura entiteetit', 'html entiteetit tekstiksi'],
    },
    'jwt-decoder': {
      name: 'JWT-dekooderi',
      summary: 'Lue JSON Web Tokenin otsake ja sisältö lähettämättä sitä minnekään.',
      keywords: ['jwt', 'token', 'bearer', 'pura jwt', 'claims'],
    },
    'hash-generator': {
      name: 'Hash-generaattori',
      summary: 'MD5-, SHA-1-, SHA-256-, SHA-512-, SHA-3- ja BLAKE3-tiivisteet mistä tahansa tekstistä.',
      keywords: ['tarkistussumma', 'hash', 'md5', 'sha256', 'hash generaattori'],
    },
    'md5-hash-generator': {
      name: 'MD5-hash-generaattori',
      summary: 'Hae tekstin tai tiedoston MD5-tiiviste.',
      keywords: ['md5 tarkistussumma', 'md5 online', 'md5 hash'],
    },
    'sha256-hash-generator': {
      name: 'SHA-256-hash-generaattori',
      summary: 'Hae tekstin tai tiedoston SHA-256-tiiviste.',
      keywords: ['sha256 tarkistussumma', 'sha-256', 'sha256 hash'],
    },
    'hmac-generator': {
      name: 'HMAC-generaattori',
      summary: 'Allekirjoita viesti salaisella avaimella HMAC-SHA256:lla ja muilla.',
      keywords: ['hmac sha256', 'allekirjoitus', 'avaimellinen tiiviste'],
    },
    'file-checksum': {
      name: 'Tiedoston tarkistussumma',
      summary: 'Laske ja tarkista minkä tahansa tiedoston tiiviste, myös usean gigatavun.',
      keywords: ['tiedoston hash', 'tarkista lataus', 'sha256 tiedosto', 'md5 tiedosto'],
    },
    'uuid-generator': {
      name: 'UUID-generaattori',
      summary: 'Luo UUID v4 ja v7, yksi tai tuhansia kerralla.',
      keywords: ['guid', 'uuid v4', 'uuid v7', 'uuid massana'],
    },
    'nanoid-generator': {
      name: 'NanoID-generaattori',
      summary: 'Luo lyhyitä, URL-turvallisia satunnaisia tunnisteita omalla pituudella ja merkistöllä.',
      keywords: ['nano id', 'lyhyt id', 'satunnainen merkkijono'],
    },
    'ulid-generator': {
      name: 'ULID-generaattori',
      summary: 'Luo järjestettäviä ULID-tunnisteita ja lue niiden sisältämä aika.',
      keywords: ['ulid', 'järjestettävä id', 'ulid tekijä'],
    },
    'unix-timestamp-converter': {
      name: 'Unix-aikaleimamuunnin',
      summary: 'Muunna Unix-aika päivämääräksi ja takaisin missä tahansa aikavyöhykkeessä.',
      keywords: ['epoch', 'aikaleima', 'epoch muunnin', 'millisekunnit', 'unix aika'],
    },
    'regex-tester': {
      name: 'Regex-testeri',
      summary: 'Testaa säännöllisiä lausekkeita reaaliajassa ryhmien, selitysten ja korvauksen kanssa.',
      keywords: ['regexp', 'säännöllinen lauseke', 'regex selitys', 'regex osuma', 'regex online'],
    },
    'cron-expression-explainer': {
      name: 'Cron-lausekkeen selitys',
      summary: 'Selitä cron-aikataulu sanoin ja listaa sen seuraavat ajokerrat.',
      keywords: ['crontab', 'cron apuri', 'cron generaattori', 'ajastus'],
    },
    'api-tester': {
      name: 'API-testeri',
      summary: 'Lähetä HTTP-pyyntöjä ja lue vastaus: parametrit, otsakkeet, runko, tunnistus ja cURL.',
      keywords: ['rest client', 'http client', 'rest api testeri', 'curl', 'api pyyntö', 'testaa api'],
    },
    'xml-formatter': {
      name: 'XML-muotoilija',
      summary: 'Muotoile ja validoi XML.',
      keywords: ['xml validaattori', 'muotoile xml', 'xml sisennys'],
    },
    'sql-formatter': {
      name: 'SQL-muotoilija',
      summary: 'Muotoile ja tiivistä SQL-kyselyjä.',
      keywords: ['sql beautifier', 'muotoile sql', 'sql sisennys'],
    },
    'code-beautifier': {
      name: 'HTML-, CSS- ja JS-muotoilija',
      summary: 'Muotoile ja tiivistä HTML, CSS ja JavaScript.',
      keywords: ['html muotoilija', 'css muotoilija', 'js minifier', 'koodin muotoilu'],
    },
    'csv-viewer': {
      name: 'CSV-katselin ja -editori',
      summary: 'Avaa, järjestä, suodata ja muokkaa CSV-tiedostoja.',
      keywords: ['csv editori', 'csv siivooja', 'avaa csv', 'csv muokkaus'],
    },
    'csv-charts': {
      name: 'CSV-kaaviot',
      summary: 'Tee nopea kaavio CSV-tiedostosta.',
      keywords: ['kaavio csv:stä', 'csv kuvaaja', 'csv diagrammi'],
    },
    'mock-data-generator': {
      name: 'Testidatageneraattori',
      summary: 'Luo keksittyjä nimiä, osoitteita ja rivejä JSON- tai CSV-muodossa.',
      keywords: ['feikkidata', 'testidata', 'faker', 'esimerkkidata'],
    },
    'http-status-codes': {
      name: 'HTTP-tilakoodit',
      summary: 'Haettava luettelo kaikista HTTP-tilakoodeista.',
      keywords: ['404', '500', 'http virheet', 'tilakoodi'],
    },
    'curl-to-code': {
      name: 'cURL koodiksi',
      summary: 'Muunna cURL-komento fetchiksi, axiosiksi tai Pythoniksi.',
      keywords: ['curl fetchiksi', 'curl pythoniksi', 'curl axios'],
    },
    // Color & Design
    'color-picker': {
      name: 'Värinpoimija ja -muunnin',
      summary: 'Valitse väri ja näe sen HEX-, RGB-, HSL-, OKLCH- ja muut arvot.',
      keywords: ['värimuunnin', 'värivalitsin', 'pipetti', 'hex', 'värikoodi'],
    },
    'hex-to-rgb': {
      name: 'HEX RGB:ksi',
      summary: 'Muunna HEX-värikoodi RGB:ksi.',
      keywords: ['hex rgb muunnin', 'rgb', 'värikoodin muunnos'],
    },
    'rgb-to-hex': {
      name: 'RGB HEX:ksi',
      summary: 'Muunna RGB-arvot HEX-värikoodiksi.',
      keywords: ['rgb hex muunnin', 'hex koodi', 'rgb värikoodi'],
    },
    'hex-to-hsl': {
      name: 'HEX HSL:ksi',
      summary: 'Muunna HEX-värikoodi HSL:ksi.',
      keywords: ['hsl', 'hex hsl muunnin', 'värikoodin muunnos'],
    },
    'oklch-converter': {
      name: 'OKLCH-värimuunnin',
      summary: 'Muunna mikä tahansa väri OKLCH-, OKLAB- ja LCH-muotoon.',
      keywords: ['oklab', 'oklch', 'lch', 'css color 4'],
    },
    'palette-generator': {
      name: 'Väripaletin generaattori',
      summary: 'Tee sopivia väripaletteja yhdestä väristä.',
      keywords: ['värimaailma', 'komplementtiväri', 'triadi', 'analoginen', 'väriyhdistelmät'],
    },
    'color-palette-from-image': {
      name: 'Väripaletti kuvasta',
      summary: 'Poimi pääasialliset värit mistä tahansa kuvasta.',
      keywords: ['kuvan värit', 'värien poimija', 'hallitseva väri', 'värit kuvasta'],
    },
    'gradient-generator': {
      name: 'CSS-liukuvärigeneraattori',
      summary: 'Suunnittele lineaarisia, säteittäisiä ja kartiomaisia liukuvärejä ja kopioi CSS.',
      keywords: ['css gradient', 'liukuväri', 'lineaarinen liukuväri', 'värigradientti', 'tausta'],
    },
    'contrast-checker': {
      name: 'Kontrastintarkistin',
      summary: 'Tarkista tekstin ja taustan värit WCAG AA- ja AAA-tasoja vastaan.',
      keywords: ['wcag', 'saavutettavuus', 'värikontrasti', 'a11y', 'kontrastin tarkistus'],
    },
    'color-shades-generator': {
      name: 'Värisävygeneraattori',
      summary: 'Tee 50–950 sävyasteikko mistä tahansa väristä.',
      keywords: ['sävyt ja vaaleat sävyt', 'tailwind värit', 'väriasteikko'],
    },
    'random-color-generator': {
      name: 'Satunnaisväri',
      summary: 'Luo miellyttäviä satunnaisia värejä.',
      keywords: ['satunnainen hex', 'satunnainen väri', 'arvo väri'],
    },
    'box-shadow-generator': {
      name: 'CSS box-shadow -generaattori',
      summary: 'Tee kerrostettuja, pehmeitä varjoja ja kopioi CSS.',
      keywords: ['css varjo', 'drop shadow', 'kerrostettu varjo', 'varjogeneraattori'],
    },
    'glassmorphism-generator': {
      name: 'Glassmorphism-CSS-generaattori',
      summary: 'Luo huurrelasiefektejä taustasumennuksella.',
      keywords: ['huurrelasi', 'backdrop filter', 'lasiefekti', 'glassmorphism css'],
    },
    'px-to-rem': {
      name: 'PX REM:iksi',
      summary: 'Muunna pikselit remeiksi ja remit pikseleiksi.',
      keywords: ['rem px:ksi', 'css yksiköt', 'em', 'px rem muunnin'],
    },
    'type-scale-calculator': {
      name: 'Fonttikoko-asteikko',
      summary: 'Luo modulaarinen fonttikoko-asteikko peruskoosta ja suhteesta.',
      keywords: ['fonttikoko asteikko', 'modulaarinen asteikko', 'typografia', 'fonttikokojen laskin'],
    },
    // QR & Generators
    'qr-code-generator': {
      name: 'QR-koodigeneraattori',
      summary: 'Tee QR-koodeja linkeille, tekstille, Wi-Fille, yhteystiedoille ja muulle. Lataa SVG:nä.',
      keywords: ['qr-koodi', 'luo qr', 'qr koodin tekijä', 'ilmainen qr-koodi', 'tee qr koodi'],
    },
    'url-qr-code': {
      name: 'URL-QR-koodi',
      summary: 'Muuta mikä tahansa verkkoosoite QR-koodiksi.',
      keywords: ['linkin qr-koodi', 'verkkosivun qr', 'osoitteen qr-koodi'],
    },
    'wifi-qr-code': {
      name: 'Wi-Fi-QR-koodi',
      summary: 'Anna vieraiden liittyä Wi-Fi-verkkoosi skannaamalla QR-koodi.',
      keywords: ['wifi qr', 'langaton verkko qr', 'wifi salasana qr'],
    },
    'vcard-qr-code': {
      name: 'vCard-QR-koodi',
      summary: 'Jaa yhteystietosi QR-koodilla.',
      keywords: ['yhteystieto qr', 'käyntikortti qr', 'vcard qr koodi'],
    },
    'email-qr-code': {
      name: 'Sähköposti-QR-koodi',
      summary: 'Tee QR-koodi, joka avaa valmiin sähköpostiviestin.',
      keywords: ['mailto qr', 'sähköpostin qr-koodi', 'sähköposti qr'],
    },
    'sms-qr-code': {
      name: 'Tekstiviesti-QR-koodi',
      summary: 'Tee QR-koodi, joka avaa tekstiviestin.',
      keywords: ['tekstiviesti qr', 'sms qr koodi', 'viestin qr-koodi'],
    },
    'qr-code-scanner': {
      name: 'QR-koodin lukija',
      summary: 'Lue QR-koodi kameralla tai kuvasta.',
      keywords: ['qr lukija', 'skannaa qr', 'qr koodin skannaus', 'lue qr koodi'],
    },
    'invoice-generator': {
      name: 'Laskugeneraattori',
      summary: 'Tee eritelty lasku veron ja alennusten kanssa, tallennettuna vain laitteellesi.',
      keywords: ['laskun tekijä', 'ilmainen lasku', 'laskupohja', 'tee lasku'],
    },
    'receipt-generator': {
      name: 'Kuittigeneraattori',
      summary: 'Tee yksinkertainen kuitti.',
      keywords: ['kuitin tekijä', 'kuittipohja', 'tee kuitti'],
    },
    'wheel-spinner': {
      name: 'Arvontapyörä',
      summary: 'Pyöritä nimien tai vaihtoehtojen pyörää ja saat reilun satunnaisen voittajan.',
      keywords: ['arvontapyörä', 'pyöritä pyörää', 'nimien arpoja', 'valitsin pyörä'],
    },
    'random-name-picker': {
      name: 'Nimien arvonta',
      summary: 'Valitse listasta satunnaisesti yksi tai useampi nimi.',
      keywords: ['satunnaisvalinta', 'arpajaiset', 'arvonta', 'nimiarvonta', 'arvo nimi'],
    },
    'random-number-generator': {
      name: 'Satunnaislukugeneraattori',
      summary: 'Satunnaisia lukuja millä välillä tahansa, toistoin tai ilman.',
      keywords: ['arvo luku', 'satunnaisluku', 'lottonumerot', 'satunnaisluvut'],
    },
    'dice-roller': {
      name: 'Nopanheitto',
      summary: 'Heitä d6, d20 tai mitä tahansa noppia, esimerkiksi 3d8+2.',
      keywords: ['heitä noppaa', 'd20', 'dnd nopat', 'noppa online'],
    },
    'coin-flip': {
      name: 'Kolikonheitto',
      summary: 'Heitä reilua kolikkoa kerran tai useasti.',
      keywords: ['kruunu vai klaava', 'heitä kolikkoa', 'kruunu klaava'],
    },
    'team-generator': {
      name: 'Joukkueiden arvonta',
      summary: 'Jaa nimilista reiluihin satunnaisiin joukkueisiin.',
      keywords: ['joukkueiden arvonta', 'ryhmäjako', 'satunnaiset ryhmät', 'jaa ryhmiin'],
    },
    'utm-link-builder': {
      name: 'UTM-linkin tekijä',
      summary: 'Lisää UTM-seurantaparametrit mihin tahansa linkkiin.',
      keywords: ['utm builder', 'kampanjalinkki', 'seurantalinkki', 'utm parametrit'],
    },
    'tracking-link-cleaner': {
      name: 'Seurannan poisto linkistä',
      summary: 'Poista utm_-, fbclid- ja gclid-seuranta linkeistä.',
      keywords: ['poista utm', 'siivoa url', 'poista seuranta linkistä'],
    },
    'calendar-event-generator': {
      name: 'Kalenteritapahtuma (ICS)',
      summary: 'Tee .ics-tiedosto, joka lisää tapahtuman mihin tahansa kalenteriin.',
      keywords: ['ics tiedosto', 'lisää kalenteriin', 'icalendar', 'kalenterikutsu'],
    },
    'barcode-generator': {
      name: 'Viivakoodigeneraattori',
      summary: 'Tee Code 128-, EAN- ja UPC-viivakoodeja.',
      keywords: ['ean', 'upc', 'code128', 'viivakoodin tekijä'],
    },
    'signature-maker': {
      name: 'Allekirjoituksen tekijä',
      summary: 'Piirrä tai kirjoita allekirjoitus ja lataa läpinäkyvä PNG.',
      keywords: ['sähköinen allekirjoitus', 'allekirjoitusgeneraattori', 'tee allekirjoitus'],
    },
    // Privacy & Security
    'password-generator': {
      name: 'Salasanageneraattori',
      summary: 'Luo vahvoja satunnaisia salasanoja selaimesi turvallisella satunnaislukugeneraattorilla.',
      keywords: ['satunnainen salasana', 'vahva salasana', 'turvallinen salasana', 'salasanan luonti'],
    },
    'password-strength-checker': {
      name: 'Salasanan vahvuuden tarkistus',
      summary: 'Selvitä, kuinka kauan salasana kestäisi, lähettämättä sitä minnekään.',
      keywords: ['salasanan tarkistus', 'salasanatesti', 'zxcvbn', 'kuinka vahva salasana'],
    },
    'passphrase-generator': {
      name: 'Salalauseen generaattori',
      summary: 'Luo helposti muistettavia salalauseita satunnaisista sanoista.',
      keywords: ['diceware', 'sanasalasana', 'muistettava salasana', 'salasanalause'],
    },
    'api-key-generator': {
      name: 'API-avaimen generaattori',
      summary: 'Luo satunnaisia tunnuksia heksa-, Base64- tai aakkosnumeerisena.',
      keywords: ['token generaattori', 'salainen avain', 'satunnainen hex', 'api token'],
    },
    'text-encryptor': {
      name: 'Tekstin salaus ja purku',
      summary: 'Salaa viesti salasanalla AES-256:lla. Mitään ei lähetetä verkkoon.',
      keywords: ['aes salaus', 'salaa teksti', 'pura tekstin salaus', 'turvallinen viesti'],
    },
    'file-encryptor': {
      name: 'Tiedoston salaus ja purku',
      summary: 'Lukitse mikä tahansa tiedosto salasanalla AES-256:lla suoraan selaimessa.',
      keywords: ['salaa tiedosto', 'tiedoston salasana', 'pura tiedoston salaus'],
    },
    'metadata-cleaner': {
      name: 'Metatietojen poisto',
      summary: 'Poista piilotetut metatiedot kuvista, PDF-tiedostoista ja Office-tiedostoista.',
      keywords: ['poista metatiedot', 'puhdista tiedosto', 'anonymisoi tiedosto'],
    },
    'browser-privacy-check': {
      name: 'Selaimen yksityisyystarkistus',
      summary: 'Näe, mitä selaimesi paljastaa sinusta.',
      keywords: ['mikä selain on', 'selaimen sormenjälki', 'selaimen tiedot'],
    },
    'network-proof-badge': {
      name: 'Verkkotodiste',
      summary: 'Reaaliaikainen todiste siitä, ettei mitään lähetetä, kun käytät työkalua.',
      keywords: ['ei lähetystä', 'yksityisyyden todiste', 'ei lähetetä palvelimelle'],
    },
    // Time & Focus
    'pomodoro-timer': {
      name: 'Pomodoro-ajastin',
      summary: 'Keskittymis- ja taukojaksot, joiden lopussa soi ääni, selaimessa.',
      keywords: ['pomodoro tekniikka', 'opiskeluajastin', 'keskittymisajastin', '25 minuutin ajastin'],
    },
    'countdown-timer': {
      name: 'Lähtölaskenta',
      summary: 'Laske, montako päivää päivämäärään on, ja jaa linkki tapahtuman nimellä.',
      keywords: [
        'lähtölaskenta päivään',
        'montako päivää jäljellä',
        'tapahtuman lähtölaskenta',
        'joulun lähtölaskenta',
      ],
    },
    'online-timer': {
      name: 'Ajastin',
      summary: 'Aseta ajastin minuuteille tai tunneille. Voit keskeyttää sen, ja lopussa soi hälytys.',
      keywords: ['ajastin', 'keittiöajastin', 'hälytysajastin', 'aseta ajastin'],
    },
    'world-clock': {
      name: 'Maailmankello',
      summary: 'Näe kellonaika missä tahansa kaupungissa kerralla, rinnakkain.',
      keywords: ['kellonaika kaupungeissa', 'aika maailmalla', 'kello'],
    },
    'time-zone-converter': {
      name: 'Aikavyöhykemuunnin',
      summary: 'Muunna kellonaika aikavyöhykkeeltä toiselle kesäaika huomioiden.',
      keywords: ['aikavyöhyke muunnin', 'muunna aika', 'suomen aika', 'aikaero'],
    },
    'meeting-planner': {
      name: 'Kokoussuunnittelija',
      summary: 'Löydä tunnit, jotka sopivat kaikille eri aikavyöhykkeillä.',
      keywords: ['paras kokousaika', 'päällekkäiset tunnit', 'aikavyöhykkeiden kokous'],
    },
    stopwatch: {
      name: 'Sekuntikello',
      summary: 'Sekuntikello kierrosajoilla, joka jatkaa laskemista taustalla.',
      keywords: ['kierrosajastin', 'sekuntikello online', 'ajanotto'],
    },
    'scratchpad-notes': {
      name: 'Muistiinpanot',
      summary: 'Kirjoita muistiinpanoja markdownilla, ne tallentuvat itsestään ja pysyvät laitteellasi.',
      keywords: ['muistio', 'muistiinpanot verkossa', 'pikamuistiinpanot', 'tekstipohja'],
    },
    'todo-kanban-board': {
      name: 'Tehtävälista ja Kanban',
      summary: 'Siirrä tehtäviä sarakkeiden välillä taululla, joka pysyy laitteellasi.',
      keywords: ['kanban', 'tehtävätaulu', 'to do lista', 'trello vaihtoehto'],
    },
    'ambient-sounds': {
      name: 'Keskittymisäänet',
      summary: 'Sade, kohina ja binauraaliset rytmit keskittymisen tueksi.',
      keywords: ['valkoinen kohina', 'sateen ääni', 'keskittymismusiikki', 'binauraaliset rytmit'],
    },
  },
}
