import type { RegistryTranslation } from './types'

export const hr: RegistryTranslation = {
  categories: {
    pdf: { name: 'PDF', blurb: 'Spojite, podijelite, smanjite i potpišite PDF' },
    image: { name: 'Slike', blurb: 'Pretvorite, smanjite, promijenite veličinu i uredite fotografije' },
    media: { name: 'Video i audio', blurb: 'Izrežite, pretvorite i smanjite video i zvuk' },
    convert: {
      name: 'Pretvorba i arhive',
      blurb: 'Promijenite formate te zipajte ili raspakirajte datoteke',
    },
    writing: { name: 'Pisanje', blurb: 'Brojite, uspoređujte, oblikujte i citirajte tekst' },
    latex: { name: 'LaTeX', blurb: 'Pišite, kompajlirajte i pregledajte LaTeX u pregledniku' },
    study: { name: 'Učenje', blurb: 'Ocjene, kartice za učenje i pomoć pri učenju' },
    calc: { name: 'Kalkulatori', blurb: 'Matematika, mjerne jedinice, postoci i datumi' },
    dev: { name: 'Razvoj i podaci', blurb: 'JSON, koderi, hashevi i više' },
    color: { name: 'Boje i dizajn', blurb: 'Birajte, pretvarajte i provjeravajte boje' },
    generate: { name: 'QR i generatori', blurb: 'QR kodovi, računi i nasumični odabir' },
    privacy: { name: 'Privatnost i sigurnost', blurb: 'Lozinke i privatne datoteke' },
    time: { name: 'Vrijeme i fokus', blurb: 'Mjerači vremena, vremenske zone i bilješke' },
  },
  tools: {
    // PDF
    'merge-pdf': {
      name: 'Spoji PDF',
      summary: 'Spojite više PDF-ova u jednu datoteku, bilo kojim redoslijedom.',
      keywords: ['spoji pdf datoteke', 'spajanje pdf-a', 'objedini pdf', 'pdf u jedan', 'spoji pdf online'],
    },
    'split-pdf': {
      name: 'Podijeli PDF',
      summary: 'Podijelite PDF po rasponu stranica, svakih N stranica ili po jednu datoteku po stranici.',
      keywords: ['razdvoji pdf', 'podjela pdf-a', 'izreži pdf', 'odvoji stranice', 'rastavi pdf'],
    },
    'organize-pdf': {
      name: 'Organiziraj PDF',
      summary: 'Promijenite redoslijed, zakrenite, izbrišite i udvostručite stranice u mreži stranica.',
      keywords: ['posloži stranice', 'uredi stranice pdf', 'redoslijed stranica', 'dupliciraj stranice'],
    },
    'reorder-pdf-pages': {
      name: 'Redoslijed stranica PDF-a',
      summary: 'Povucite stranice PDF-a u novi redoslijed.',
      keywords: ['premjesti stranice pdf', 'složi stranice', 'promjena redoslijeda stranica'],
    },
    'rotate-pdf': {
      name: 'Zakreni PDF',
      summary: 'Zakrenite sve ili neke stranice PDF-a za 90, 180 ili 270 stupnjeva.',
      keywords: ['okreni pdf', 'rotiraj pdf', 'zakreni stranice', 'obrnuti pdf'],
    },
    'delete-pdf-pages': {
      name: 'Izbriši stranice PDF-a',
      summary: 'Uklonite iz PDF-a stranice koje ne želite.',
      keywords: ['ukloni stranice iz pdf-a', 'obriši stranice pdf', 'makni stranice'],
    },
    'extract-pdf-pages': {
      name: 'Izdvoji stranice PDF-a',
      summary: 'Spremite samo odabrane stranice kao novi PDF.',
      keywords: ['izvuci stranice iz pdf-a', 'odaberi stranice', 'spremi stranice pdf', 'izreži stranice'],
    },
    'add-page-numbers-to-pdf': {
      name: 'Dodaj brojeve stranica u PDF',
      summary: 'Numerirajte stranice PDF-a kao 3 / 10, i, ii, iii ili A, B, C, na bilo kojem mjestu.',
      keywords: [
        'numeriranje stranica',
        'brojevi stranica pdf',
        'paginacija',
        'podnožje',
        'rimski brojevi',
        'zaglavlje',
      ],
    },
    'watermark-pdf': {
      name: 'Vodeni žig za PDF',
      summary: 'Dodajte tekst ili logotip na stranice PDF-a: jednom ili ponovljeno, s prozirnošću i kutom.',
      keywords: ['dodaj vodeni žig u pdf', 'žig', 'nacrt', 'povjerljivo', 'dodaj tekst', 'logotip'],
    },
    'reverse-pdf-pages': {
      name: 'Obrni redoslijed stranica PDF-a',
      summary: 'Obrnite redoslijed stranica PDF-a tako da posljednja stranica bude prva.',
      keywords: ['obrnuti redoslijed', 'preokreni stranice', 'unatrag', 'zadnja stranica prva'],
    },
    'n-up-pdf': {
      name: 'PDF više stranica na listu',
      summary: 'Ispišite 2, 4, 6 ili 9 stranica PDF-a na jedan list i uštedite papir.',
      keywords: [
        'više stranica na listu',
        'ispis više stranica na jedan list',
        'n-up pdf',
        '2 po listu',
        '4 po listu',
        'uštedi papir',
      ],
    },
    'pdf-to-booklet': {
      name: 'PDF u knjižicu',
      summary: 'Presložite stranice da se obostrani ispis može saviti u knjižicu.',
      keywords: ['ispis knjižice', 'brošura', 'savijanje', 'impozicija pdf'],
    },
    'flatten-pdf': {
      name: 'Izravnaj PDF',
      summary: 'Pretvorite polja obrasca u običan sadržaj stranice da ih nitko ne može mijenjati.',
      keywords: ['izravnaj obrazac', 'zaključaj polja obrasca', 'ukloni polja za unos', 'flatten pdf'],
    },
    'split-pdf-odd-even': {
      name: 'Podijeli PDF na neparne i parne stranice',
      summary: 'Spremite neparne i parne stranice PDF-a kao dvije datoteke.',
      keywords: ['neparne stranice', 'parne stranice', 'izdvoji neparne', 'izdvoji parne', 'obostrani ispis'],
    },
    'bates-numbering-pdf': {
      name: 'Batesovo numeriranje PDF-a',
      summary: 'Utisnite uzastopne brojeve dokumenta poput DOC-000123 na svaku stranicu.',
      keywords: ['bates žig', 'broj dokumenta', 'pravno numeriranje', 'brojevi dokaza'],
    },
    'image-to-pdf': {
      name: 'Slika u PDF',
      summary: 'Pretvorite JPG, PNG i WebP slike u jedan PDF.',
      keywords: ['slike u pdf', 'fotografije u pdf', 'pretvori sliku u pdf', 'spoji slike u pdf'],
    },
    'jpg-to-pdf': {
      name: 'JPG u PDF',
      summary: 'Pretvorite JPG fotografije u PDF, s veličinom stranice i marginama.',
      keywords: ['pretvori jpg u pdf', 'jpeg u pdf', 'fotografija u pdf', 'jpg pdf online'],
    },
    'png-to-pdf': {
      name: 'PNG u PDF',
      summary: 'Pretvorite PNG slike u PDF, s veličinom stranice i marginama.',
      keywords: ['pretvori png u pdf', 'snimka zaslona u pdf', 'png pdf online'],
    },
    'pdf-to-jpg': {
      name: 'PDF u JPG',
      summary: 'Spremite svaku stranicu PDF-a kao JPG sliku, u ZIP-u.',
      keywords: ['pretvori pdf u jpg', 'pdf u jpeg', 'pdf u sliku', 'pdf u fotografiju'],
    },
    'pdf-to-png': {
      name: 'PDF u PNG',
      summary: 'Spremite svaku stranicu PDF-a kao oštru PNG sliku, u ZIP-u.',
      keywords: ['pretvori pdf u png', 'pdf u sliku', 'snimka pdf-a', 'pdf png online'],
    },
    'pdf-to-webp': {
      name: 'PDF u WebP',
      summary: 'Spremite svaku stranicu PDF-a kao malu WebP sliku, u ZIP-u.',
      keywords: ['pretvori pdf u webp', 'pdf u sliku', 'pdf webp online'],
    },
    'unlock-pdf': {
      name: 'Otključaj PDF',
      summary: 'Uklonite lozinku PDF-a ili ograničenja ispisa i kopiranja.',
      keywords: [
        'ukloni lozinku s pdf-a',
        'dešifriraj pdf',
        'ukloni ograničenja',
        'otvori zaštićeni pdf',
        'skini zaštitu pdf',
      ],
    },
    'protect-pdf': {
      name: 'Zaštiti PDF',
      summary: 'Zaključajte PDF lozinkom uz AES-256 enkripciju.',
      keywords: ['lozinka za pdf', 'šifriraj pdf', 'zaključaj pdf', 'zaštita pdf-a lozinkom'],
    },
    'compress-pdf': {
      name: 'Smanji PDF',
      summary: 'Smanjite PDF: bez gubitaka, jače smanjenje slika ili na zadanu veličinu.',
      keywords: ['kompresija pdf', 'smanji veličinu pdf-a', 'komprimiraj pdf', 'manji pdf', 'pdf za e-poštu'],
    },
    'compress-pdf-to-1mb': {
      name: 'Smanji PDF na 1 MB',
      summary: 'Smanjite PDF da stane ispod 1 MB, za obrasce i učitavanje.',
      keywords: ['pdf ispod 1mb', 'smanji pdf na 1 mb', 'ograničenje učitavanja', 'veličina za e-poštu'],
    },
    'compress-pdf-to-200kb': {
      name: 'Smanji PDF na 200 KB',
      summary: 'Smanjite PDF da stane ispod 200 KB, za stroga ograničenja učitavanja.',
      keywords: ['pdf ispod 200kb', 'smanji pdf na 200 kb', 'prijava s privitkom', 'komprimiraj pdf 200 kb'],
    },
    'pdf-to-text': {
      name: 'PDF u tekst',
      summary: 'Kopirajte tekst koji se može odabrati iz PDF-a, stranicu po stranicu.',
      keywords: ['izdvoji tekst', 'pdf u txt', 'kopiraj tekst iz pdf-a', 'čitaj pdf'],
    },
    'sign-pdf': {
      name: 'Potpiši PDF',
      summary: 'Nacrtajte ili učitajte potpis i postavite ga na stranicu PDF-a.',
      keywords: ['potpis', 'e-potpis', 'dodaj potpis u pdf', 'potpiši dokument', 'digitalni potpis'],
    },
    'edit-pdf-metadata': {
      name: 'Uredi metapodatke PDF-a',
      summary: 'Pogledajte i promijenite naslov, autora i predmet PDF-a.',
      keywords: ['svojstva pdf-a', 'autor', 'naslov dokumenta', 'podaci o dokumentu'],
    },
    'remove-pdf-metadata': {
      name: 'Ukloni metapodatke PDF-a',
      summary: 'Obrišite autora, softver i datume iz PDF-a prije dijeljenja.',
      keywords: ['očisti metapodatke', 'ukloni podatke o autoru', 'anonimiziraj pdf', 'privatnost'],
    },
    'pdf-page-counter': {
      name: 'Brojač stranica PDF-a',
      summary: 'Izbrojite stranice PDF-a i pogledajte veličinu stranice.',
      keywords: ['koliko stranica ima pdf', 'broj stranica', 'veličina pdf-a', 'podaci o pdf-u'],
    },
    'pdf-to-word': {
      name: 'PDF u Word',
      summary: 'Pretvorite PDF u Word dokument koji možete uređivati (tekst i osnovni raspored).',
      keywords: ['pretvori pdf u word', 'pdf u docx', 'pdf u doc', 'pdf koji se može uređivati'],
    },
    'word-to-pdf': {
      name: 'Word u PDF',
      summary: 'Pretvorite Word dokument u PDF sa zaglavljima, popisima, tablicama i slikama.',
      keywords: ['pretvori word u pdf', 'docx u pdf', 'doc u pdf', 'spremi word kao pdf'],
    },
    'document-scanner': {
      name: 'Skener dokumenata',
      summary: 'Skenirajte papir kamerom: poravnajte stranice, očistite ih i spremite jedan PDF.',
      keywords: [
        'skeniraj dokument',
        'skener kamerom',
        'skeniraj u pdf',
        'skener na mobitelu',
        'fotografija u pdf',
        'skeniraj račun',
      ],
    },
    'ocr-pdf': {
      name: 'OCR PDF',
      summary: 'Omogućite pretraživanje i kopiranje teksta u skeniranom PDF-u. Čita 17 jezika.',
      keywords: [
        'pdf koji se može pretraživati',
        'skenirani pdf',
        'prepoznavanje teksta',
        'ocr',
        'skeniraj u tekst',
        'kopiraj tekst iz skeniranog pdf-a',
      ],
    },
    'pdf-editor': {
      name: 'PDF uređivač',
      summary: 'Uredite tekst u PDF-u, označavajte, potpisujte, zacrnite dijelove i slažite stranice.',
      keywords: [
        'uredi pdf',
        'uređivanje teksta u pdf-u',
        'označi pdf',
        'istakni tekst u pdf-u',
        'dodaj tekst u pdf',
        'dodaj sliku u pdf',
      ],
    },
    'crop-pdf': {
      name: 'Obreži PDF',
      summary: 'Obrežite margine stranica PDF-a.',
      keywords: ['obreži margine', 'izreži rubove', 'promijeni veličinu stranice', 'obreži pdf online'],
    },
    'redact-pdf': {
      name: 'Zacrni PDF',
      summary: 'Trajno zacrnite privatni tekst i dijelove u PDF-u.',
      keywords: ['prekrij tekst', 'sakrij tekst', 'cenzuriraj', 'ukloni tekst iz pdf-a', 'očisti pdf'],
    },
    'compare-pdfs': {
      name: 'Usporedi PDF-ove',
      summary: 'Uočite promjene riječi i stranica između dvije verzije PDF-a.',
      keywords: ['razlika', 'usporedba pdf-a', 'promjene između pdf-ova', 'usporedi dva pdf-a', 'pdf diff'],
    },
    // Image
    'image-converter': {
      name: 'Pretvarač slika',
      summary: 'Pretvarajte slike između JPG, PNG, WebP, AVIF, BMP i ICO. Ništa se ne šalje.',
      keywords: ['pretvori sliku', 'promijeni format', 'pretvarač fotografija', 'jpeg', 'png', 'webp'],
    },
    'heic-to-jpg': {
      name: 'HEIC u JPG',
      summary: 'Pretvorite iPhone HEIC fotografije u JPG koji se otvara svugdje.',
      keywords: ['pretvori heic u jpg', 'heic u jpeg', 'iphone fotografija', 'heif'],
    },
    'heic-to-png': {
      name: 'HEIC u PNG',
      summary: 'Pretvorite iPhone HEIC fotografije u PNG bez gubitaka.',
      keywords: ['pretvori heic u png', 'heif u png', 'iphone fotografija'],
    },
    'png-to-jpg': {
      name: 'PNG u JPG',
      summary: 'Pretvorite PNG u manji JPG, s pozadinom za prozirnost.',
      keywords: ['pretvori png u jpg', 'png u jpeg', 'png jpg online'],
    },
    'jpg-to-png': {
      name: 'JPG u PNG',
      summary: 'Pretvorite JPG fotografije u PNG bez gubitaka.',
      keywords: ['pretvori jpg u png', 'jpeg u png', 'jpg png online'],
    },
    'webp-to-jpg': {
      name: 'WebP u JPG',
      summary: 'Pretvorite WebP slike u JPG koji radi u svakoj aplikaciji.',
      keywords: ['pretvori webp u jpg', 'webp u jpeg', 'webp jpg online'],
    },
    'webp-to-png': {
      name: 'WebP u PNG',
      summary: 'Pretvorite WebP slike u PNG uz zadržavanje prozirnosti.',
      keywords: ['pretvori webp u png', 'webp png online', 'webp s prozirnošću'],
    },
    'png-to-webp': {
      name: 'PNG u WebP',
      summary: 'Pretvorite PNG u mnogo manji WebP, uz zadržanu prozirnost.',
      keywords: ['pretvori png u webp', 'manji png', 'png webp online'],
    },
    'jpg-to-webp': {
      name: 'JPG u WebP',
      summary: 'Pretvorite JPG fotografije u manje WebP datoteke.',
      keywords: ['pretvori jpg u webp', 'jpeg u webp', 'jpg webp online'],
    },
    'avif-to-jpg': {
      name: 'AVIF u JPG',
      summary: 'Pretvorite AVIF slike u JPG koji se otvara svugdje.',
      keywords: ['pretvori avif u jpg', 'avif u jpeg', 'avif jpg online'],
    },
    'avif-to-png': {
      name: 'AVIF u PNG',
      summary: 'Pretvorite AVIF slike u PNG.',
      keywords: ['pretvori avif u png', 'avif png online', 'avif u sliku'],
    },
    'jpg-to-avif': {
      name: 'JPG u AVIF',
      summary: 'Smanjite fotografije AVIF-om, najmanjim web formatom slike.',
      keywords: ['pretvori jpg u avif', 'png u avif', 'pretvori u avif'],
    },
    'gif-to-png': {
      name: 'GIF u PNG',
      summary: 'Spremite prvi kadar GIF-a kao PNG.',
      keywords: ['pretvori gif u png', 'gif u jpg', 'kadar iz gif-a'],
    },
    'bmp-to-png': {
      name: 'BMP u PNG',
      summary: 'Pretvorite stare BMP slike u kompaktan PNG.',
      keywords: ['pretvori bmp u png', 'bmp u jpg', 'bitmapa'],
    },
    'image-to-bmp': {
      name: 'Slika u BMP',
      summary: 'Pretvorite bilo koju sliku u 24-bitnu BMP datoteku.',
      keywords: ['png u bmp', 'jpg u bmp', 'pretvori u bmp'],
    },
    'image-to-ico': {
      name: 'Slika u ICO',
      summary: 'Napravite ikonu za Windows ili preglednik (ICO) od bilo koje slike.',
      keywords: ['png u ico', 'jpg u ico', 'izrada ikone', 'pretvori u ico'],
    },
    'compress-image': {
      name: 'Smanji sliku',
      summary: 'Smanjite JPG, PNG, WebP i AVIF datoteke i pogledajte veličine prije i poslije.',
      keywords: ['kompresija slika', 'smanji veličinu slike', 'optimiziraj sliku', 'komprimiraj fotografiju'],
    },
    'batch-compress-images': {
      name: 'Smanji više slika odjednom',
      summary: 'Smanjite mnogo fotografija odjednom i preuzmite ih zajedno kao ZIP.',
      keywords: ['grupna kompresija slika', 'smanji više slika', 'komprimiraj fotografije odjednom'],
    },
    'compress-jpg': {
      name: 'Smanji JPG',
      summary: 'Smanjite JPG fotografije pomoću MozJPEG-a, uz zadržanu oštrinu.',
      keywords: ['komprimiraj jpg', 'smanji jpeg', 'smanji veličinu jpg-a'],
    },
    'compress-png': {
      name: 'Smanji PNG',
      summary: 'PNG optimizator bez gubitaka: manje datoteke, isti pikseli.',
      keywords: ['smanji veličinu png-a', 'optimiziraj png', 'komprimiraj png'],
    },
    'compress-webp': {
      name: 'Smanji WebP',
      summary: 'Smanjite WebP slike i usporedite veličinu.',
      keywords: ['smanji veličinu webp-a', 'komprimiraj webp', 'manji webp'],
    },
    'compress-image-to-100kb': {
      name: 'Smanji sliku na 100 KB',
      summary: 'Smanjite sliku ispod 100 KB, s najboljom kvalitetom koja stane.',
      keywords: ['smanji sliku na 100kb', 'slika ispod 100kb', 'promijeni veličinu u kb'],
    },
    'compress-image-to-200kb': {
      name: 'Smanji sliku na 200 KB',
      summary: 'Smanjite sliku ispod 200 KB, s najboljom kvalitetom koja stane.',
      keywords: ['smanji sliku na 200kb', 'slika ispod 200kb', 'smanji fotografiju na 200 kb'],
    },
    'resize-image': {
      name: 'Promijeni veličinu slike',
      summary: 'Promijenite veličinu fotografija u pikselima, postocima ili prema predlošku.',
      keywords: [
        'promjena veličine slike',
        'promijeni dimenzije slike',
        'skaliraj sliku',
        'smanji fotografiju',
        'grupna promjena veličine',
      ],
    },
    'batch-resize-images': {
      name: 'Promijeni veličinu više slika',
      summary: 'Promijenite veličinu mnogo fotografija odjednom na istu mjeru i preuzmite ih kao ZIP.',
      keywords: [
        'grupna promjena veličine',
        'promijeni veličinu više slika',
        'smanji više fotografija odjednom',
      ],
    },
    'watermark-image': {
      name: 'Vodeni žig za sliku',
      summary: 'Dodajte tekst ili logotip na fotografije, u kutu ili ponovljeno, s prozirnošću.',
      keywords: [
        'dodaj vodeni žig na fotografiju',
        'vodeni žig slika',
        'dodaj tekst na sliku',
        'logotip na fotografiji',
        'žig',
      ],
    },
    'social-image-resizer': {
      name: 'Veličine slika za društvene mreže',
      summary: 'Prilagodite veličinu za Instagram, Story, YouTube, X i LinkedIn jednim klikom.',
      keywords: [
        'veličina za instagram',
        'veličina youtube sličice',
        'veličina story-ja',
        'veličina og slike',
      ],
    },
    'crop-image': {
      name: 'Obreži sliku',
      summary: 'Obrežite sliku na bilo koje područje ili omjer poput 1:1, 4:5 ili 16:9.',
      keywords: ['obrezivanje slika', 'izreži fotografiju', 'omjer slike', 'kadriraj sliku'],
    },
    'passport-photo-maker': {
      name: 'Fotografija za putovnicu',
      summary: 'Obrežite fotografiju na veličine za putovnicu i vizu, spremnu za ispis.',
      keywords: [
        'veličina fotografije za putovnicu',
        'fotografija za osobnu',
        'fotografija za vizu',
        'obreži za putovnicu',
      ],
    },
    'rotate-image': {
      name: 'Zakreni sliku',
      summary: 'Zakrenite sliku za 90 stupnjeva ili za bilo koji kut.',
      keywords: ['zakreni fotografiju', 'okreni sliku', 'rotiraj sliku'],
    },
    'flip-image': {
      name: 'Zrcali sliku',
      summary: 'Zrcalite sliku vodoravno ili okomito.',
      keywords: ['zrcalna slika', 'okreni fotografiju', 'preokreni sliku'],
    },
    'exif-remover': {
      name: 'Uklanjanje EXIF podataka',
      summary: 'Uklonite lokaciju, kameru i druge skrivene podatke iz fotografija, bez ponovnog spremanja.',
      keywords: [
        'ukloni metapodatke',
        'obriši exif',
        'ukloni gps iz fotografije',
        'ukloni lokaciju',
        'privatnost fotografija',
      ],
    },
    'exif-viewer': {
      name: 'EXIF preglednik',
      summary: 'Pogledajte kameru, datum, postavke i GPS lokaciju skrivene u fotografiji.',
      keywords: [
        'metapodaci fotografije',
        'podaci o slici',
        'exif podaci',
        'gps lokacija fotografije',
        'gdje je snimljena fotografija',
      ],
    },
    'svg-to-png': {
      name: 'SVG u PNG',
      summary: 'Pretvorite SVG u PNG u bilo kojoj veličini, s prozirnošću.',
      keywords: ['pretvori svg u png', 'rasterizacija svg-a', 'svg u sliku'],
    },
    'svg-to-jpg': {
      name: 'SVG u JPG',
      summary: 'Pretvorite SVG u JPG u bilo kojoj veličini.',
      keywords: ['pretvori svg u jpg', 'svg u jpeg', 'svg u sliku'],
    },
    'favicon-generator': {
      name: 'Generator favicona',
      summary: 'Napravite cijeli set favicona iz jedne slike: ICO, PNG-ove, manifest i HTML.',
      keywords: [
        'izrada favicona',
        'png u favicon',
        'apple touch ikona',
        'ikona web stranice',
        'favicon.ico',
      ],
    },
    'remove-background': {
      name: 'Uklanjanje pozadine',
      summary: 'Uklonite pozadinu fotografije umjetnom inteligencijom, na uređaju.',
      keywords: [
        'ukloni pozadinu',
        'prozirna pozadina',
        'izreži lik',
        'brisanje pozadine',
        'promijeni pozadinu',
        'zamuti pozadinu',
      ],
    },
    'image-to-text': {
      name: 'Slika u tekst (OCR)',
      summary: 'Kopirajte tekst iz fotografija i snimki zaslona na 17 jezika, na svom uređaju.',
      keywords: [
        'ocr',
        'fotografija u tekst',
        'slika u tekst',
        'snimka zaslona u tekst',
        'izdvoji tekst iz slike',
        'prepoznavanje teksta',
      ],
    },
    'image-upscaler': {
      name: 'Povećanje slike',
      summary: 'Povećajte slike 2x ili 4x umjetnom inteligencijom, na svom uređaju.',
      keywords: ['povećaj sliku', 'poboljšaj fotografiju', 'ai povećanje', 'povećaj rezoluciju'],
    },
    // Video & Audio
    'video-converter': {
      name: 'Pretvarač videa',
      summary: 'Pretvorite video u MP4, WebM, MOV ili MKV u pregledniku. Ništa se ne šalje na internet.',
      keywords: ['pretvori video', 'promijeni format videa', 'pretvarač video formata', 'mp4', 'webm', 'mov'],
    },
    'mov-to-mp4': {
      name: 'MOV u MP4',
      summary: 'Pretvorite iPhone i QuickTime MOV videozapise u MP4 koji se reproducira svugdje.',
      keywords: ['pretvori mov u mp4', 'iphone video u mp4', 'quicktime u mp4'],
    },
    'mp4-to-webm': {
      name: 'MP4 u WebM',
      summary: 'Pretvorite MP4 u WebM, mali video format napravljen za web stranice.',
      keywords: ['pretvori mp4 u webm', 'webm pretvarač', 'mp4 webm online'],
    },
    'webm-to-mp4': {
      name: 'WebM u MP4',
      summary: 'Pretvorite WebM videozapise i snimke zaslona u MP4 za bilo koji reproduktor.',
      keywords: ['pretvori webm u mp4', 'webm pretvarač', 'webm mp4 online'],
    },
    'mkv-to-mp4': {
      name: 'MKV u MP4',
      summary: 'Pretvorite MKV videozapise u MP4 da ih mogu reproducirati mobiteli i televizori.',
      keywords: ['pretvori mkv u mp4', 'matroska u mp4', 'mkv mp4 online'],
    },
    'mute-video': {
      name: 'Ukloni zvuk iz videa',
      summary: 'Uklonite zvuk iz videa, a sliku ostavite netaknutom.',
      keywords: ['ukloni zvuk iz videa', 'utišaj video', 'makni zvuk', 'video bez zvuka'],
    },
    'extract-audio': {
      name: 'Izdvoji zvuk iz videa',
      summary: 'Spremite zvuk videa kao M4A, WAV ili OGG.',
      keywords: ['video u audio', 'izvuci zvuk', 'mp4 u mp3', 'zvuk iz videa', 'video u zvuk'],
    },
    'mp4-to-wav': {
      name: 'MP4 u WAV',
      summary: 'Spremite zvuk MP4 videa kao nekomprimiranu WAV datoteku.',
      keywords: ['video u wav', 'izdvoji wav', 'mov u wav', 'pretvori mp4 u wav'],
    },
    'audio-converter': {
      name: 'Pretvarač zvuka',
      summary: 'Pretvorite zvuk između M4A, WAV, OGG i WebM audio formata.',
      keywords: ['pretvori audio', 'pretvarač audio formata', 'wav pretvarač', 'pretvarač zvuka'],
    },
    'm4a-to-wav': {
      name: 'M4A u WAV',
      summary: 'Pretvorite M4A i AAC zvuk u WAV za uređivanje.',
      keywords: ['pretvori m4a u wav', 'aac u wav', 'm4a wav online'],
    },
    'wav-to-m4a': {
      name: 'WAV u M4A',
      summary: 'Smanjite WAV snimke u male M4A datoteke.',
      keywords: ['pretvori wav u m4a', 'smanji wav', 'wav u aac'],
    },
    'rotate-video': {
      name: 'Zakreni video',
      summary: 'Zakrenite video za 90, 180 ili 270 stupnjeva ili ga zrcalite, izravno u pregledniku.',
      keywords: ['zakreni mp4', 'zrcali video', 'popravi bočni video', 'okreni video', 'rotiraj video'],
    },
    'crop-video': {
      name: 'Obreži video',
      summary: 'Obrežite video na kvadrat, okomiti 9:16, 16:9 ili 4:5 za objave na društvenim mrežama.',
      keywords: [
        'obrezivanje videa',
        'kvadratni video',
        'obreži video za instagram',
        'okomiti video',
        '9:16',
      ],
    },
    'resize-video': {
      name: 'Promijeni veličinu videa',
      summary: 'Smanjite video na 1080p, 720p ili 480p da datoteka bude manja.',
      keywords: [
        'promijeni rezoluciju videa',
        'smanji rezoluciju',
        'promjena veličine videa',
        '720p',
        '1080p',
      ],
    },
    'change-video-speed': {
      name: 'Promijeni brzinu videa',
      summary: 'Ubrzajte ili usporite video, od pola brzine do 4x.',
      keywords: [
        'ubrzaj video',
        'uspori video',
        'promjena brzine videa',
        'brzo premotavanje',
        'usporena snimka',
      ],
    },
    'normalize-audio': {
      name: 'Normaliziraj zvuk',
      summary: 'Izjednačite glasnoću zvuka ili videa tako da najglasniji dio bude tik ispod maksimuma.',
      keywords: ['normalizacija zvuka', 'pojačaj zvuk', 'glasnoća', 'normaliziraj vršnu razinu'],
    },
    'change-audio-volume': {
      name: 'Promijeni glasnoću zvuka',
      summary: 'Pojačajte ili stišajte zvuk ili video, od tišine do 300 %.',
      keywords: ['pojačaj zvuk', 'pojačivač glasnoće', 'pojačaj video', 'smanji glasnoću', 'jačina zvuka'],
    },
    'stereo-to-mono': {
      name: 'Stereo u mono',
      summary: 'Spojite stereo zvuk u jedan kanal.',
      keywords: ['pretvori stereo u mono', 'mono zvuk', 'spoji kanale'],
    },
    'compress-video': {
      name: 'Smanji video',
      summary: 'Znatno smanjite video odabirom razine kvalitete, izravno u pregledniku.',
      keywords: ['kompresija videa', 'smanji veličinu videa', 'komprimiraj video', 'manji video'],
    },
    'compress-video-to-size': {
      name: 'Smanji video na zadanu veličinu',
      summary: 'Odaberite veličinu datoteke, npr. 25 MB, a mi ćemo smanjiti video da stane ispod nje.',
      keywords: ['video na točnu veličinu', 'smanji video na mb', 'video na zadanu veličinu'],
    },
    'compress-video-to-10mb': {
      name: 'Smanji video na 10 MB',
      summary: 'Smanjite video ispod 10 MB da ga možete poslati u chatu i na forumima.',
      keywords: ['video ispod 10mb', 'veličina videa za discord', 'smanji video na 10mb'],
    },
    'compress-video-to-25mb': {
      name: 'Smanji video na 25 MB',
      summary: 'Smanjite video ispod 25 MB da stane u e-poštu.',
      keywords: ['video ispod 25mb', 'veličina videa za e-poštu', 'video za gmail', 'smanji video na 25mb'],
    },
    'trim-video': {
      name: 'Izreži video',
      summary: 'Odrežite početak i kraj videa, bez gubitka kvalitete kad je moguće.',
      keywords: ['rezač videa', 'izreži video', 'skrati video', 'isječak videa', 'obreži trajanje videa'],
    },
    'video-to-gif': {
      name: 'Video u GIF',
      summary: 'Pretvorite isječak u animirani GIF. Odaberite početak, trajanje, brzinu i veličinu.',
      keywords: ['izrada gif-a', 'pretvori video u gif', 'napravi gif', 'isječak u gif'],
    },
    'mp4-to-gif': {
      name: 'MP4 u GIF',
      summary: 'Pretvorite MP4 video u animirani GIF u pregledniku.',
      keywords: ['pretvori mp4 u gif', 'mp4 gif online', 'napravi gif iz mp4'],
    },
    'mov-to-gif': {
      name: 'MOV u GIF',
      summary: 'Pretvorite iPhone MOV isječak u animirani GIF.',
      keywords: ['pretvori mov u gif', 'iphone video u gif', 'mov gif online'],
    },
    'webm-to-gif': {
      name: 'WebM u GIF',
      summary: 'Pretvorite WebM video ili snimku zaslona u animirani GIF.',
      keywords: ['pretvori webm u gif', 'webm gif online', 'snimka zaslona u gif'],
    },
    'video-to-images': {
      name: 'Video u slike',
      summary: 'Spremite kadrove videa kao PNG, JPG ili WebP: jedan, nekoliko ili svakih nekoliko sekundi.',
      keywords: ['izdvoji kadrove', 'kadrovi videa', 'video u jpg', 'snimka videa', 'video u png'],
    },
    'audio-trimmer': {
      name: 'Izreži zvuk',
      summary: 'Izrežite zvuk na valnom obliku i dodajte postupno pojačavanje i stišavanje.',
      keywords: ['izreži audio', 'skrati zvuk', 'rezač mp3', 'izrada melodije zvona', 'uređivač zvuka'],
    },
    'audio-fade': {
      name: 'Stišavanje i pojačavanje zvuka',
      summary: 'Postupno pojačajte zvuk na početku i stišajte na kraju, uz valni oblik kao vodič.',
      keywords: ['stišavanje zvuka', 'fade out', 'postupno pojačavanje glazbe', 'fade in'],
    },
    'speech-to-text': {
      name: 'Govor u tekst',
      summary: 'Pretvorite predavanja i videozapise u tekst s vremenskim oznakama, na uređaju.',
      keywords: [
        'transkripcija zvuka',
        'audio u tekst',
        'video u tekst',
        'transkript predavanja',
        'glas u tekst',
        'titlovi',
      ],
    },
    'voice-recorder': {
      name: 'Snimač glasa',
      summary: 'Snimite glas mikrofonom i preuzmite snimku. Ništa se ne šalje na internet.',
      keywords: ['snimač zvuka', 'snimi zvuk', 'snimanje mikrofonom online', 'diktafon'],
    },
    'screen-recorder': {
      name: 'Snimač zaslona',
      summary: 'Snimite zaslon, prozor ili karticu, po želji sa zvukom.',
      keywords: ['snimi zaslon', 'snimanje zaslona', 'snimi karticu preglednika', 'snimač radne površine'],
    },
    'webcam-recorder': {
      name: 'Snimač web kamere',
      summary: 'Snimite video kamerom i mikrofonom te ga preuzmite.',
      keywords: ['snimač kamere', 'snimi web kameru', 'online snimač videa'],
    },
    // Convert & Archive
    'zip-files': {
      name: 'Zipaj datoteke',
      summary: 'Stavite datoteke i mape u ZIP, izravno u pregledniku.',
      keywords: ['napravi zip', 'izrada zip-a', 'komprimiraj datoteke', 'zipaj mapu', 'zip online'],
    },
    'unzip-files': {
      name: 'Raspakiraj ZIP',
      summary: 'Otvorite ZIP, pregledajte sadržaj i spremite samo datoteke koje želite.',
      keywords: ['raspakiraj zip', 'otvori zip', 'zip preglednik', 'izvuci zip', 'unzip online'],
    },
    'gzip-compress': {
      name: 'Gzip kompresija',
      summary: 'Komprimirajte bilo koju datoteku u .gz ugrađenim gzipom preglednika.',
      keywords: ['gzip online', 'gz kompresija', 'napravi gz'],
    },
    'gunzip-file': {
      name: 'Gunzip (otvori .gz)',
      summary: 'Raspakirajte .gz datoteke u pregledniku.',
      keywords: ['gz raspakiranje', 'otvori gz', 'gunzip', 'gz u datoteku'],
    },
    // Writing
    'word-counter': {
      name: 'Brojač riječi',
      summary: 'Brojite riječi, znakove, rečenice i vrijeme čitanja dok tipkate.',
      keywords: ['broji riječi', 'broj riječi', 'vrijeme čitanja', 'brojač odlomaka', 'brojač rečenica'],
    },
    'character-counter': {
      name: 'Brojač znakova',
      summary: 'Brojite znakove sa i bez razmaka i provjerite ograničenja platformi.',
      keywords: [
        'broj znakova',
        'brojač slova',
        'ograničenje za x',
        'ograničenje opisa na instagramu',
        'duljina sms-a',
      ],
    },
    'readability-score': {
      name: 'Čitljivost teksta',
      summary: 'Fleschova čitljivost, razina težine i savjeti o pasivu za vaš tekst.',
      keywords: ['flesch', 'flesch kincaid', 'razina težine', 'razina čitanja', 'gunning fog'],
    },
    'keyword-density-checker': {
      name: 'Gustoća ključnih riječi',
      summary: 'Pogledajte koje se riječi i izrazi najviše ponavljaju u tekstu i koliko često.',
      keywords: ['brojač ključnih riječi', 'učestalost riječi', 'seo', 'učestalost izraza'],
    },
    'reading-time-calculator': {
      name: 'Izračun vremena čitanja',
      summary: 'Koliko je potrebno da se tekst pročita u sebi i naglas.',
      keywords: ['vrijeme govora', 'vrijeme čitanja', 'trajanje govora'],
    },
    'case-converter': {
      name: 'Promjena velikih i malih slova',
      summary: 'VELIKA, mala, Naslov, Rečenica, camelCase, snake_case i drugo na jednom mjestu.',
      keywords: ['velika slova', 'promijeni slova', 'oblik teksta', 'velika i mala slova'],
    },
    'uppercase-converter': {
      name: 'Pretvori u velika slova',
      summary: 'Pretvorite bilo koji tekst u SVA VELIKA SLOVA.',
      keywords: ['u velika slova', 'caps lock', 'velika slova online'],
    },
    'lowercase-converter': {
      name: 'Pretvori u mala slova',
      summary: 'Pretvorite bilo koji tekst u sva mala slova.',
      keywords: ['u mala slova', 'mala slova online', 'bez velikih slova'],
    },
    'title-case-converter': {
      name: 'Velika početna slova u naslovu',
      summary: 'Napišite naslov velikim početnim slovima prema pravilima stilskih vodiča.',
      keywords: ['velika početna slova', 'napiši naslov velikim slovima', 'stil naslova'],
    },
    'sentence-case-converter': {
      name: 'Velika slova na početku rečenice',
      summary: 'Popravite tekst tako da samo prva riječ svake rečenice ima veliko slovo.',
      keywords: ['popravi caps lock', 'velika slova u rečenicama', 'veliko slovo na početku rečenice'],
    },
    'camel-case-converter': {
      name: 'camelCase pretvarač',
      summary: 'Pretvorite riječi ili identifikatore u camelCase.',
      keywords: ['camelcase', 'pascal case', 'naziv varijable'],
    },
    'snake-case-converter': {
      name: 'snake_case pretvarač',
      summary: 'Pretvorite riječi ili identifikatore u snake_case ili CONSTANT_CASE.',
      keywords: ['snake_case', 'donja crta', 'constant case'],
    },
    'kebab-case-converter': {
      name: 'kebab-case pretvarač',
      summary: 'Pretvorite riječi ili identifikatore u kebab-case.',
      keywords: ['kebab-case', 'dash case', 'crtica'],
    },
    'text-diff-checker': {
      name: 'Usporedba tekstova',
      summary: 'Usporedite dva teksta jedan do drugog i pogledajte svaki dodani i uklonjeni redak.',
      keywords: ['usporedi tekst', 'razlika', 'provjera razlika', 'pronađi razlike', 'usporedi dokumente'],
    },
    'lorem-ipsum-generator': {
      name: 'Lorem Ipsum generator',
      summary: 'Napravite probne odlomke, rečenice, riječi ili popise jednim klikom.',
      keywords: ['probni tekst', 'tekst za popunu', 'lipsum', 'dummy tekst'],
    },
    'markdown-editor': {
      name: 'Markdown uređivač',
      summary: 'Pišite markdown uz pretpregled uživo te kopirajte ili preuzmite čisti HTML.',
      keywords: ['markdown pretpregled', 'md uređivač', 'markdown preglednik', 'pretpregled uživo'],
    },
    'markdown-to-html': {
      name: 'Markdown u HTML',
      summary: 'Pretvorite markdown u siguran, čist HTML koji možete zalijepiti bilo gdje.',
      keywords: ['md u html', 'pretvori markdown', 'markdown html online'],
    },
    'markdown-toc-generator': {
      name: 'Markdown sadržaj',
      summary: 'Izradite povezani sadržaj iz markdown naslova.',
      keywords: ['toc', 'kazalo', 'sadržaj za readme', 'generator sadržaja'],
    },
    'citation-generator': {
      name: 'Generator citata',
      summary: 'Citirajte knjigu, web stranicu, članak ili video u APA, MLA, Chicago ili Harvard stilu.',
      keywords: ['bibliografija', 'literatura', 'citiraj', 'popis literature', 'popis izvora'],
    },
    'apa-citation-generator': {
      name: 'APA generator citata',
      summary: 'Izradite APA literaturu (7. izdanje) i citate u tekstu.',
      keywords: ['apa 7', 'apa format', 'apa literatura', 'apa citiranje'],
    },
    'mla-citation-generator': {
      name: 'MLA generator citata',
      summary: 'Izradite MLA popis izvora (9. izdanje) i citate u tekstu.',
      keywords: ['mla 9', 'mla format', 'mla citiranje'],
    },
    'chicago-citation-generator': {
      name: 'Chicago generator citata',
      summary: 'Izradite Chicago bibliografiju (17. izdanje) i bilješke.',
      keywords: ['chicago stil', 'turabian', 'fusnote'],
    },
    'harvard-referencing-generator': {
      name: 'Harvard generator citata',
      summary: 'Izradite reference u Harvardskom stilu i citate u tekstu.',
      keywords: ['harvard stil', 'harvard citiranje', 'harvard literatura'],
    },
    'bibliography-manager': {
      name: 'Upravitelj bibliografije',
      summary: 'Spremite citate na svom uređaju, razvrstajte ih i izvezite BibTeX ili RIS.',
      keywords: ['bibtex', 'ris', 'uvoz u zotero', 'upravitelj literature'],
    },
    'remove-duplicate-lines': {
      name: 'Ukloni duplicirane retke',
      summary: 'Izbrišite ponovljene retke s popisa i zadržite prvi od svakoga.',
      keywords: ['ukloni duplikate', 'jedinstveni retci', 'obriši duplikate', 'duplirani retci'],
    },
    'sort-lines': {
      name: 'Sortiraj retke',
      summary: 'Sortirajte retke od A do Ž, po broju ili duljini, uzlazno ili silazno.',
      keywords: ['abecedni red', 'sortiraj popis', 'poredaj retke', 'sortiraj abecedno'],
    },
    'shuffle-lines': {
      name: 'Promiješaj retke',
      summary: 'Poredajte retke popisa slučajnim redoslijedom.',
      keywords: ['promiješaj popis', 'slučajni redoslijed', 'pomiješaj retke'],
    },
    'reverse-lines': {
      name: 'Obrni retke',
      summary: 'Preokrenite popis da zadnji redak bude prvi.',
      keywords: ['obrni popis', 'obrnuti redoslijed', 'preokreni retke'],
    },
    'remove-empty-lines': {
      name: 'Ukloni prazne retke',
      summary: 'Izbrišite prazne retke iz bilo kojeg teksta.',
      keywords: ['ukloni prazne retke', 'obriši prazne retke', 'makni prazne redove'],
    },
    'add-line-numbers': {
      name: 'Dodaj brojeve redaka',
      summary: 'Stavite broj ispred svakog retka teksta.',
      keywords: ['numeriraj retke', 'numerirani popis', 'brojevi redaka'],
    },
    'find-and-replace': {
      name: 'Pronađi i zamijeni',
      summary: 'Zamijenite tekst skupno, po želji uz regularne izraze.',
      keywords: ['traži i zamijeni', 'skupna zamjena', 'regex zamjena'],
    },
    'text-cleaner': {
      name: 'Čistač teksta',
      summary: 'Uklonite suvišne razmake, prazne retke i HTML oznake te popravite tipografske navodnike.',
      keywords: [
        'očisti tekst',
        'ukloni suvišne razmake',
        'ukloni html oznake',
        'pametni navodnici',
        'uklanjanje razmaka',
      ],
    },
    'email-extractor': {
      name: 'Izdvajanje e-adresa',
      summary: 'Izvucite sve adrese e-pošte iz bilo kojeg teksta.',
      keywords: ['izdvoji e-adrese', 'pronađi adrese e-pošte', 'izvuci email adrese'],
    },
    'url-extractor': {
      name: 'Izdvajanje URL-ova',
      summary: 'Izvucite sve poveznice iz bilo kojeg teksta.',
      keywords: ['izdvoji url-ove', 'izdvoji poveznice', 'pronađi poveznice'],
    },
    'number-extractor': {
      name: 'Izdvajanje brojeva',
      summary: 'Izvucite sve brojeve iz bilo kojeg teksta.',
      keywords: ['izdvoji brojeve', 'pronađi brojeve', 'izvuci brojeve iz teksta'],
    },
    'hashtag-extractor': {
      name: 'Izdvajanje hashtagova',
      summary: 'Izvucite sve hashtagove iz bilo kojeg teksta.',
      keywords: ['izdvoji hashtagove', 'pronađi hashtagove', 'izvuci hashtagove'],
    },
    'phone-number-extractor': {
      name: 'Izdvajanje telefonskih brojeva',
      summary: 'Izvucite sve telefonske brojeve iz bilo kojeg teksta.',
      keywords: ['izdvoji telefonske brojeve', 'pronađi telefonske brojeve', 'izvuci brojeve telefona'],
    },
    'fancy-text-generator': {
      name: 'Generator ukrasnog teksta',
      summary: 'Preoblikujte tekst podebljanim, rukopisnim i drugim Unicode fontovima za biografije.',
      keywords: [
        'cool fontovi',
        'unicode tekst',
        'fontovi za instagram',
        'generator fontova',
        'stilski tekst',
      ],
    },
    'bold-text-generator': {
      name: 'Generator podebljanog teksta',
      summary: 'Napravite podebljani tekst koji možete zalijepiti u bilo koju biografiju ili objavu.',
      keywords: ['podebljani font', 'unicode podebljano', 'podebljan tekst za instagram'],
    },
    'upside-down-text': {
      name: 'Tekst naopako',
      summary: 'Okrenite tekst naopako Unicode znakovima.',
      keywords: ['okreni tekst', 'obrnuti tekst', 'naopaki tekst'],
    },
    'strikethrough-text-generator': {
      name: 'Generator precrtanog teksta',
      summary: 'Precrtajte tekst crtom koja radi svugdje.',
      keywords: ['precrtani tekst', 'precrtaj tekst', 'prekriži tekst'],
    },
    'slug-generator': {
      name: 'Generator slug-a',
      summary: 'Pretvorite naslov u čisti URL slug.',
      keywords: ['url slug', 'trajna poveznica', 'slugify', 'seo url'],
    },
    'number-to-words': {
      name: 'Broj riječima',
      summary: 'Ispišite bilo koji broj riječima na engleskom, uz redne brojeve.',
      keywords: ['broj u tekst', 'ispiši broj', 'brojevi riječima'],
    },
    'amount-in-words': {
      name: 'Iznos riječima',
      summary: 'Ispišite novčani iznos riječima, za čekove i račune.',
      keywords: ['iznos slovima', 'pisanje čekova', 'novac riječima'],
    },
    'text-summarizer': {
      name: 'Sažimanje teksta',
      summary: 'Odaberite ključne rečenice dugog teksta, izvan mreže i bez umjetne inteligencije.',
      keywords: ['sažmi tekst', 'sažetak teksta', 'skrati tekst', 'ekstraktivni sažetak'],
    },
    'spell-checker': {
      name: 'Provjera pravopisa i gramatike',
      summary: 'Pronađite pravopisne i jednostavne gramatičke greške bez slanja teksta igdje.',
      keywords: ['provjera pravopisa', 'provjera gramatike', 'lektura'],
    },
    'text-to-handwriting': {
      name: 'Tekst u rukopis',
      summary: 'Pretvorite otipkani tekst u rukom pisane stranice bilježnice i spremite kao PDF.',
      keywords: ['generator rukopisa', 'rukopis online', 'papir za bilježnicu', 'tekst u rukopis'],
    },
    // LaTeX
    'latex-editor': {
      name: 'LaTeX uređivač',
      summary: 'Pišite LaTeX i kompajlirajte prave PDF-ove u pregledniku, bez učitavanja.',
      keywords: [
        'latex online',
        'alternativa overleafu',
        'kompajliraj latex',
        'xelatex',
        'pdflatex',
        'beamer',
      ],
    },
    'latex-equation-editor': {
      name: 'LaTeX i uređivač jednadžbi',
      summary: 'Pišite jednadžbe uz pretpregled uživo i izvezite PNG ili SVG.',
      keywords: ['katex', 'matematička jednadžba', 'latex pretpregled'],
    },
    // Study
    'gpa-calculator': {
      name: 'GPA kalkulator',
      summary: 'Izračunajte prosjek semestra uz bodove, na ljestvici 4,0, 5,0 ili britanskoj.',
      keywords: ['prosjek ocjena', 'gpa fakultet', 'gpa semestra', 'gpa srednja škola', 'izračun prosjeka'],
    },
    'grade-calculator': {
      name: 'Kalkulator ocjena',
      summary: 'Izračunajte ocjenu predmeta iz ponderiranih zadaća, testova i ispita.',
      keywords: ['ponderirana ocjena', 'ocjena predmeta', 'ocjena kolegija', 'ponderirani prosjek'],
    },
    'final-grade-calculator': {
      name: 'Kalkulator završne ocjene',
      summary: 'Saznajte koliko bodova trebate na završnom ispitu da postignete željenu ocjenu.',
      keywords: ['kalkulator završnog ispita', 'koliko mi treba na ispitu', 'potrebna ocjena na ispitu'],
    },
    'cumulative-gpa-calculator': {
      name: 'Kumulativni GPA kalkulator',
      summary: 'Spojite raniji GPA s ovim razdobljem i dobijte novi kumulativni GPA.',
      keywords: ['cgpa', 'ukupni gpa', 'ukupni prosjek', 'kumulativni prosjek'],
    },
    'weighted-gpa-calculator': {
      name: 'Ponderirani GPA kalkulator',
      summary: 'Uračunajte napredne i AP predmete na ljestvici 5,0.',
      keywords: ['ap gpa', 'napredni kolegiji gpa', 'ljestvica 5,0', 'ponderirani prosjek'],
    },
    'percentage-to-gpa-converter': {
      name: 'Postotak u GPA',
      summary: 'Pretvorite postotak bodova u slovnu ocjenu i bodove na ljestvici 4,0.',
      keywords: ['postotak u gpa', 'pretvorba ocjena', 'postotak u slovnu ocjenu'],
    },
    'cgpa-to-percentage-calculator': {
      name: 'CGPA u postotak',
      summary: 'Pretvorite CGPA na ljestvici od 10 u postotak i obrnuto.',
      keywords: ['cgpa u postotak', 'postotak u cgpa', 'cgpa kalkulator'],
    },
    flashcards: {
      name: 'Kartice za učenje',
      summary: 'Napravite špilove i učite intervalnim ponavljanjem. Kartice ostaju na vašem uređaju.',
      keywords: ['intervalno ponavljanje', 'alternativa anki-ju', 'kartice za učenje', 'fsrs', 'pamćenje'],
    },
    'words-to-pages-calculator': {
      name: 'Riječi u stranice',
      summary: 'Koliko stranica ispuni određen broj riječi, ovisno o fontu i proredu.',
      keywords: ['stranica po riječima', 'koliko je stranica 1000 riječi', 'duljina eseja', 'broj stranica'],
    },
    'typing-speed-test': {
      name: 'Test brzine tipkanja',
      summary: 'Izmjerite brzinu tipkanja u riječima u minuti i točnost.',
      keywords: ['wpm test', 'test tipkanja', 'riječi u minuti', 'vježba tipkanja'],
    },
    'resume-builder': {
      name: 'Izrada životopisa',
      summary: 'Izradite životopis iz predložaka uz pretpregled uživo i spremite ga kao PDF.',
      keywords: [
        'izrada cv-a',
        'napravi životopis',
        'europass životopis',
        'cv online',
        'predložak životopisa',
      ],
    },
    'class-timetable-maker': {
      name: 'Izrada rasporeda sati',
      summary: 'Složite tjedni raspored i izvezite ga kao sliku ili PDF.',
      keywords: ['izrada rasporeda', 'raspored sati', 'tjedni planer'],
    },
    'assignment-tracker': {
      name: 'Praćenje zadaća i rokova',
      summary: 'Pratite zadatke i rokove na vlastitom uređaju.',
      keywords: ['planer zadaće', 'praćenje rokova', 'planer za studente'],
    },
    'cover-letter-builder': {
      name: 'Izrada motivacijskog pisma',
      summary: 'Ispunite predložak i spremite motivacijsko pismo kao PDF.',
      keywords: ['motivacijsko pismo', 'predložak motivacijskog pisma', 'napiši motivacijsko pismo'],
    },
    'chemical-equation-balancer': {
      name: 'Izjednačavanje kemijskih jednadžbi',
      summary: 'Izjednačite kemijske jednadžbe i izračunajte molarnu masu.',
      keywords: ['izjednači jednadžbu', 'molarna masa kalkulator', 'stehiometrija', 'kemijske jednadžbe'],
    },
    'periodic-table': {
      name: 'Periodni sustav elemenata',
      summary: 'Interaktivni periodni sustav s podacima koje učenici traže.',
      keywords: ['elementi', 'atomska masa', 'kemija', 'periodni sustav'],
    },
    // Calculators
    'unit-converter': {
      name: 'Pretvarač mjernih jedinica',
      summary: 'Pretvorite duljinu, masu, temperaturu, površinu, obujam, brzinu, podatke i drugo.',
      keywords: ['pretvarač mjera', 'pretvorba jedinica', 'metrički u imperijalni', 'pretvori jedinice'],
    },
    'length-converter': {
      name: 'Pretvarač duljine',
      summary: 'Pretvorite metre, stope, inče, milje, kilometre i drugo.',
      keywords: ['pretvarač udaljenosti', 'km u milje', 'stope u metre', 'cm u inče'],
    },
    'weight-converter': {
      name: 'Pretvarač mase',
      summary: 'Pretvorite kilograme, funte, unce, stone i tone.',
      keywords: ['pretvarač težine', 'kg u funte', 'funte u kg', 'pretvori kilograme'],
    },
    'temperature-converter': {
      name: 'Pretvarač temperature',
      summary: 'Pretvorite Celzijeve, Fahrenheitove, Kelvinove i Rankineove stupnjeve.',
      keywords: ['celzijus u fahrenheit', 'fahrenheit u celzijus', 'kelvin', 'stupnjevi'],
    },
    'area-converter': {
      name: 'Pretvarač površine',
      summary: 'Pretvorite kvadratne metre, jutra, hektare i kvadratne stope.',
      keywords: ['kvadratne stope u metre', 'jutra u hektare', 'm2', 'pretvori površinu'],
    },
    'volume-converter': {
      name: 'Pretvarač obujma',
      summary: 'Pretvorite litre, galone, šalice, mililitre i drugo.',
      keywords: ['pretvarač tekućina', 'šalice u ml', 'galoni u litre', 'mjere za kuhanje'],
    },
    'speed-converter': {
      name: 'Pretvarač brzine',
      summary: 'Pretvorite km/h, mph, m/s, čvorove i Mach.',
      keywords: ['kmh u mph', 'mph u kmh', 'čvorovi', 'm/s u km/h'],
    },
    'data-size-converter': {
      name: 'Pretvarač veličine podataka',
      summary: 'Pretvorite bitove, bajtove, KB, MB, GB, TB i binarne KiB, MiB, GiB.',
      keywords: ['mb u gb', 'gb u mb', 'pretvarač veličine datoteke', 'pretvarač pohrane'],
    },
    'pressure-converter': {
      name: 'Pretvarač tlaka',
      summary: 'Pretvorite paskale, bare, psi, atmosfere i mmHg.',
      keywords: ['psi u bar', 'bar u psi', 'tlak u paskale'],
    },
    'energy-converter': {
      name: 'Pretvarač energije',
      summary: 'Pretvorite džule, kalorije, kWh i BTU.',
      keywords: ['kalorije u džule', 'kwh u džule', 'džuli u kalorije'],
    },
    'time-converter': {
      name: 'Pretvarač vremena',
      summary: 'Pretvorite sekunde, minute, sate, dane, tjedne i godine.',
      keywords: ['sati u minute', 'dani u sate', 'pretvarač sekundi'],
    },
    'angle-converter': {
      name: 'Pretvarač kutova',
      summary: 'Pretvorite stupnjeve, radijane, gradijane i okretaje.',
      keywords: ['stupnjevi u radijane', 'radijani u stupnjeve', 'pretvarač kuta'],
    },
    'power-converter': {
      name: 'Pretvarač snage',
      summary: 'Pretvorite vate, kilovate i konjske snage.',
      keywords: ['ks u kw', 'kw u ks', 'konjske snage'],
    },
    'scientific-calculator': {
      name: 'Znanstveni kalkulator',
      summary: 'Trigonometrija, logaritmi, potencije i memorija u kalkulatoru u koji možete tipkati.',
      keywords: ['kalkulator', 'trigonometrijski kalkulator', 'sin cos tan', 'matematički kalkulator'],
    },
    'graphing-calculator': {
      name: 'Grafički kalkulator',
      summary: 'Crtajte funkcije, dodajte klizače i očitajte vrijednosti s grafa.',
      keywords: ['crtač funkcija', 'nacrtaj graf', 'graf jednadžbe', 'alternativa desmosu'],
    },
    'percentage-calculator': {
      name: 'Kalkulator postotaka',
      summary: 'X % od Y, koliko posto, promjena u postocima i više na jednoj stranici.',
      keywords: ['postotak', 'izračun postotka', 'koliko posto', 'postotak od broja'],
    },
    'percentage-change-calculator': {
      name: 'Kalkulator promjene postotka',
      summary: 'Izračunajte postotak povećanja ili smanjenja s jednog broja na drugi.',
      keywords: ['promjena u postocima', 'postotak povećanja', 'postotak smanjenja'],
    },
    'percentage-increase-calculator': {
      name: 'Kalkulator povećanja za postotak',
      summary: 'Dodajte postotak na broj.',
      keywords: ['dodaj postotak', 'povećaj za postotak', 'povećanje cijene za postotak'],
    },
    'percentage-decrease-calculator': {
      name: 'Kalkulator smanjenja za postotak',
      summary: 'Oduzmite postotak od broja.',
      keywords: ['oduzmi postotak', 'smanji za postotak', 'umanji za postotak'],
    },
    'percentage-difference-calculator': {
      name: 'Kalkulator postotne razlike',
      summary: 'Izračunajte koliko su dva broja udaljena u postocima.',
      keywords: ['postotna razlika', 'relativna razlika', 'razlika u postocima'],
    },
    'age-calculator': {
      name: 'Kalkulator dobi',
      summary: 'Vaša točna dob u godinama, mjesecima i danima te sljedeći rođendan.',
      keywords: [
        'koliko imam godina',
        'izračun dobi',
        'kalkulator datuma rođenja',
        'odbrojavanje do rođendana',
      ],
    },
    'date-difference-calculator': {
      name: 'Razlika između datuma',
      summary: 'Dani, tjedni, mjeseci i godine između dva datuma.',
      keywords: ['dani između datuma', 'kalkulator datuma', 'koliko dana do', 'razlika datuma'],
    },
    'add-days-to-date': {
      name: 'Dodaj dane datumu',
      summary: 'Dodajte ili oduzmite dane, tjedne, mjesece ili godine od datuma.',
      keywords: ['kalkulator datuma', 'dani od datuma', 'koji je datum za 90 dana', 'dodaj dane'],
    },
    'working-days-calculator': {
      name: 'Kalkulator radnih dana',
      summary: 'Brojite radne dane između datuma ili dodajte radne dane, uz praznike.',
      keywords: ['radni dani', 'izračun radnih dana', 'kalkulator radnih dana', 'blagdani'],
    },
    'week-number-calculator': {
      name: 'Broj tjedna u godini',
      summary: 'Saznajte ISO broj tjedna i dan u godini za bilo koji datum.',
      keywords: ['koji je tjedan', 'iso tjedan', 'dan u godini', 'broj tjedna'],
    },
    'bmi-calculator': {
      name: 'BMI kalkulator',
      summary: 'Izračunajte indeks tjelesne mase i zdravi raspon težine za svoju visinu.',
      keywords: ['indeks tjelesne mase', 'zdrava težina', 'bmi izračun', 'itm kalkulator'],
    },
    'loan-calculator': {
      name: 'Kalkulator kredita',
      summary: 'Mjesečna rata, ukupna kamata i potpuni otplatni plan.',
      keywords: ['rata kredita', 'amortizacija', 'kalkulator otplate', 'izračun kredita', 'otplatni plan'],
    },
    'emi-calculator': {
      name: 'EMI kalkulator',
      summary: 'Izračunajte mjesečnu ratu kredita i pogledajte raspodjelu kamate.',
      keywords: ['mjesečna rata', 'rata kredita za auto', 'rata stambenog kredita', 'emi'],
    },
    'mortgage-calculator': {
      name: 'Kalkulator stambenog kredita',
      summary: 'Mjesečna rata stambenog kredita s porezom na nekretninu, osiguranjem i naknadama.',
      keywords: ['stambeni kredit', 'rata stambenog kredita', 'hipoteka', 'kalkulator hipoteke'],
    },
    'compound-interest-calculator': {
      name: 'Kalkulator složene kamate',
      summary: 'Pogledajte kako štednja raste uz kamate i redovite uplate.',
      keywords: ['kalkulator štednje', 'rast ulaganja', 'kalkulator kamata', 'složena kamata'],
    },
    'discount-calculator': {
      name: 'Kalkulator popusta',
      summary: 'Cijena nakon popusta na rasprodaji, s porezom ako treba.',
      keywords: ['cijena na popustu', 'posto popusta', 'kalkulator kupona', 'izračun popusta'],
    },
    'tip-calculator': {
      name: 'Kalkulator napojnice',
      summary: 'Izračunajte napojnicu i podijelite račun među prijateljima.',
      keywords: ['podijeli račun', 'napojnica', 'dijeljenje računa'],
    },
    'salary-converter': {
      name: 'Pretvarač plaće i satnice',
      summary: 'Pretvorite satnicu u godišnju plaću i obrnuto, uz procjenu neto iznosa.',
      keywords: ['satnica u plaću', 'godišnja plaća', 'plaća po satu', 'bruto neto'],
    },
    'profit-margin-calculator': {
      name: 'Kalkulator marže',
      summary: 'Dobit, marža i pribitak iz troška i cijene.',
      keywords: ['kalkulator marže', 'bruto marža', 'prodajna cijena', 'izračun marže'],
    },
    'break-even-calculator': {
      name: 'Točka pokrića',
      summary: 'Koliko jedinica morate prodati da pokrijete troškove.',
      keywords: ['točka pokrića', 'prag rentabilnosti', 'kalkulator točke pokrića'],
    },
    'roi-calculator': {
      name: 'ROI kalkulator',
      summary: 'Povrat na ulaganje u postocima.',
      keywords: ['povrat na ulaganje', 'roi izračun', 'isplativost ulaganja'],
    },
    'fraction-calculator': {
      name: 'Kalkulator razlomaka',
      summary: 'Zbrajajte, oduzimajte, množite i dijelite razlomke i mješovite brojeve.',
      keywords: [
        'skrati razlomke',
        'mješoviti brojevi',
        'razlomak u decimalni broj',
        'računanje s razlomcima',
      ],
    },
    'quadratic-equation-solver': {
      name: 'Rješavač kvadratne jednadžbe',
      summary: 'Riješite ax² + bx + c = 0 korak po korak, i s kompleksnim korijenima.',
      keywords: [
        'kvadratna formula',
        'diskriminanta',
        'kalkulator korijena',
        'tjeme parabole',
        'kvadratna jednadžba',
      ],
    },
    'linear-equation-solver': {
      name: 'Rješavač sustava linearnih jednadžbi',
      summary: 'Riješite sustave linearnih jednadžbi s 2 do 6 nepoznanica.',
      keywords: ['sustav jednadžbi', 'sustav linearnih jednadžbi', 'jednadžbe s dvije nepoznanice'],
    },
    'matrix-calculator': {
      name: 'Kalkulator matrica',
      summary: 'Zbrajajte, množite, transponirajte, invertirajte i računajte determinante matrica.',
      keywords: ['determinanta', 'inverzna matrica', 'množenje matrica', 'matrice online'],
    },
    'permutation-combination-calculator': {
      name: 'Permutacije i kombinacije',
      summary: 'nPr, nCr i faktorijeli, točno za bilo koju veličinu.',
      keywords: ['ncr', 'npr', 'kalkulator faktorijela', 'kombinacije', 'permutacije'],
    },
    'prime-factorization-calculator': {
      name: 'Rastav na proste faktore',
      summary: 'Rastavite broj na proste faktore i provjerite je li prost.',
      keywords: ['provjera prostih brojeva', 'je li prost broj', 'prosti faktori', 'rastav broja'],
    },
    'statistics-calculator': {
      name: 'Statistički kalkulator',
      summary: 'Prosjek, medijan, mod, kvartili i standardna devijacija za bilo koji skup podataka.',
      keywords: ['deskriptivna statistika', 'izračun prosjeka', 'kalkulator medijana', 'raspon podataka'],
    },
    'standard-deviation-calculator': {
      name: 'Standardna devijacija',
      summary: 'Standardna devijacija i varijanca uzorka i populacije, s postupkom.',
      keywords: ['kalkulator varijance', 'std dev', 'standardna devijacija uzorka'],
    },
    'number-base-converter': {
      name: 'Pretvarač brojevnih sustava',
      summary: 'Pretvorite binarni, oktalni, decimalni, heksadecimalni i bilo koji sustav do baze 36.',
      keywords: [
        'binarni u decimalni',
        'heksadecimalni u decimalni',
        'decimalni u binarni',
        'brojevni sustavi',
      ],
    },
    'currency-converter': {
      name: 'Pretvarač valuta',
      summary: 'Pretvorite novac po dnevnim tečajevima, spremljenim za rad izvan mreže.',
      keywords: ['tečaj', 'tečajna lista', 'pretvori valutu', 'kalkulator valuta'],
    },
    // Dev & Data
    'json-formatter': {
      name: 'JSON formatter',
      summary: 'Uljepšajte JSON uz točan redak i stupac svake pogreške.',
      keywords: ['uljepšaj json', 'formatiraj json', 'uvlačenje', 'json preglednik'],
    },
    'json-validator': {
      name: 'JSON validator',
      summary: 'Provjerite JSON i vidite točno gdje je pogreška, razumljivim riječima.',
      keywords: ['lint', 'sintaksa', 'provjeri json', 'json pogreška'],
    },
    'json-minifier': {
      name: 'JSON minifier',
      summary: 'Uklonite razmake iz JSON-a da bude što manji.',
      keywords: ['komprimiraj json', 'minimiziraj json', 'sažmi json'],
    },
    'json-to-csv': {
      name: 'JSON u CSV',
      summary: 'Pretvorite JSON popis u CSV datoteku koja se otvara u Excelu ili Tablicama.',
      keywords: ['pretvori json u csv', 'excel', 'proračunska tablica', 'izravnaj json'],
    },
    'csv-to-json': {
      name: 'CSV u JSON',
      summary: 'Pretvorite CSV retke u JSON polje, uz automatsko prepoznavanje razdjelnika.',
      keywords: ['pretvori csv u json', 'excel u json', 'tsv'],
    },
    'json-to-yaml': {
      name: 'JSON u YAML',
      summary: 'Pretvorite JSON u čisti YAML jednim klikom.',
      keywords: ['pretvori json u yaml', 'yml', 'json yaml online'],
    },
    'yaml-to-json': {
      name: 'YAML u JSON',
      summary: 'Pretvorite YAML (i YAML s više dokumenata) u formatirani JSON.',
      keywords: ['pretvori yaml u json', 'yml', 'yaml json online'],
    },
    'json-to-typescript': {
      name: 'JSON u TypeScript',
      summary: 'Generirajte TypeScript tipove iz JSON uzorka.',
      keywords: ['sučelje', 'tipovi', 'ts', 'quicktype'],
    },
    'json-sort-keys': {
      name: 'Sortiranje JSON ključeva',
      summary: 'Poredajte sve ključeve u JSON datoteci abecedno.',
      keywords: ['sortiraj json', 'abecedni red', 'poredaj ključeve'],
    },
    'base64-encode': {
      name: 'Base64 kodiranje',
      summary: 'Kodirajte tekst ili bilo koju datoteku u Base64, standardni ili URL-siguran oblik.',
      keywords: ['koder', 'base64 slika', 'data uri', 'base64 online'],
    },
    'base64-decode': {
      name: 'Base64 dekodiranje',
      summary: 'Dekodirajte Base64 natrag u tekst ili ga preuzmite kao datoteku.',
      keywords: ['dekoder', 'base64 u tekst', 'base64 u datoteku'],
    },
    'url-encode': {
      name: 'URL kodiranje',
      summary: 'Kodirajte tekst postotnim kodiranjem da bude siguran unutar poveznice.',
      keywords: ['postotno kodiranje', 'urlencode', 'escape url'],
    },
    'url-decode': {
      name: 'URL dekodiranje',
      summary: 'Dekodirajte %20 i drugi postotno kodirani tekst.',
      keywords: ['postotno dekodiranje', 'urldecode', 'unescape url'],
    },
    'html-entities-encoder': {
      name: 'HTML entiteti: kodiranje',
      summary: 'Zamijenite < > & i navodnike HTML entitetima da tekst bude siguran unutar HTML-a.',
      keywords: ['escape html', 'html escape', 'entiteti'],
    },
    'html-entities-decoder': {
      name: 'HTML entiteti: dekodiranje',
      summary: 'Vratite &amp; &lt; &#39; i druge entitete u tekst.',
      keywords: ['unescape html', 'html unescape', 'dekodiraj entitete'],
    },
    'jwt-decoder': {
      name: 'JWT dekoder',
      summary: 'Pročitajte zaglavlje i sadržaj JSON Web Tokena bez slanja igdje.',
      keywords: ['jwt', 'token', 'bearer', 'dekodiraj jwt', 'claims'],
    },
    'hash-generator': {
      name: 'Generator hasheva',
      summary: 'MD5, SHA-1, SHA-256, SHA-512, SHA-3 i BLAKE3 hashevi bilo kojeg teksta.',
      keywords: ['kontrolni zbroj', 'digest', 'md5', 'sha256'],
    },
    'md5-hash-generator': {
      name: 'MD5 generator hasha',
      summary: 'Izračunajte MD5 hash teksta ili datoteke.',
      keywords: ['md5 kontrolni zbroj', 'md5 online', 'md5 hash'],
    },
    'sha256-hash-generator': {
      name: 'SHA-256 generator hasha',
      summary: 'Izračunajte SHA-256 hash teksta ili datoteke.',
      keywords: ['sha256 kontrolni zbroj', 'sha-256', 'sha256 online'],
    },
    'hmac-generator': {
      name: 'HMAC generator',
      summary: 'Potpišite poruku tajnim ključem pomoću HMAC-SHA256 i drugih.',
      keywords: ['hmac sha256', 'potpis', 'hash s ključem'],
    },
    'file-checksum': {
      name: 'Kontrolni zbroj datoteke',
      summary: 'Izračunajte i provjerite hash bilo koje datoteke, čak i višegigabajtne.',
      keywords: ['hash datoteke', 'provjeri preuzimanje', 'sha256 datoteke', 'md5 datoteke'],
    },
    'uuid-generator': {
      name: 'UUID generator',
      summary: 'Generirajte UUID v4 i v7, jedan ili tisuće odjednom.',
      keywords: ['guid', 'uuid v4', 'uuid v7', 'grupni uuid'],
    },
    'nanoid-generator': {
      name: 'NanoID generator',
      summary: 'Generirajte kratke, URL-sigurne nasumične ID-ove s vlastitom duljinom i abecedom.',
      keywords: ['nano id', 'kratki id', 'nasumični niz'],
    },
    'ulid-generator': {
      name: 'ULID generator',
      summary: 'Generirajte ULID-ove koji se mogu sortirati i pročitajte vrijeme u njima.',
      keywords: ['ulid', 'id koji se može sortirati', 'ulid online'],
    },
    'unix-timestamp-converter': {
      name: 'Pretvarač Unix vremena',
      summary: 'Pretvorite Unix vrijeme u datum i obrnuto, u bilo kojoj vremenskoj zoni.',
      keywords: ['epoch', 'vremenska oznaka', 'epoch pretvarač', 'milisekunde'],
    },
    'regex-tester': {
      name: 'Tester regularnih izraza',
      summary: 'Testirajte regularne izraze uživo, uz grupe, objašnjenja i zamjenu.',
      keywords: ['regexp', 'regularni izraz', 'regex objašnjenje', 'regex podudaranje'],
    },
    'cron-expression-explainer': {
      name: 'Cron izraz: objašnjenje',
      summary: 'Objasnite cron raspored riječima i ispišite sljedeća vremena izvođenja.',
      keywords: ['crontab', 'cron pomoćnik', 'cron generator', 'raspored'],
    },
    'api-tester': {
      name: 'API tester',
      summary: 'Šaljite HTTP zahtjeve i pregledajte odgovor: parametre, zaglavlja, tijelo i cURL.',
      keywords: [
        'rest klijent',
        'http klijent',
        'rest api tester',
        'curl',
        'api zahtjev',
        'testiraj api online',
      ],
    },
    'xml-formatter': {
      name: 'XML formatter',
      summary: 'Formatirajte i provjerite XML.',
      keywords: ['xml validator', 'uljepšaj xml', 'formatiraj xml'],
    },
    'sql-formatter': {
      name: 'SQL formatter',
      summary: 'Formatirajte i minimizirajte SQL upite.',
      keywords: ['sql uljepšavanje', 'formatiraj sql', 'sql online'],
    },
    'code-beautifier': {
      name: 'HTML, CSS i JS uljepšavač',
      summary: 'Formatirajte i minimizirajte HTML, CSS i JavaScript.',
      keywords: ['html formatter', 'css formatter', 'js minifier'],
    },
    'csv-viewer': {
      name: 'CSV preglednik i uređivač',
      summary: 'Otvarajte, sortirajte, filtrirajte i uređujte CSV datoteke.',
      keywords: ['csv uređivač', 'csv čistač', 'otvori csv'],
    },
    'csv-charts': {
      name: 'CSV grafikoni',
      summary: 'Napravite brzi grafikon iz CSV datoteke.',
      keywords: ['grafikon iz csv-a', 'graf csv', 'dijagram iz csv-a'],
    },
    'mock-data-generator': {
      name: 'Generator probnih podataka',
      summary: 'Generirajte lažna imena, adrese i retke kao JSON ili CSV.',
      keywords: ['lažni podaci', 'testni podaci', 'faker'],
    },
    'http-status-codes': {
      name: 'HTTP statusni kodovi',
      summary: 'Pretraživ popis svih HTTP statusnih kodova.',
      keywords: ['404', '500', 'http pogreške'],
    },
    'curl-to-code': {
      name: 'cURL u kod',
      summary: 'Pretvorite cURL naredbu u fetch, axios ili Python.',
      keywords: ['curl u fetch', 'curl u python', 'curl u axios'],
    },
    // Color & Design
    'color-picker': {
      name: 'Birač boja i pretvarač',
      summary: 'Odaberite boju i dobijte HEX, RGB, HSL, OKLCH i više.',
      keywords: ['pretvarač boja', 'birač boja', 'pipeta', 'hex'],
    },
    'hex-to-rgb': {
      name: 'HEX u RGB',
      summary: 'Pretvorite HEX kod boje u RGB.',
      keywords: ['pretvori hex u rgb', 'hex rgb pretvarač', 'rgb'],
    },
    'rgb-to-hex': {
      name: 'RGB u HEX',
      summary: 'Pretvorite RGB vrijednosti u HEX kod boje.',
      keywords: ['pretvori rgb u hex', 'rgb hex pretvarač', 'hex kod'],
    },
    'hex-to-hsl': {
      name: 'HEX u HSL',
      summary: 'Pretvorite HEX kod boje u HSL.',
      keywords: ['hsl', 'pretvori hex u hsl', 'hex hsl pretvarač'],
    },
    'oklch-converter': {
      name: 'OKLCH pretvarač boja',
      summary: 'Pretvorite bilo koju boju u OKLCH, OKLAB i LCH.',
      keywords: ['oklab', 'oklch', 'lch', 'css color 4'],
    },
    'palette-generator': {
      name: 'Generator palete boja',
      summary: 'Izradite usklađene palete boja iz jedne boje.',
      keywords: ['shema boja', 'komplementarne boje', 'trijadne boje', 'analogne boje', 'harmonija boja'],
    },
    'color-palette-from-image': {
      name: 'Paleta boja iz slike',
      summary: 'Izvucite glavne boje iz bilo koje fotografije.',
      keywords: ['boje slike', 'izvlačenje boja', 'dominantna boja', 'boje sa slike'],
    },
    'gradient-generator': {
      name: 'CSS generator gradijenta',
      summary: 'Oblikujte linearne, radijalne i konusne gradijente i kopirajte CSS.',
      keywords: ['css gradijent', 'linearni gradijent', 'konusni gradijent', 'pozadina'],
    },
    'contrast-checker': {
      name: 'Provjera kontrasta',
      summary: 'Provjerite boje teksta i pozadine prema WCAG AA i AAA.',
      keywords: ['wcag', 'pristupačnost', 'kontrast boja', 'a11y'],
    },
    'color-shades-generator': {
      name: 'Generator nijansi boje',
      summary: 'Napravite ljestvicu nijansi od 50 do 950 iz bilo koje boje.',
      keywords: ['nijanse i tonovi', 'tailwind boje', 'ljestvica boja'],
    },
    'random-color-generator': {
      name: 'Generator nasumičnih boja',
      summary: 'Generirajte ugodne nasumične boje.',
      keywords: ['nasumični hex', 'slučajna boja', 'nasumična boja'],
    },
    'box-shadow-generator': {
      name: 'CSS generator sjene',
      summary: 'Izradite slojevite, glatke sjene i kopirajte CSS.',
      keywords: ['css sjena', 'drop shadow', 'slojevita sjena', 'box shadow'],
    },
    'glassmorphism-generator': {
      name: 'Glassmorphism CSS generator',
      summary: 'Izradite efekte matiranog stakla uz zamućenje pozadine.',
      keywords: ['matirano staklo', 'backdrop filter', 'stakleno sučelje'],
    },
    'px-to-rem': {
      name: 'PX u REM',
      summary: 'Pretvorite piksele u rem i rem u piksele.',
      keywords: ['rem u px', 'css jedinice', 'em'],
    },
    'type-scale-calculator': {
      name: 'Kalkulator tipografske ljestvice',
      summary: 'Generirajte modularnu ljestvicu veličina fonta iz osnovne veličine i omjera.',
      keywords: ['ljestvica veličina fonta', 'modularna ljestvica', 'tipografija'],
    },
    // QR & Generators
    'qr-code-generator': {
      name: 'QR kod generator',
      summary: 'Napravite QR kodove za poveznice, tekst, Wi-Fi, kontakte i više. Preuzmite kao SVG.',
      keywords: ['qr kod', 'izradi qr', 'qr generator', 'besplatni qr kod'],
    },
    'url-qr-code': {
      name: 'QR kod za URL',
      summary: 'Pretvorite bilo koju web adresu u QR kod.',
      keywords: ['qr kod poveznice', 'qr za web stranicu', 'qr za link'],
    },
    'wifi-qr-code': {
      name: 'QR kod za Wi-Fi',
      summary: 'Omogućite gostima da se spoje na vaš Wi-Fi skeniranjem QR koda.',
      keywords: ['wifi qr', 'qr za bežičnu mrežu', 'qr za mrežu'],
    },
    'vcard-qr-code': {
      name: 'QR kod za vizitku (vCard)',
      summary: 'Podijelite svoje kontaktne podatke QR kodom.',
      keywords: ['qr za kontakt', 'qr vizitka', 'vcard qr'],
    },
    'email-qr-code': {
      name: 'QR kod za e-poštu',
      summary: 'Napravite QR kod koji otvara spremnu e-poruku za slanje.',
      keywords: ['mailto qr', 'qr za e-poštu', 'qr email'],
    },
    'sms-qr-code': {
      name: 'QR kod za SMS',
      summary: 'Napravite QR kod koji otvara tekstualnu poruku.',
      keywords: ['qr za sms', 'qr za poruku', 'sms qr'],
    },
    'qr-code-scanner': {
      name: 'QR skener',
      summary: 'Skenirajte QR kod kamerom ili sa slike.',
      keywords: ['qr čitač', 'skeniraj qr', 'čitaj qr kod'],
    },
    'invoice-generator': {
      name: 'Izrada računa',
      summary: 'Izradite specificirani račun s porezom i popustima, spremljen samo na vašem uređaju.',
      keywords: ['izrada računa', 'besplatni račun', 'fakturiranje', 'račun online', 'predložak računa'],
    },
    'receipt-generator': {
      name: 'Izrada potvrde o plaćanju',
      summary: 'Napravite jednostavnu potvrdu o plaćanju.',
      keywords: ['izrada potvrde', 'potvrda o uplati', 'generator potvrda'],
    },
    'wheel-spinner': {
      name: 'Kolo sreće',
      summary: 'Zavrtite kolo imena ili opcija i dobijte poštenog nasumičnog pobjednika.',
      keywords: ['nasumično kolo', 'zavrti kolo', 'odabir imena', 'kolo sreće online'],
    },
    'random-name-picker': {
      name: 'Nasumični odabir imena',
      summary: 'Nasumično odaberite jedno ili više imena s popisa.',
      keywords: ['nasumični odabir', 'tombola', 'nagradna igra', 'izvlačenje'],
    },
    'random-number-generator': {
      name: 'Generator nasumičnih brojeva',
      summary: 'Nasumični brojevi u bilo kojem rasponu, s ponavljanjem ili bez.',
      keywords: ['rng', 'nasumični cijeli broj', 'slučajni broj', 'brojevi za loto'],
    },
    'dice-roller': {
      name: 'Bacanje kocke',
      summary: 'Bacite d6, d20 ili bilo koje kocke poput 3d8+2.',
      keywords: ['baci kocku', 'd20', 'kocke za dnd', 'kockica online'],
    },
    'coin-flip': {
      name: 'Bacanje novčića',
      summary: 'Bacite pošten novčić jednom ili više puta.',
      keywords: ['glava ili pismo', 'baci novčić', 'pismo glava'],
    },
    'team-generator': {
      name: 'Nasumični raspored u timove',
      summary: 'Podijelite popis imena u poštene nasumične timove.',
      keywords: ['odabir timova', 'izrada grupa', 'nasumične grupe', 'podijeli u timove'],
    },
    'utm-link-builder': {
      name: 'UTM generator poveznica',
      summary: 'Dodajte UTM parametre praćenja bilo kojoj poveznici.',
      keywords: ['utm generator', 'url kampanje', 'poveznica za praćenje'],
    },
    'tracking-link-cleaner': {
      name: 'Čistač poveznica za praćenje',
      summary: 'Uklonite utm_, fbclid i gclid praćenje iz poveznica.',
      keywords: ['ukloni utm', 'očisti url', 'ukloni praćenje'],
    },
    'calendar-event-generator': {
      name: 'Generator događaja (ICS)',
      summary: 'Izradite .ics datoteku koja dodaje događaj u bilo koji kalendar.',
      keywords: ['ics datoteka', 'dodaj u kalendar', 'icalendar'],
    },
    'barcode-generator': {
      name: 'Generator barkoda',
      summary: 'Napravite barkodove Code 128, EAN i UPC.',
      keywords: ['ean', 'upc', 'code128', 'barkod', 'crtični kod'],
    },
    'signature-maker': {
      name: 'Izrada potpisa',
      summary: 'Nacrtajte ili upišite potpis i preuzmite prozirni PNG.',
      keywords: ['e-potpis', 'generator potpisa', 'napravi potpis'],
    },
    // Privacy & Security
    'password-generator': {
      name: 'Generator lozinki',
      summary: 'Izradite jake nasumične lozinke sigurnim generatorom slučajnih brojeva u pregledniku.',
      keywords: ['nasumična lozinka', 'jaka lozinka', 'sigurna lozinka', 'generator zaporki'],
    },
    'password-strength-checker': {
      name: 'Provjera jačine lozinke',
      summary: 'Saznajte koliko bi dugo lozinka izdržala, bez slanja igdje.',
      keywords: ['provjera lozinke', 'test lozinke', 'zxcvbn', 'koliko je jaka lozinka'],
    },
    'passphrase-generator': {
      name: 'Generator zaporki',
      summary: 'Izradite lako pamtljive zaporke od nasumičnih riječi.',
      keywords: ['diceware', 'lozinka od riječi', 'lozinka koju je lako zapamtiti', 'fraza lozinka'],
    },
    'api-key-generator': {
      name: 'Generator API ključeva i tajni',
      summary: 'Generirajte nasumične tokene u hex, Base64 ili alfanumeričkom obliku.',
      keywords: ['generator tokena', 'tajni ključ', 'nasumični hex', 'api token'],
    },
    'text-encryptor': {
      name: 'Šifriranje i dešifriranje teksta',
      summary: 'Šifrirajte poruku lozinkom pomoću AES-256. Ništa se ne šalje na internet.',
      keywords: ['aes šifriranje', 'šifriraj tekst', 'dešifriraj tekst', 'sigurna poruka'],
    },
    'file-encryptor': {
      name: 'Šifriranje i dešifriranje datoteka',
      summary: 'Zaključajte bilo koju datoteku lozinkom pomoću AES-256, izravno u pregledniku.',
      keywords: ['šifriraj datoteku', 'zaštiti datoteku lozinkom', 'dešifriraj datoteku'],
    },
    'metadata-cleaner': {
      name: 'Čistač metapodataka',
      summary: 'Uklonite skrivene metapodatke iz slika, PDF-ova i Office datoteka.',
      keywords: ['ukloni metapodatke', 'očisti datoteku', 'obriši metapodatke'],
    },
    'browser-privacy-check': {
      name: 'Provjera privatnosti preglednika',
      summary: 'Pogledajte što vaš preglednik otkriva o vama.',
      keywords: ['koji je moj preglednik', 'otisak preglednika', 'što preglednik otkriva'],
    },
    'network-proof-badge': {
      name: 'Mrežni dokaz',
      summary: 'Dokaz uživo da se ništa ne učitava na internet dok koristite alat.',
      keywords: ['bez učitavanja', 'dokaz privatnosti', 'mrežni promet'],
    },
    // Time & Focus
    'pomodoro-timer': {
      name: 'Pomodoro mjerač vremena',
      summary: 'Ciklusi fokusa i pauze sa zvukom na kraju svakog, u pregledniku.',
      keywords: ['pomodoro tehnika', 'mjerač vremena za učenje', 'mjerač fokusa', 'mjerač 25 minuta'],
    },
    'countdown-timer': {
      name: 'Odbrojavanje',
      summary: 'Odbrojavajte do datuma i podijelite poveznicu s nazivom događaja.',
      keywords: [
        'odbrojavanje do datuma',
        'koliko dana do',
        'odbrojavanje do događaja',
        'odbrojavanje do božića',
      ],
    },
    'online-timer': {
      name: 'Online mjerač vremena',
      summary: 'Postavite mjerač na minute ili sate, uz pauzu i alarm.',
      keywords: ['mjerač vremena', 'kuhinjski mjerač', 'budilica', 'postavi mjerač'],
    },
    'world-clock': {
      name: 'Svjetski sat',
      summary: 'Pogledajte vrijeme u bilo kojem gradu odjednom, jedno uz drugo.',
      keywords: ['vrijeme u gradovima', 'trenutno vrijeme u svijetu', 'sat'],
    },
    'time-zone-converter': {
      name: 'Pretvarač vremenskih zona',
      summary: 'Pretvorite vrijeme iz jedne zone u drugu, uz ljetno računanje vremena.',
      keywords: ['pretvarač vremenske zone', 'pretvori vrijeme', 'razlika u vremenu', 'gmt pretvarač'],
    },
    'meeting-planner': {
      name: 'Planer sastanaka',
      summary: 'Pronađite sate koji odgovaraju svima u različitim vremenskim zonama.',
      keywords: ['najbolje vrijeme za sastanak', 'preklapanje sati', 'raspored među vremenskim zonama'],
    },
    stopwatch: {
      name: 'Štoperica',
      summary: 'Štoperica s krugovima koja nastavlja brojati u pozadini.',
      keywords: ['mjerač krugova', 'online štoperica', 'štoperica s krugovima'],
    },
    'scratchpad-notes': {
      name: 'Brze bilješke',
      summary: 'Zapisujte bilješke koje se spremaju dok tipkate, uz markdown. Ne napuštaju vaš uređaj.',
      keywords: ['blok za bilješke', 'online bilješke', 'brze bilješke', 'bilježnica'],
    },
    'todo-kanban-board': {
      name: 'Popis zadataka i Kanban ploča',
      summary: 'Premještajte zadatke po stupcima na ploči koja ostaje na vašem uređaju.',
      keywords: ['kanban', 'ploča zadataka', 'popis zadataka', 'alternativa trellu'],
    },
    'ambient-sounds': {
      name: 'Zvukovi za fokus',
      summary: 'Kiša, šum i binauralni ritmovi koji pomažu pri koncentraciji.',
      keywords: ['bijeli šum', 'zvuk kiše', 'glazba za fokus', 'binauralni ritmovi'],
    },
  },
}
