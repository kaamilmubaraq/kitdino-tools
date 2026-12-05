import type { RegistryTranslation } from './types'

export const ne: RegistryTranslation = {
  categories: {
    pdf: { name: 'PDF', blurb: 'PDF जोड्नुहोस्, छुट्याउनुहोस्, कम्प्रेस गर्नुहोस् र हस्ताक्षर गर्नुहोस्' },
    image: { name: 'तस्बिर', blurb: 'फोटो रूपान्तरण, कम्प्रेस, आकार परिवर्तन र सफा गर्नुहोस्' },
    media: { name: 'भिडियो र अडियो', blurb: 'भिडियो र आवाज ट्रिम, रूपान्तरण र कम्प्रेस गर्नुहोस्' },
    convert: { name: 'रूपान्तरण र आर्काइभ', blurb: 'फर्म्याट बदल्नुहोस् र फाइल जिप वा अनजिप गर्नुहोस्' },
    writing: { name: 'लेखन', blurb: 'पाठ गन्नुहोस्, तुलना गर्नुहोस्, ढाँचा मिलाउनुहोस् र सन्दर्भ हाल्नुहोस्' },
    latex: { name: 'LaTeX', blurb: 'ब्राउजरमै LaTeX लेख्नुहोस्, कम्पाइल गर्नुहोस् र पूर्वावलोकन हेर्नुहोस्' },
    study: { name: 'अध्ययन', blurb: 'ग्रेड, फ्ल्यासकार्ड र पढाइका सहयोगी' },
    calc: { name: 'क्याल्कुलेटर', blurb: 'गणित, एकाइ, प्रतिशत र मिति' },
    dev: { name: 'डेभ र डाटा', blurb: 'JSON, इन्कोडर, ह्यास र अरू धेरै' },
    color: { name: 'रङ र डिजाइन', blurb: 'रङ छान्नुहोस्, बदल्नुहोस् र जाँच्नुहोस्' },
    generate: { name: 'QR र जेनेरेटर', blurb: 'QR कोड, इनभ्वाइस र अनियमित छनोटकर्ता' },
    privacy: { name: 'गोपनीयता र सुरक्षा', blurb: 'पासवर्ड र निजी फाइल' },
    time: { name: 'समय र ध्यान', blurb: 'टाइमर, समय क्षेत्र र नोट' },
  },
  tools: {
    // PDF
    'merge-pdf': {
      name: 'PDF मर्ज',
      summary: 'धेरै PDF लाई जुनसुकै क्रममा एउटै फाइलमा जोड्नुहोस्।',
      keywords: ['pdf जोड्ने', 'pdf एकै ठाउँमा', 'merge pdf', 'pdf मर्ज गर्ने', 'combine pdf'],
    },
    'split-pdf': {
      name: 'PDF स्प्लिट',
      summary: 'PDF लाई पृष्ठ दायरा, प्रत्येक N पृष्ठ वा हरेक पृष्ठको एउटा फाइल गरी काट्नुहोस्।',
      keywords: ['pdf छुट्याउने', 'pdf काट्ने', 'split pdf', 'pdf पृष्ठ अलग गर्ने', 'pdf divide'],
    },
    'organize-pdf': {
      name: 'PDF व्यवस्थित गर्नुहोस्',
      summary: 'पृष्ठ ग्रिडमा पृष्ठ मिलाउनुहोस्, घुमाउनुहोस्, मेट्नुहोस् र नक्कल गर्नुहोस्।',
      keywords: ['pdf पृष्ठ मिलाउने', 'organize pdf', 'pdf पृष्ठ क्रम', 'पृष्ठ नक्कल', 'rearrange pdf'],
    },
    'reorder-pdf-pages': {
      name: 'PDF पृष्ठ क्रम मिलाउनुहोस्',
      summary: 'PDF का पृष्ठ तानेर नयाँ क्रममा मिलाउनुहोस्।',
      keywords: ['pdf पृष्ठ सार्ने', 'reorder pdf pages', 'पृष्ठ क्रम बदल्ने', 'rearrange pages'],
    },
    'rotate-pdf': {
      name: 'PDF घुमाउनुहोस्',
      summary: 'PDF का सबै वा केही पृष्ठ 90, 180 वा 270 डिग्री घुमाउनुहोस्।',
      keywords: ['pdf घुमाउने', 'rotate pdf', 'pdf पल्टाउने', 'उल्टो pdf सच्याउने'],
    },
    'delete-pdf-pages': {
      name: 'PDF पृष्ठ मेट्नुहोस्',
      summary: 'PDF बाट नचाहिने पृष्ठ हटाउनुहोस्।',
      keywords: ['pdf पृष्ठ हटाउने', 'delete pdf pages', 'pdf page remove', 'पृष्ठ मेट्ने'],
    },
    'extract-pdf-pages': {
      name: 'PDF पृष्ठ झिक्नुहोस्',
      summary: 'छानेका पृष्ठ मात्र नयाँ PDF का रूपमा सुरक्षित गर्नुहोस्।',
      keywords: ['pdf पृष्ठ झिक्ने', 'extract pdf pages', 'pdf पृष्ठ छान्ने', 'pdf बाट पृष्ठ निकाल्ने'],
    },
    'add-page-numbers-to-pdf': {
      name: 'PDF मा पृष्ठ नम्बर हाल्नुहोस्',
      summary: 'PDF पृष्ठमा 3 / 10, i, ii, iii वा A, B, C जस्ता नम्बर जहाँ चाहियो त्यहीँ हाल्नुहोस्।',
      keywords: [
        'pdf page number',
        'pdf मा पृष्ठ नम्बर',
        'add page numbers to pdf',
        'पेज नम्बर हाल्ने',
        'pdf footer',
      ],
    },
    'watermark-pdf': {
      name: 'PDF वाटरमार्क',
      summary: 'PDF पृष्ठमा पाठ वा लोगो ठप्पा लगाउनुहोस्: एक पटक वा दोहोर्‍याएर, पारदर्शिता र कोणसहित।',
      keywords: ['pdf watermark', 'pdf मा लोगो हाल्ने', 'watermark pdf', 'pdf मा नाम लेख्ने', 'pdf stamp'],
    },
    'reverse-pdf-pages': {
      name: 'PDF पृष्ठ उल्टो पार्नुहोस्',
      summary: 'PDF को पृष्ठ क्रम उल्टाउनुहोस् ताकि अन्तिम पृष्ठ पहिलो होस्।',
      keywords: ['pdf उल्टो', 'reverse pdf', 'पृष्ठ उल्टाउने', 'pdf पछाडिबाट'],
    },
    'n-up-pdf': {
      name: 'PDF N-Up (एक पानामा धेरै पृष्ठ)',
      summary: 'कागज जोगाउन 2, 4, 6 वा 9 PDF पृष्ठ एउटै पानामा छाप्नुहोस्।',
      keywords: [
        'एउटै पानामा धेरै पृष्ठ',
        'pdf n up',
        '2 up pdf',
        'print multiple pages per sheet',
        'pdf कागज बचत',
      ],
    },
    'pdf-to-booklet': {
      name: 'PDF बाट पुस्तिका',
      summary: 'दुवैतिर छापिएको कागज पुस्तिकाझैँ पट्याउन मिल्ने गरी पृष्ठ मिलाउनुहोस्।',
      keywords: ['pdf booklet', 'पुस्तिका छाप्ने', 'booklet print', 'pdf पट्याउने'],
    },
    'flatten-pdf': {
      name: 'PDF फ्ल्याटेन',
      summary: 'फारमका खाली ठाउँलाई साधारण पृष्ठ सामग्री बनाउनुहोस् ताकि कसैले सम्पादन गर्न नसकोस्।',
      keywords: ['flatten pdf', 'pdf फर्म लक गर्ने', 'pdf form फ्ल्याट', 'fillable pdf हटाउने'],
    },
    'split-pdf-odd-even': {
      name: 'PDF बिजोर र जोर पृष्ठमा छुट्याउनुहोस्',
      summary: 'PDF का बिजोर पृष्ठ र जोर पृष्ठलाई दुई फाइलमा सुरक्षित गर्नुहोस्।',
      keywords: ['pdf बिजोर जोर पृष्ठ', 'odd even pdf', 'split odd even pages', 'duplex printing pdf'],
    },
    'bates-numbering-pdf': {
      name: 'PDF मा बेट्स नम्बरिङ',
      summary: 'हरेक पृष्ठमा DOC-000123 जस्तो क्रमिक कागजात नम्बर लगाउनुहोस्।',
      keywords: ['bates numbering', 'bates stamp pdf', 'कागजात नम्बर', 'pdf कानुनी नम्बर'],
    },
    'image-to-pdf': {
      name: 'तस्बिरबाट PDF',
      summary: 'JPG, PNG र WebP तस्बिरलाई एउटै PDF बनाउनुहोस्।',
      keywords: ['image to pdf', 'फोटो pdf', 'तस्बिर pdf बनाउने', 'photo to pdf', 'फोटोलाई pdf मा बदल्ने'],
    },
    'jpg-to-pdf': {
      name: 'JPG बाट PDF',
      summary: 'JPG फोटोलाई पृष्ठ आकार र मार्जिनसहित PDF बनाउनुहोस्।',
      keywords: ['jpg to pdf', 'jpeg to pdf', 'फोटो pdf', 'jpg pdf बनाउने'],
    },
    'png-to-pdf': {
      name: 'PNG बाट PDF',
      summary: 'PNG तस्बिरलाई पृष्ठ आकार र मार्जिनसहित PDF बनाउनुहोस्।',
      keywords: ['png to pdf', 'screenshot to pdf', 'png pdf बनाउने'],
    },
    'pdf-to-jpg': {
      name: 'PDF बाट JPG',
      summary: 'PDF को हरेक पृष्ठलाई JPG तस्बिरका रूपमा ZIP मा सुरक्षित गर्नुहोस्।',
      keywords: ['pdf to jpg', 'pdf to jpeg', 'pdf बाट फोटो', 'pdf लाई फोटो बनाउने'],
    },
    'pdf-to-png': {
      name: 'PDF बाट PNG',
      summary: 'PDF को हरेक पृष्ठलाई स्पष्ट PNG तस्बिरका रूपमा ZIP मा सुरक्षित गर्नुहोस्।',
      keywords: ['pdf to png', 'pdf to image', 'pdf स्क्रिनसट', 'pdf बाट तस्बिर'],
    },
    'pdf-to-webp': {
      name: 'PDF बाट WebP',
      summary: 'PDF को हरेक पृष्ठलाई सानो WebP तस्बिरका रूपमा ZIP मा सुरक्षित गर्नुहोस्।',
      keywords: ['pdf to webp', 'pdf to image', 'pdf बाट तस्बिर', 'convert pdf to webp'],
    },
    'unlock-pdf': {
      name: 'PDF अनलक',
      summary: 'PDF को पासवर्ड वा छाप्न र कपी गर्न नदिने रोक हटाउनुहोस्।',
      keywords: ['pdf पासवर्ड हटाउने', 'unlock pdf', 'pdf password remove', 'pdf खोल्ने', 'protected pdf खोल्ने'],
    },
    'protect-pdf': {
      name: 'PDF पासवर्ड लगाउनुहोस्',
      summary: 'AES-256 इन्क्रिप्सनले PDF मा पासवर्ड लगाउनुहोस्।',
      keywords: ['pdf पासवर्ड', 'protect pdf', 'pdf लक', 'pdf encrypt', 'pdf password लगाउने'],
    },
    'compress-pdf': {
      name: 'PDF कम्प्रेस',
      summary: 'PDF सानो बनाउनुहोस्: गुणस्तर नघटाई, फोटो बढी घटाएर वा तोकिएको आकारसम्म।',
      keywords: ['pdf कम्प्रेस', 'compress pdf', 'pdf साइज घटाउने', 'pdf सानो बनाउने', 'reduce pdf size'],
    },
    'compress-pdf-to-1mb': {
      name: 'PDF 1 MB मा कम्प्रेस',
      summary: 'फारम र अपलोडका लागि PDF लाई 1 MB भन्दा सानो बनाउनुहोस्।',
      keywords: ['pdf 1mb', 'pdf under 1mb', 'reduce pdf to 1 mb', 'pdf 1 mb मुनि'],
    },
    'compress-pdf-to-200kb': {
      name: 'PDF 200 KB मा कम्प्रेस',
      summary: 'कडा अपलोड सीमाका लागि PDF लाई 200 KB भन्दा सानो बनाउनुहोस्।',
      keywords: ['pdf 200kb', 'pdf under 200kb', 'reduce pdf to 200 kb', 'pdf 200 kb मुनि'],
    },
    'pdf-to-text': {
      name: 'PDF बाट पाठ',
      summary: 'PDF भित्रको छान्न मिल्ने पाठ पृष्ठ-पृष्ठ गरी कपी गर्नुहोस्।',
      keywords: ['pdf to text', 'pdf to txt', 'pdf बाट लेख निकाल्ने', 'pdf text कपी'],
    },
    'sign-pdf': {
      name: 'PDF मा हस्ताक्षर',
      summary: 'आफ्नो हस्ताक्षर कोर्नुहोस् वा अपलोड गरी PDF पृष्ठमा राख्नुहोस्।',
      keywords: ['pdf मा सही गर्ने', 'sign pdf', 'pdf signature', 'esign', 'pdf मा हस्ताक्षर'],
    },
    'edit-pdf-metadata': {
      name: 'PDF मेटाडाटा सम्पादन',
      summary: 'PDF को शीर्षक, लेखक र विषय हेर्नुहोस् र बदल्नुहोस्।',
      keywords: ['pdf metadata', 'pdf properties', 'pdf लेखक बदल्ने', 'pdf शीर्षक बदल्ने'],
    },
    'remove-pdf-metadata': {
      name: 'PDF मेटाडाटा हटाउनुहोस्',
      summary: 'PDF साझा गर्नुअघि लेखक, सफ्टवेयर र मितिको जानकारी मेटाउनुहोस्।',
      keywords: ['pdf metadata हटाउने', 'remove pdf metadata', 'pdf गोपनीयता', 'clean pdf metadata'],
    },
    'pdf-page-counter': {
      name: 'PDF पृष्ठ गणक',
      summary: 'PDF मा कति पृष्ठ छन् गन्नुहोस् र पृष्ठको आकार हेर्नुहोस्।',
      keywords: ['pdf page count', 'pdf मा कति पेज', 'pdf पृष्ठ गन्ने', 'pdf info'],
    },
    'pdf-to-word': {
      name: 'PDF बाट Word',
      summary: 'PDF लाई सम्पादन गर्न मिल्ने Word कागजात बनाउनुहोस् (पाठ र सामान्य ढाँचा)।',
      keywords: ['pdf to word', 'pdf to docx', 'pdf वर्डमा बदल्ने', 'editable pdf', 'pdf लाई word बनाउने'],
    },
    'word-to-pdf': {
      name: 'Word बाट PDF',
      summary: 'Word कागजातलाई शीर्षक, सूची, तालिका र तस्बिरसहित PDF बनाउनुहोस्।',
      keywords: ['word to pdf', 'docx to pdf', 'doc to pdf', 'वर्ड pdf बनाउने', 'word लाई pdf मा बदल्ने'],
    },
    'document-scanner': {
      name: 'कागजात स्क्यानर',
      summary: 'क्यामेराले कागज स्क्यान गर्नुहोस्: पृष्ठ सोझ्याउनुहोस्, सफा गर्नुहोस् र एउटै PDF बनाउनुहोस्।',
      keywords: [
        'document scanner',
        'scan to pdf',
        'फोनले स्क्यान',
        'कागज स्क्यान',
        'camera scanner',
        'scan receipt',
      ],
    },
    'ocr-pdf': {
      name: 'PDF OCR',
      summary: 'स्क्यान गरिएको PDF मा खोज्न र कपी गर्न मिल्ने बनाउनुहोस्। तपाईंको उपकरणमै 17 भाषा पढ्छ।',
      keywords: [
        'ocr pdf',
        'searchable pdf',
        'scanned pdf',
        'स्क्यान pdf बाट पाठ',
        'image to text',
        'pdf ocr nepali',
      ],
    },
    'pdf-editor': {
      name: 'PDF सम्पादक',
      summary: 'PDF का शब्द सम्पादन गर्नुहोस्, चिन्ह लगाउनुहोस्, सही गर्नुहोस्, गोप्य भाग कालो पार्नुहोस् र पृष्ठ मिलाउनुहोस्।',
      keywords: ['edit pdf', 'pdf editor', 'pdf सम्पादन', 'pdf मा लेख्ने', 'pdf मा हाइलाइट', 'annotate pdf'],
    },
    'crop-pdf': {
      name: 'PDF क्रप',
      summary: 'PDF पृष्ठका किनारा छाँट्नुहोस्।',
      keywords: ['crop pdf', 'pdf काट्ने', 'pdf margin हटाउने', 'pdf क्रप गर्ने'],
    },
    'redact-pdf': {
      name: 'PDF रिड्याक्ट',
      summary: 'PDF मा गोप्य पाठ र भागलाई सधैँका लागि कालो पार्नुहोस्।',
      keywords: ['redact pdf', 'pdf मा कालो लगाउने', 'pdf पाठ लुकाउने', 'censor pdf'],
    },
    'compare-pdfs': {
      name: 'PDF तुलना',
      summary: 'PDF का दुई संस्करणबीच शब्द र पृष्ठका फरक भेट्नुहोस्।',
      keywords: ['compare pdf', 'pdf तुलना', 'pdf diff', 'दुई pdf फरक', 'pdf difference'],
    },
    // Image
    'image-converter': {
      name: 'तस्बिर कन्भर्टर',
      summary: 'JPG, PNG, WebP, AVIF, BMP र ICO बीच रूपान्तरण गर्नुहोस्। केही अपलोड हुँदैन।',
      keywords: ['image converter', 'फोटो कन्भर्ट', 'convert image', 'फर्म्याट बदल्ने', 'photo converter'],
    },
    'heic-to-jpg': {
      name: 'HEIC बाट JPG',
      summary: 'आइफोनका HEIC फोटोलाई जहाँ पनि खुल्ने JPG बनाउनुहोस्।',
      keywords: ['heic to jpg', 'heic to jpeg', 'iphone फोटो', 'heic कन्भर्ट', 'heic jpg बनाउने'],
    },
    'heic-to-png': {
      name: 'HEIC बाट PNG',
      summary: 'आइफोनका HEIC फोटोलाई गुणस्तर नघट्ने PNG मा बदल्नुहोस्।',
      keywords: ['heic to png', 'heif to png', 'iphone फोटो', 'heic png बनाउने'],
    },
    'png-to-jpg': {
      name: 'PNG बाट JPG',
      summary: 'PNG लाई सानो JPG मा बदल्नुहोस्, पारदर्शी ठाउँमा पृष्ठभूमि राखेर।',
      keywords: ['png to jpg', 'png to jpeg', 'png jpg बनाउने', 'convert png'],
    },
    'jpg-to-png': {
      name: 'JPG बाट PNG',
      summary: 'JPG फोटोलाई गुणस्तर नघट्ने PNG मा बदल्नुहोस्।',
      keywords: ['jpg to png', 'jpeg to png', 'jpg png बनाउने', 'convert jpg'],
    },
    'webp-to-jpg': {
      name: 'WebP बाट JPG',
      summary: 'WebP तस्बिरलाई सबै एपमा चल्ने JPG मा बदल्नुहोस्।',
      keywords: ['webp to jpg', 'webp to jpeg', 'webp jpg बनाउने', 'convert webp'],
    },
    'webp-to-png': {
      name: 'WebP बाट PNG',
      summary: 'WebP तस्बिरलाई पारदर्शिता जोगाएर PNG मा बदल्नुहोस्।',
      keywords: ['webp to png', 'webp png बनाउने', 'convert webp'],
    },
    'png-to-webp': {
      name: 'PNG बाट WebP',
      summary: 'PNG फाइललाई पारदर्शिता जोगाएर WebP बनाई धेरै सानो पार्नुहोस्।',
      keywords: ['png to webp', 'png webp बनाउने', 'convert png', 'png सानो बनाउने'],
    },
    'jpg-to-webp': {
      name: 'JPG बाट WebP',
      summary: 'JPG फोटोलाई सानो WebP फाइलमा बदल्नुहोस्।',
      keywords: ['jpg to webp', 'jpeg to webp', 'jpg webp बनाउने', 'convert jpg'],
    },
    'avif-to-jpg': {
      name: 'AVIF बाट JPG',
      summary: 'AVIF तस्बिरलाई जहाँ पनि खुल्ने JPG मा बदल्नुहोस्।',
      keywords: ['avif to jpg', 'avif to jpeg', 'avif jpg बनाउने', 'convert avif'],
    },
    'avif-to-png': {
      name: 'AVIF बाट PNG',
      summary: 'AVIF तस्बिरलाई PNG मा बदल्नुहोस्।',
      keywords: ['avif to png', 'avif png बनाउने', 'convert avif'],
    },
    'jpg-to-avif': {
      name: 'JPG बाट AVIF',
      summary: 'वेबको सबैभन्दा सानो तस्बिर फर्म्याट AVIF ले फोटो सानो पार्नुहोस्।',
      keywords: ['jpg to avif', 'png to avif', 'convert to avif', 'avif बनाउने'],
    },
    'gif-to-png': {
      name: 'GIF बाट PNG',
      summary: 'GIF को पहिलो फ्रेम PNG का रूपमा सुरक्षित गर्नुहोस्।',
      keywords: ['gif to png', 'gif to jpg', 'gif फ्रेम', 'gif बाट फोटो'],
    },
    'bmp-to-png': {
      name: 'BMP बाट PNG',
      summary: 'पुराना BMP तस्बिरलाई सानो PNG मा बदल्नुहोस्।',
      keywords: ['bmp to png', 'bmp to jpg', 'bitmap to png', 'bmp फोटो बदल्ने'],
    },
    'image-to-bmp': {
      name: 'तस्बिरबाट BMP',
      summary: 'जुनसुकै तस्बिरलाई 24-बिट BMP फाइल बनाउनुहोस्।',
      keywords: ['png to bmp', 'jpg to bmp', 'image to bmp', 'bmp बनाउने'],
    },
    'image-to-ico': {
      name: 'तस्बिरबाट ICO',
      summary: 'जुनसुकै तस्बिरबाट Windows वा ब्राउजरको आइकन (ICO) बनाउनुहोस्।',
      keywords: ['png to ico', 'jpg to ico', 'icon maker', 'ico बनाउने', 'आइकन बनाउने'],
    },
    'compress-image': {
      name: 'तस्बिर कम्प्रेस',
      summary: 'JPG, PNG, WebP र AVIF फाइल सानो पार्नुहोस् र अघि र पछिको आकार हेर्नुहोस्।',
      keywords: [
        'image compressor',
        'फोटो कम्प्रेस',
        'फोटोको साइज घटाउने',
        'compress image',
        'reduce image size',
      ],
    },
    'batch-compress-images': {
      name: 'धेरै तस्बिर एकैचोटि कम्प्रेस',
      summary: 'धेरै फोटो एकैचोटि सानो पार्नुहोस् र ZIP मा सँगै डाउनलोड गर्नुहोस्।',
      keywords: ['bulk image compressor', 'धेरै फोटो कम्प्रेस', 'compress multiple images', 'batch compress'],
    },
    'compress-jpg': {
      name: 'JPG कम्प्रेस',
      summary: 'MozJPEG ले JPG फोटो सानो पार्नुहोस्, स्पष्टता नबिगारी।',
      keywords: ['compress jpg', 'compress jpeg', 'jpg साइज घटाउने', 'reduce jpg size'],
    },
    'compress-png': {
      name: 'PNG कम्प्रेस',
      summary: 'गुणस्तर नघटाउने PNG अप्टिमाइजर: सानो फाइल, उही पिक्सेल।',
      keywords: ['compress png', 'png साइज घटाउने', 'optimize png', 'reduce png size'],
    },
    'compress-webp': {
      name: 'WebP कम्प्रेस',
      summary: 'WebP तस्बिर सानो पार्नुहोस् र आकार तुलना गर्नुहोस्।',
      keywords: ['compress webp', 'webp साइज घटाउने', 'reduce webp size'],
    },
    'compress-image-to-100kb': {
      name: 'तस्बिर 100 KB मा कम्प्रेस',
      summary: 'फोटोलाई 100 KB भन्दा सानो पार्नुहोस्, अट्ने सबैभन्दा राम्रो गुणस्तरमा।',
      keywords: ['image 100kb', 'फोटो 100kb', 'reduce image to 100kb', 'image under 100kb', '100 kb मा फोटो'],
    },
    'compress-image-to-200kb': {
      name: 'तस्बिर 200 KB मा कम्प्रेस',
      summary: 'फोटोलाई 200 KB भन्दा सानो पार्नुहोस्, अट्ने सबैभन्दा राम्रो गुणस्तरमा।',
      keywords: ['image 200kb', 'फोटो 200kb', 'reduce image to 200kb', 'image under 200kb'],
    },
    'resize-image': {
      name: 'तस्बिर रिसाइज',
      summary: 'फोटोको आकार पिक्सेल, प्रतिशत वा प्रिसेटले बदल्नुहोस्, एउटा वा धेरै एकैचोटि।',
      keywords: ['resize image', 'image resizer', 'फोटो रिसाइज', 'फोटोको साइज बदल्ने', 'photo size change'],
    },
    'batch-resize-images': {
      name: 'धेरै तस्बिर एकैचोटि रिसाइज',
      summary: 'धेरै फोटोलाई एउटै आकारमा बदल्नुहोस् र ZIP मा डाउनलोड गर्नुहोस्।',
      keywords: ['bulk resize', 'batch resize images', 'धेरै फोटो रिसाइज', 'resize multiple images'],
    },
    'watermark-image': {
      name: 'तस्बिरमा वाटरमार्क',
      summary: 'फोटोमा पाठ वा लोगो थप्नुहोस्: कुनामा वा दोहोर्‍याएर, पारदर्शिता मिलाएर।',
      keywords: [
        'watermark image',
        'फोटोमा नाम लेख्ने',
        'फोटोमा लोगो हाल्ने',
        'add watermark to photo',
        'photo watermark',
      ],
    },
    'social-image-resizer': {
      name: 'सोसल मिडिया तस्बिर रिसाइजर',
      summary: 'एक क्लिकमा Instagram, Story, YouTube, X र LinkedIn का आकारमा बदल्नुहोस्।',
      keywords: [
        'instagram size',
        'youtube thumbnail size',
        'story size',
        'social media image resizer',
        'og image size',
      ],
    },
    'crop-image': {
      name: 'तस्बिर क्रप',
      summary: 'तस्बिरलाई जुनसुकै भाग वा 1:1, 4:5, 16:9 जस्ता अनुपातमा काट्नुहोस्।',
      keywords: ['crop image', 'फोटो क्रप', 'फोटो काट्ने', 'image cropper', 'aspect ratio'],
    },
    'passport-photo-maker': {
      name: 'राहदानी फोटो मेकर',
      summary: 'फोटोलाई राहदानी र भिसाका आकारमा काट्नुहोस्, छाप्न तयार।',
      keywords: ['passport photo', 'पासपोर्ट साइज फोटो', 'passport size photo', 'visa photo', 'id photo'],
    },
    'rotate-image': {
      name: 'तस्बिर घुमाउनुहोस्',
      summary: 'तस्बिरलाई 90 डिग्री वा जुनसुकै कोणमा घुमाउनुहोस्।',
      keywords: ['rotate image', 'फोटो घुमाउने', 'rotate photo', 'फोटो पल्टाउने'],
    },
    'flip-image': {
      name: 'तस्बिर पल्टाउनुहोस्',
      summary: 'तस्बिरलाई तेर्सो वा ठाडो दिशामा ऐनाझैँ पल्टाउनुहोस्।',
      keywords: ['flip image', 'mirror image', 'फोटो मिरर', 'flip photo'],
    },
    'exif-remover': {
      name: 'EXIF हटाउने',
      summary: 'फोटोबाट स्थान, क्यामेरा र अन्य लुकेको जानकारी हटाउनुहोस्, फेरि सेभ नगरी।',
      keywords: [
        'exif remover',
        'remove exif',
        'फोटोबाट लोकेसन हटाउने',
        'remove metadata',
        'remove gps from photo',
      ],
    },
    'exif-viewer': {
      name: 'EXIF हेर्ने',
      summary: 'फोटोमा लुकेको क्यामेरा, मिति, सेटिङ र GPS स्थान हेर्नुहोस्।',
      keywords: [
        'exif viewer',
        'photo metadata',
        'फोटो कहाँ खिचिएको',
        'image metadata',
        'gps location of photo',
      ],
    },
    'svg-to-png': {
      name: 'SVG बाट PNG',
      summary: 'SVG लाई जुनसुकै आकारमा पारदर्शिता सहित PNG बनाउनुहोस्।',
      keywords: ['svg to png', 'convert svg', 'svg बाट फोटो', 'svg png बनाउने'],
    },
    'svg-to-jpg': {
      name: 'SVG बाट JPG',
      summary: 'SVG लाई जुनसुकै आकारमा JPG बनाउनुहोस्।',
      keywords: ['svg to jpg', 'svg to jpeg', 'convert svg', 'svg jpg बनाउने'],
    },
    'favicon-generator': {
      name: 'फेभिकन जेनेरेटर',
      summary: 'एउटै तस्बिरबाट पूरा फेभिकन सेट बनाउनुहोस्: ICO, PNG, म्यानिफेस्ट र HTML।',
      keywords: ['favicon generator', 'favicon maker', 'png to favicon', 'favicon.ico', 'site icon'],
    },
    'remove-background': {
      name: 'ब्याकग्राउन्ड हटाउने',
      summary: 'उपकरणमै चल्ने AI ले फोटोको जुनसुकै पृष्ठभूमि हटाउनुहोस्। पारदर्शी PNG, नयाँ रङ वा धमिलो पृष्ठभूमि।',
      keywords: [
        'remove background',
        'background remover',
        'ब्याकग्राउन्ड हटाउने',
        'transparent background',
        'remove bg',
        'फोटोको background मेट्ने',
      ],
    },
    'image-to-text': {
      name: 'तस्बिरबाट पाठ (OCR)',
      summary: 'फोटो र स्क्रिनसटबाट पाठ कपी गर्नुहोस्, 17 भाषामा, उपकरणमै।',
      keywords: [
        'ocr',
        'image to text',
        'फोटोबाट लेख निकाल्ने',
        'photo to text',
        'text from image',
        'screenshot to text',
      ],
    },
    'image-upscaler': {
      name: 'तस्बिर अपस्केलर',
      summary: 'AI ले तस्बिरलाई 2x वा 4x ठूलो बनाउनुहोस्, उपकरणमै।',
      keywords: ['image upscaler', 'upscale image', 'फोटो ठूलो बनाउने', 'enhance photo', 'ai upscale'],
    },
    // Video & Audio
    'video-converter': {
      name: 'भिडियो कन्भर्टर',
      summary: 'ब्राउजरमै भिडियोलाई MP4, WebM, MOV वा MKV मा बदल्नुहोस्। केही अपलोड हुँदैन।',
      keywords: ['video converter', 'भिडियो कन्भर्ट', 'convert video', 'भिडियो फर्म्याट बदल्ने', 'mp4 converter'],
    },
    'mov-to-mp4': {
      name: 'MOV बाट MP4',
      summary: 'आइफोन र QuickTime का MOV भिडियोलाई जहाँ पनि चल्ने MP4 बनाउनुहोस्।',
      keywords: ['mov to mp4', 'convert mov', 'iphone video to mp4', 'mov mp4 बनाउने'],
    },
    'mp4-to-webm': {
      name: 'MP4 बाट WebM',
      summary: 'MP4 लाई वेबसाइटका लागि बनेको सानो भिडियो फर्म्याट WebM मा बदल्नुहोस्।',
      keywords: ['mp4 to webm', 'webm converter', 'convert mp4 to webm', 'webm बनाउने'],
    },
    'webm-to-mp4': {
      name: 'WebM बाट MP4',
      summary: 'WebM भिडियो र स्क्रिन रेकर्डिङलाई जुनसुकै प्लेयरमा चल्ने MP4 बनाउनुहोस्।',
      keywords: ['webm to mp4', 'webm converter', 'convert webm', 'webm mp4 बनाउने'],
    },
    'mkv-to-mp4': {
      name: 'MKV बाट MP4',
      summary: 'MKV भिडियोलाई MP4 बनाउनुहोस् ताकि फोन र टिभीमा चलोस्।',
      keywords: ['mkv to mp4', 'convert mkv', 'matroska to mp4', 'mkv mp4 बनाउने'],
    },
    'mute-video': {
      name: 'भिडियो म्युट',
      summary: 'भिडियोबाट आवाज हटाउनुहोस्, दृश्य जस्ताको तस्तै राखेर।',
      keywords: ['mute video', 'भिडियोको आवाज हटाउने', 'remove audio from video', 'video without sound'],
    },
    'extract-audio': {
      name: 'भिडियोबाट अडियो झिक्नुहोस्',
      summary: 'भिडियोको आवाज M4A, WAV वा OGG मा सुरक्षित गर्नुहोस्।',
      keywords: ['video to audio', 'mp4 to mp3', 'भिडियोबाट गीत निकाल्ने', 'extract audio', 'भिडियोबाट आवाज'],
    },
    'mp4-to-wav': {
      name: 'MP4 बाट WAV',
      summary: 'MP4 भिडियोको आवाज नकम्प्रेस गरिएको WAV फाइलमा सुरक्षित गर्नुहोस्।',
      keywords: ['mp4 to wav', 'video to wav', 'extract wav', 'mov to wav'],
    },
    'audio-converter': {
      name: 'अडियो कन्भर्टर',
      summary: 'आवाजलाई M4A, WAV, OGG र WebM अडियो बीच बदल्नुहोस्।',
      keywords: ['audio converter', 'अडियो कन्भर्ट', 'convert audio', 'wav converter', 'sound converter'],
    },
    'm4a-to-wav': {
      name: 'M4A बाट WAV',
      summary: 'M4A र AAC आवाजलाई सम्पादनका लागि WAV मा बदल्नुहोस्।',
      keywords: ['m4a to wav', 'convert m4a', 'aac to wav', 'm4a wav बनाउने'],
    },
    'wav-to-m4a': {
      name: 'WAV बाट M4A',
      summary: 'WAV रेकर्डिङलाई सानो M4A फाइलमा घटाउनुहोस्।',
      keywords: ['wav to m4a', 'convert wav', 'compress wav', 'wav to aac'],
    },
    'rotate-video': {
      name: 'भिडियो घुमाउनुहोस्',
      summary: 'भिडियोलाई 90, 180 वा 270 डिग्री घुमाउनुहोस् वा पल्टाउनुहोस्, ब्राउजरमै।',
      keywords: ['rotate video', 'भिडियो घुमाउने', 'flip video', 'fix sideways video', 'mirror video'],
    },
    'crop-video': {
      name: 'भिडियो क्रप',
      summary: 'सोसल पोस्टका लागि भिडियोलाई वर्गाकार, ठाडो 9:16, 16:9 वा 4:5 मा काट्नुहोस्।',
      keywords: ['crop video', 'भिडियो काट्ने', 'video cropper', 'square video', '9:16 video'],
    },
    'resize-video': {
      name: 'भिडियो रिसाइज',
      summary: 'फाइल सानो पार्न भिडियोलाई 1080p, 720p वा 480p मा घटाउनुहोस्।',
      keywords: ['resize video', 'भिडियो रिजोल्युसन बदल्ने', 'video resizer', '720p', '1080p'],
    },
    'change-video-speed': {
      name: 'भिडियोको गति बदल्नुहोस्',
      summary: 'भिडियो छिटो वा ढिलो बनाउनुहोस्, आधा गतिदेखि 4x सम्म।',
      keywords: [
        'video speed changer',
        'भिडियो छिटो बनाउने',
        'speed up video',
        'slow motion',
        'slow down video',
      ],
    },
    'normalize-audio': {
      name: 'अडियो नर्मलाइज',
      summary: 'आवाज वा भिडियोको आवाजको स्तर बराबर बनाउनुहोस् ताकि सबैभन्दा चर्को भाग पूर्ण स्तरभन्दा अलि तल रहोस्।',
      keywords: ['audio normalizer', 'normalize audio', 'आवाज बराबर बनाउने', 'loudness', 'peak normalize'],
    },
    'change-audio-volume': {
      name: 'अडियो भोल्युम बदल्नुहोस्',
      summary: 'आवाज वा भिडियो चर्को वा सानो बनाउनुहोस्, शून्यदेखि 300% सम्म।',
      keywords: ['volume booster', 'आवाज बढाउने', 'increase volume', 'make video louder', 'audio volume'],
    },
    'stereo-to-mono': {
      name: 'स्टेरियोबाट मोनो',
      summary: 'स्टेरियो आवाजलाई एउटै च्यानलमा मिसाउनुहोस्।',
      keywords: ['stereo to mono', 'mono audio', 'convert stereo to mono', 'merge channels'],
    },
    'compress-video': {
      name: 'भिडियो कम्प्रेस',
      summary: 'गुणस्तर प्रिसेटले भिडियोलाई धेरै सानो बनाउनुहोस्, ब्राउजरमै।',
      keywords: [
        'compress video',
        'video compressor',
        'भिडियो साइज घटाउने',
        'reduce video size',
        'भिडियो सानो बनाउने',
      ],
    },
    'compress-video-to-size': {
      name: 'तोकिएको आकारमा भिडियो कम्प्रेस',
      summary: '25 MB जस्तो फाइल आकार छान्नुहोस्, हामी भिडियोलाई त्यसभित्र अट्ने गरी घटाउँछौँ।',
      keywords: ['video to exact size', 'reduce video to mb', 'target size video', 'भिडियो mb मा घटाउने'],
    },
    'compress-video-to-10mb': {
      name: 'भिडियो 10 MB मा कम्प्रेस',
      summary: 'च्याट र फोरममा पठाउन मिल्ने गरी भिडियोलाई 10 MB भन्दा सानो बनाउनुहोस्।',
      keywords: ['video under 10mb', 'reduce video to 10mb', 'discord video size', 'video 10 mb'],
    },
    'compress-video-to-25mb': {
      name: 'भिडियो 25 MB मा कम्प्रेस',
      summary: 'इमेलमा अट्ने गरी भिडियोलाई 25 MB भन्दा सानो बनाउनुहोस्।',
      keywords: ['video under 25mb', 'reduce video to 25mb', 'email video size', 'gmail video'],
    },
    'trim-video': {
      name: 'भिडियो ट्रिम',
      summary: 'भिडियोको सुरु र अन्त्य काट्नुहोस्, सम्भव भए गुणस्तर नगुमाई।',
      keywords: ['trim video', 'video cutter', 'भिडियो काट्ने', 'cut video', 'video clip'],
    },
    'video-to-gif': {
      name: 'भिडियोबाट GIF',
      summary: 'क्लिपलाई चल्ने GIF बनाउनुहोस्। सुरु, अवधि, गति र आकार छान्नुहोस्।',
      keywords: ['video to gif', 'gif maker', 'gif बनाउने', 'convert video to gif', 'make gif'],
    },
    'mp4-to-gif': {
      name: 'MP4 बाट GIF',
      summary: 'MP4 भिडियोलाई ब्राउजरमै चल्ने GIF मा बदल्नुहोस्।',
      keywords: ['mp4 to gif', 'convert mp4 to gif', 'mp4 gif बनाउने', 'gif maker'],
    },
    'mov-to-gif': {
      name: 'MOV बाट GIF',
      summary: 'आइफोनको MOV क्लिपलाई चल्ने GIF बनाउनुहोस्।',
      keywords: ['mov to gif', 'convert mov to gif', 'iphone video to gif', 'mov gif बनाउने'],
    },
    'webm-to-gif': {
      name: 'WebM बाट GIF',
      summary: 'WebM भिडियो वा स्क्रिन रेकर्डिङलाई चल्ने GIF बनाउनुहोस्।',
      keywords: ['webm to gif', 'convert webm to gif', 'webm gif बनाउने'],
    },
    'video-to-images': {
      name: 'भिडियोबाट तस्बिर',
      summary: 'भिडियोका फ्रेम PNG, JPG वा WebP मा सुरक्षित गर्नुहोस्: एउटा, धेरै वा केही सेकेन्डमा एउटा।',
      keywords: ['video to jpg', 'video to png', 'extract frames', 'भिडियोबाट फोटो निकाल्ने', 'video frames'],
    },
    'audio-trimmer': {
      name: 'अडियो ट्रिमर',
      summary: 'तरंगमा हेरेर आवाज काट्नुहोस् र फेड इन र आउट थप्नुहोस्। केही अपलोड हुँदैन।',
      keywords: ['audio cutter', 'mp3 cutter', 'अडियो काट्ने', 'trim audio', 'ringtone maker', 'रिङटोन बनाउने'],
    },
    'audio-fade': {
      name: 'अडियो फेड इन र आउट',
      summary: 'आवाजलाई सुरुमा बिस्तारै आउने र अन्त्यमा बिस्तारै हराउने बनाउनुहोस्, तरंग हेर्दै।',
      keywords: ['audio fade', 'fade out audio', 'fade in music', 'audio fader'],
    },
    'speech-to-text': {
      name: 'आवाजबाट पाठ',
      summary: 'लेक्चर, भ्वाइस नोट र भिडियोलाई समयचिन्हसहित पाठ बनाउनुहोस्। उपकरणमै चल्छ।',
      keywords: [
        'speech to text',
        'voice to text',
        'आवाजबाट लेख',
        'transcribe audio',
        'audio to text',
        'subtitles',
      ],
    },
    'voice-recorder': {
      name: 'भ्वाइस रेकर्डर',
      summary: 'माइक्रोफोनले आफ्नो आवाज रेकर्ड गर्नुहोस् र डाउनलोड गर्नुहोस्। केही अपलोड हुँदैन।',
      keywords: ['voice recorder', 'audio recorder', 'आवाज रेकर्ड गर्ने', 'record audio', 'online recorder'],
    },
    'screen-recorder': {
      name: 'स्क्रिन रेकर्डर',
      summary: 'स्क्रिन, विन्डो वा ट्याब रेकर्ड गर्नुहोस्, चाहनुभए आवाजसहित।',
      keywords: [
        'screen recorder',
        'स्क्रिन रेकर्ड',
        'record screen',
        'screen capture video',
        'desktop recorder',
      ],
    },
    'webcam-recorder': {
      name: 'वेबक्याम रेकर्डर',
      summary: 'क्यामेरा र माइक्रोफोनले भिडियो रेकर्ड गर्नुहोस् र डाउनलोड गर्नुहोस्।',
      keywords: ['webcam recorder', 'camera recorder', 'record webcam', 'online video recorder'],
    },
    // Convert & Archive
    'zip-files': {
      name: 'फाइल जिप',
      summary: 'फाइल र फोल्डरलाई ब्राउजरमै ZIP मा राख्नुहोस्।',
      keywords: ['zip files', 'create zip', 'फाइल जिप गर्ने', 'zip folder', 'zip बनाउने'],
    },
    'unzip-files': {
      name: 'फाइल अनजिप',
      summary: 'ZIP खोल्नुहोस्, भित्र के छ हेर्नुहोस् र चाहिएका फाइल मात्र सुरक्षित गर्नुहोस्।',
      keywords: ['unzip files', 'extract zip', 'zip खोल्ने', 'open zip', 'unzip online'],
    },
    'gzip-compress': {
      name: 'Gzip कम्प्रेसर',
      summary: 'ब्राउजरको आफ्नै gzip ले जुनसुकै फाइल .gz मा कम्प्रेस गर्नुहोस्।',
      keywords: ['gzip online', 'gz compress', 'create gz', 'gzip कम्प्रेस'],
    },
    'gunzip-file': {
      name: 'Gunzip (.gz खोल्ने)',
      summary: '.gz फाइललाई ब्राउजरमै खोल्नुहोस्।',
      keywords: ['gunzip', 'open gz', 'ungzip', 'gz extractor', 'gz खोल्ने'],
    },
    // Writing
    'word-counter': {
      name: 'शब्द गणक',
      summary: 'टाइप गर्दै जाँदा शब्द, अक्षर, वाक्य र पढ्न लाग्ने समय गन्नुहोस्।',
      keywords: ['word counter', 'word count', 'शब्द गन्ने', 'शब्द गणना', 'reading time'],
    },
    'character-counter': {
      name: 'अक्षर गणक',
      summary: 'खाली ठाउँसहित र बिना अक्षर गन्नुहोस् र प्लेटफर्मको सीमा जाँच गर्नुहोस्।',
      keywords: ['character counter', 'character count', 'अक्षर गन्ने', 'twitter limit', 'sms length'],
    },
    'readability-score': {
      name: 'पढ्न सजिलोपन स्कोर',
      summary: 'तपाईंको पाठको Flesch पढ्न सजिलोपन, कक्षास्तर र निष्क्रिय वाक्यको संकेत।',
      keywords: ['readability score', 'flesch', 'grade level', 'reading level', 'readability checker'],
    },
    'keyword-density-checker': {
      name: 'किवर्ड डेन्सिटी जाँचकर्ता',
      summary: 'पाठमा सबैभन्दा धेरै दोहोरिएका शब्द र वाक्यांश र तिनको संख्या हेर्नुहोस्।',
      keywords: ['keyword density', 'keyword counter', 'word frequency', 'seo keyword checker'],
    },
    'reading-time-calculator': {
      name: 'पढ्ने समय क्याल्कुलेटर',
      summary: 'तपाईंको पाठ चुपचाप पढ्न र ठूलो स्वरमा बोल्न कति समय लाग्छ।',
      keywords: ['reading time', 'speaking time', 'पढ्न कति समय लाग्छ', 'speech length', 'read time'],
    },
    'case-converter': {
      name: 'केस कन्भर्टर',
      summary: 'UPPER, lower, Title, Sentence, camelCase, snake_case र अरू एकै ठाउँमा।',
      keywords: ['case converter', 'change case', 'uppercase lowercase', 'text case', 'capitalize'],
    },
    'uppercase-converter': {
      name: 'UPPERCASE कन्भर्टर',
      summary: 'जुनसुकै पाठलाई सबै ठूला अक्षर (CAPITAL) मा बदल्नुहोस्।',
      keywords: ['uppercase', 'to uppercase', 'all caps', 'capital letters', 'ठूलो अक्षर'],
    },
    'lowercase-converter': {
      name: 'lowercase कन्भर्टर',
      summary: 'जुनसुकै पाठलाई सबै साना अक्षरमा बदल्नुहोस्।',
      keywords: ['lowercase', 'to lowercase', 'small letters', 'साना अक्षर'],
    },
    'title-case-converter': {
      name: 'Title Case कन्भर्टर',
      summary: 'शीर्षकलाई शैली-निर्देशिकाले चाहेजस्तै ठूलो अक्षरले सुरु गर्नुहोस्।',
      keywords: ['title case', 'headline case', 'capitalize title', 'ap style title'],
    },
    'sentence-case-converter': {
      name: 'Sentence case कन्भर्टर',
      summary: 'हरेक वाक्यको पहिलो शब्द मात्र ठूलो अक्षरमा हुने गरी पाठ सच्याउनुहोस्।',
      keywords: ['sentence case', 'fix caps lock', 'capitalize sentences', 'वाक्य केस'],
    },
    'camel-case-converter': {
      name: 'camelCase कन्भर्टर',
      summary: 'शब्द वा आइडेन्टिफायरलाई camelCase मा बदल्नुहोस्।',
      keywords: ['camelcase', 'camel case', 'pascal case', 'variable name'],
    },
    'snake-case-converter': {
      name: 'snake_case कन्भर्टर',
      summary: 'शब्द वा आइडेन्टिफायरलाई snake_case वा CONSTANT_CASE मा बदल्नुहोस्।',
      keywords: ['snake_case', 'snake case', 'underscore', 'constant case'],
    },
    'kebab-case-converter': {
      name: 'kebab-case कन्भर्टर',
      summary: 'शब्द वा आइडेन्टिफायरलाई kebab-case मा बदल्नुहोस्।',
      keywords: ['kebab-case', 'kebab case', 'dash case', 'hyphen case'],
    },
    'text-diff-checker': {
      name: 'पाठ तुलना',
      summary: 'दुई पाठ अगल-बगल राखेर तुलना गर्नुहोस् र थपिएका र हटाइएका हरेक पङ्क्ति हेर्नुहोस्।',
      keywords: ['text diff', 'compare text', 'diff checker', 'दुई पाठ तुलना', 'find differences'],
    },
    'lorem-ipsum-generator': {
      name: 'Lorem Ipsum जेनेरेटर',
      summary: 'एक क्लिकमा नमुना अनुच्छेद, वाक्य, शब्द वा सूची बनाउनुहोस्।',
      keywords: ['lorem ipsum', 'dummy text', 'placeholder text', 'lipsum', 'नमुना पाठ'],
    },
    'markdown-editor': {
      name: 'Markdown सम्पादक',
      summary: 'प्रत्यक्ष पूर्वावलोकनसहित markdown लेख्नुहोस् र सफा HTML कपी वा डाउनलोड गर्नुहोस्।',
      keywords: ['markdown editor', 'markdown preview', 'md editor', 'markdown viewer'],
    },
    'markdown-to-html': {
      name: 'Markdown बाट HTML',
      summary: 'markdown लाई जहाँ पनि टाँस्न मिल्ने सुरक्षित, सफा HTML मा बदल्नुहोस्।',
      keywords: ['markdown to html', 'md to html', 'convert markdown', 'markdown html बनाउने'],
    },
    'markdown-toc-generator': {
      name: 'Markdown विषयसूची',
      summary: 'markdown का शीर्षकबाट लिङ्कसहितको विषयसूची बनाउनुहोस्।',
      keywords: ['markdown toc', 'table of contents', 'toc generator', 'readme contents', 'विषयसूची'],
    },
    'citation-generator': {
      name: 'सन्दर्भ सूची जेनेरेटर',
      summary: 'किताब, वेबसाइट, लेख वा भिडियोलाई APA, MLA, Chicago वा Harvard शैलीमा उद्धृत गर्नुहोस्।',
      keywords: ['citation generator', 'bibliography', 'references', 'cite', 'reference list generator'],
    },
    'apa-citation-generator': {
      name: 'APA सन्दर्भ जेनेरेटर',
      summary: 'APA 7औँ संस्करणका सन्दर्भ र पाठभित्रका उद्धरण बनाउनुहोस्।',
      keywords: ['apa citation', 'apa 7', 'apa format', 'apa reference generator'],
    },
    'mla-citation-generator': {
      name: 'MLA सन्दर्भ जेनेरेटर',
      summary: 'MLA 9औँ संस्करणका स्रोत सूची (works cited) र पाठभित्रका उद्धरण बनाउनुहोस्।',
      keywords: ['mla citation', 'mla 9', 'mla format', 'works cited generator'],
    },
    'chicago-citation-generator': {
      name: 'Chicago सन्दर्भ जेनेरेटर',
      summary: 'Chicago 17औँ संस्करणका ग्रन्थसूची र टिप्पणी बनाउनुहोस्।',
      keywords: ['chicago citation', 'chicago style', 'turabian', 'footnotes generator'],
    },
    'harvard-referencing-generator': {
      name: 'Harvard सन्दर्भ जेनेरेटर',
      summary: 'Harvard शैलीका सन्दर्भ र पाठभित्रका उद्धरण बनाउनुहोस्।',
      keywords: ['harvard referencing', 'harvard style', 'harvard reference generator', 'cite them right'],
    },
    'bibliography-manager': {
      name: 'ग्रन्थसूची व्यवस्थापक',
      summary: 'उद्धरण आफ्नै उपकरणमा राख्नुहोस्, क्रमबद्ध गर्नुहोस् र BibTeX वा RIS निर्यात गर्नुहोस्।',
      keywords: ['bibliography manager', 'bibtex', 'ris', 'zotero import', 'reference manager'],
    },
    'remove-duplicate-lines': {
      name: 'दोहोरिएका पङ्क्ति हटाउनुहोस्',
      summary: 'सूचीबाट दोहोरिएका पङ्क्ति मेट्नुहोस् र हरेकको पहिलो राख्नुहोस्।',
      keywords: ['remove duplicate lines', 'dedupe', 'unique lines', 'दोहोरिएको लाइन हटाउने'],
    },
    'sort-lines': {
      name: 'पङ्क्ति क्रमबद्ध',
      summary: 'पङ्क्तिलाई A देखि Z, संख्या वा लम्बाइअनुसार, बढ्दो वा घट्दो क्रममा मिलाउनुहोस्।',
      keywords: ['sort lines', 'alphabetize', 'sort list', 'लाइन मिलाउने', 'sort alphabetically'],
    },
    'shuffle-lines': {
      name: 'पङ्क्ति मिसाउनुहोस्',
      summary: 'सूचीका पङ्क्तिलाई अनियमित क्रममा राख्नुहोस्।',
      keywords: ['shuffle lines', 'randomize list', 'random order', 'लाइन मिसाउने'],
    },
    'reverse-lines': {
      name: 'पङ्क्ति उल्टाउनुहोस्',
      summary: 'सूचीलाई उल्टो पार्नुहोस् ताकि अन्तिम पङ्क्ति पहिलो होस्।',
      keywords: ['reverse lines', 'reverse list', 'reverse order', 'लाइन उल्टाउने'],
    },
    'remove-empty-lines': {
      name: 'खाली पङ्क्ति हटाउनुहोस्',
      summary: 'जुनसुकै पाठबाट खाली पङ्क्ति मेट्नुहोस्।',
      keywords: ['remove empty lines', 'remove blank lines', 'delete empty lines', 'खाली लाइन हटाउने'],
    },
    'add-line-numbers': {
      name: 'पङ्क्ति नम्बर हाल्नुहोस्',
      summary: 'पाठको हरेक पङ्क्तिअघि नम्बर राख्नुहोस्।',
      keywords: ['add line numbers', 'number lines', 'numbered list', 'लाइन नम्बर'],
    },
    'find-and-replace': {
      name: 'खोज्नुहोस् र बदल्नुहोस्',
      summary: 'पाठ एकैचोटि बदल्नुहोस्, चाहे रेगुलर एक्सप्रेसनसहित।',
      keywords: ['find and replace', 'search replace', 'bulk replace', 'regex replace', 'खोजेर बदल्ने'],
    },
    'text-cleaner': {
      name: 'पाठ सफा गर्ने',
      summary: 'फाल्तु खाली ठाउँ र पङ्क्ति हटाउनुहोस्, HTML ट्याग हटाउनुहोस् र घुमाउरो उद्धरण चिन्ह सच्याउनुहोस्।',
      keywords: [
        'text cleaner',
        'clean text',
        'remove extra spaces',
        'strip html tags',
        'whitespace remover',
      ],
    },
    'email-extractor': {
      name: 'इमेल निकाल्ने',
      summary: 'जुनसुकै पाठबाट सबै इमेल ठेगाना निकाल्नुहोस्।',
      keywords: ['email extractor', 'extract emails', 'find email addresses', 'इमेल निकाल्ने'],
    },
    'url-extractor': {
      name: 'URL निकाल्ने',
      summary: 'जुनसुकै पाठबाट सबै लिङ्क निकाल्नुहोस्।',
      keywords: ['url extractor', 'extract urls', 'extract links', 'लिङ्क निकाल्ने'],
    },
    'number-extractor': {
      name: 'संख्या निकाल्ने',
      summary: 'जुनसुकै पाठबाट सबै संख्या निकाल्नुहोस्।',
      keywords: ['number extractor', 'extract numbers', 'find numbers', 'संख्या निकाल्ने'],
    },
    'hashtag-extractor': {
      name: 'ह्यासट्याग निकाल्ने',
      summary: 'जुनसुकै पाठबाट सबै ह्यासट्याग निकाल्नुहोस्।',
      keywords: ['hashtag extractor', 'extract hashtags', 'find hashtags', 'ह्यासट्याग निकाल्ने'],
    },
    'phone-number-extractor': {
      name: 'फोन नम्बर निकाल्ने',
      summary: 'जुनसुकै पाठबाट सबै फोन नम्बर निकाल्नुहोस्।',
      keywords: ['phone number extractor', 'extract phone numbers', 'find phone numbers', 'फोन नम्बर निकाल्ने'],
    },
    'fancy-text-generator': {
      name: 'फ्यान्सी टेक्स्ट जेनेरेटर',
      summary: 'बायोका लागि पाठलाई बोल्ड, स्क्रिप्ट, बबल र अन्य Unicode फन्टमा सजाउनुहोस्।',
      keywords: ['fancy text', 'cool fonts', 'stylish text', 'instagram fonts', 'font generator'],
    },
    'bold-text-generator': {
      name: 'बोल्ड टेक्स्ट जेनेरेटर',
      summary: 'जुनसुकै बायो वा पोस्टमा टाँस्न मिल्ने बोल्ड पाठ बनाउनुहोस्।',
      keywords: ['bold text', 'bold font', 'unicode bold', 'बोल्ड अक्षर'],
    },
    'upside-down-text': {
      name: 'उल्टो पाठ',
      summary: 'Unicode अक्षरले पाठलाई उल्टो पार्नुहोस्।',
      keywords: ['upside down text', 'flip text', 'inverted text', 'उल्टो अक्षर'],
    },
    'strikethrough-text-generator': {
      name: 'काटिएको पाठ जेनेरेटर',
      summary: 'जहाँ पनि चल्ने गरी पाठमा रेखा तानेर काट्नुहोस्।',
      keywords: ['strikethrough text', 'strike text', 'cross out text', 'काटिएको अक्षर'],
    },
    'slug-generator': {
      name: 'स्लग जेनेरेटर',
      summary: 'शीर्षकलाई सफा URL स्लगमा बदल्नुहोस्।',
      keywords: ['slug generator', 'url slug', 'slugify', 'permalink', 'seo url'],
    },
    'number-to-words': {
      name: 'संख्या शब्दमा (अङ्ग्रेजी)',
      summary: 'जुनसुकै संख्यालाई अङ्ग्रेजी शब्दमा लेख्नुहोस्, क्रमसूचकसहित।',
      keywords: ['number to words', 'संख्या शब्दमा', 'number to text', 'spell number', 'numbers in words'],
    },
    'amount-in-words': {
      name: 'रकम शब्दमा (अङ्ग्रेजी)',
      summary: 'चेक र इनभ्वाइसका लागि रकमलाई अङ्ग्रेजी शब्दमा लेख्नुहोस्।',
      keywords: [
        'amount in words',
        'रकम शब्दमा',
        'cheque amount in words',
        'currency to words',
        'check writer',
      ],
    },
    'text-summarizer': {
      name: 'पाठ सारांश',
      summary: 'लामो पाठका मुख्य वाक्य छान्नुहोस्, अफलाइन र AI बिना।',
      keywords: ['text summarizer', 'summarize text', 'सारांश बनाउने', 'tldr', 'shorten text'],
    },
    'spell-checker': {
      name: 'हिज्जे र व्याकरण जाँचकर्ता',
      summary: 'पाठ कतै नपठाई हिज्जे र सामान्य व्याकरणका गल्ती भेट्नुहोस्।',
      keywords: ['spell checker', 'grammar check', 'spellcheck', 'proofread', 'हिज्जे जाँच'],
    },
    'text-to-handwriting': {
      name: 'पाठबाट हस्तलेखन',
      summary: 'टाइप गरेको पाठलाई हातले लेखेको कापीका पृष्ठ बनाउनुहोस् र PDF मा सुरक्षित गर्नुहोस्।',
      keywords: [
        'text to handwriting',
        'handwriting generator',
        'assignment writer',
        'हस्तलेखन बनाउने',
        'notebook paper',
      ],
    },
    // LaTeX
    'latex-editor': {
      name: 'LaTeX सम्पादक',
      summary: 'ब्राउजरमै LaTeX लेख्नुहोस् र साँचो PDF कम्पाइल गर्नुहोस्, अपलोड बिना।',
      keywords: [
        'latex online',
        'latex editor',
        'compile latex',
        'overleaf alternative',
        'pdflatex',
        'tex editor',
      ],
    },
    'latex-equation-editor': {
      name: 'LaTeX र समीकरण सम्पादक',
      summary: 'प्रत्यक्ष पूर्वावलोकनसहित समीकरण लेख्नुहोस् र PNG वा SVG निर्यात गर्नुहोस्।',
      keywords: ['latex equation editor', 'math equation', 'समीकरण लेख्ने', 'katex', 'latex preview'],
    },
    // Study
    'gpa-calculator': {
      name: 'GPA क्याल्कुलेटर',
      summary: 'क्रेडिटसहित आफ्नो सेमेस्टरको GPA निकाल्नुहोस्, 4.0, 5.0 वा UK स्केलमा।',
      keywords: ['gpa calculator', 'gpa निकाल्ने', 'semester gpa', 'grade point average', 'college gpa'],
    },
    'grade-calculator': {
      name: 'ग्रेड क्याल्कुलेटर',
      summary: 'भारसहितका असाइनमेन्ट, टेस्ट र परीक्षाबाट कोर्सको ग्रेड निकाल्नुहोस्।',
      keywords: ['grade calculator', 'course grade', 'weighted grade', 'ग्रेड निकाल्ने', 'class grade'],
    },
    'final-grade-calculator': {
      name: 'फाइनल ग्रेड क्याल्कुलेटर',
      summary: 'लक्षित ग्रेड पुग्न अन्तिम परीक्षामा कति अङ्क चाहिन्छ हेर्नुहोस्।',
      keywords: ['final grade calculator', 'final exam calculator', 'अन्तिम परीक्षा अङ्क', 'exam grade needed'],
    },
    'cumulative-gpa-calculator': {
      name: 'सञ्चित GPA क्याल्कुलेटर',
      summary: 'अघिल्लो GPA र यो सत्रलाई जोडेर नयाँ सञ्चित GPA निकाल्नुहोस्।',
      keywords: ['cumulative gpa', 'cgpa calculator', 'overall gpa', 'total gpa', 'सञ्चित gpa'],
    },
    'weighted-gpa-calculator': {
      name: 'भारित GPA क्याल्कुलेटर',
      summary: 'Honors र AP कक्षालाई 5.0 स्केलमा गणना गर्नुहोस्।',
      keywords: ['weighted gpa', 'ap gpa', 'honors gpa', '5.0 scale gpa'],
    },
    'percentage-to-gpa-converter': {
      name: 'प्रतिशतबाट GPA',
      summary: 'प्रतिशत अङ्कलाई अक्षर ग्रेड र 4.0 ग्रेड पोइन्टमा बदल्नुहोस्।',
      keywords: ['percentage to gpa', 'percent to gpa', 'प्रतिशतबाट gpa', 'grade conversion'],
    },
    'cgpa-to-percentage-calculator': {
      name: 'CGPA बाट प्रतिशत',
      summary: '10 अङ्कको CGPA लाई प्रतिशतमा र प्रतिशतलाई CGPA मा बदल्नुहोस्।',
      keywords: ['cgpa to percentage', 'cgpa to percent', 'percentage to cgpa', 'cgpa प्रतिशत'],
    },
    flashcards: {
      name: 'फ्ल्यासकार्ड',
      summary: 'डेक बनाउनुहोस् र स्पेस्ड रिपिटिसनले पढ्नुहोस्। कार्ड तपाईंकै उपकरणमा रहन्छन्।',
      keywords: ['flashcards', 'फ्ल्यासकार्ड', 'spaced repetition', 'anki alternative', 'study cards'],
    },
    'words-to-pages-calculator': {
      name: 'शब्दबाट पृष्ठ क्याल्कुलेटर',
      summary: 'फन्ट र पङ्क्ति दूरीअनुसार कति शब्दले कति पृष्ठ भरिन्छ हेर्नुहोस्।',
      keywords: ['words to pages', '1000 words how many pages', 'निबन्ध लम्बाइ', 'page count'],
    },
    'typing-speed-test': {
      name: 'टाइपिङ स्पिड टेस्ट',
      summary: 'प्रति मिनेट शब्द (WPM) र शुद्धतामा आफ्नो टाइपिङ गति नाप्नुहोस्।',
      keywords: ['typing test', 'typing speed test', 'टाइपिङ स्पिड', 'wpm test', 'typing practice'],
    },
    'resume-builder': {
      name: 'रिजुमे र CV बिल्डर',
      summary: 'टेम्प्लेटबाट प्रत्यक्ष पूर्वावलोकनसहित रिजुमे बनाउनुहोस् र PDF मा सुरक्षित गर्नुहोस्।',
      keywords: ['resume builder', 'cv maker', 'सिभी बनाउने', 'resume maker', 'curriculum vitae'],
    },
    'class-timetable-maker': {
      name: 'कक्षा तालिका मेकर',
      summary: 'साप्ताहिक तालिका मिलाउनुहोस् र तस्बिर वा PDF निर्यात गर्नुहोस्।',
      keywords: ['timetable maker', 'class routine', 'कक्षा रुटिन', 'schedule maker', 'weekly planner'],
    },
    'assignment-tracker': {
      name: 'असाइनमेन्ट र समयसीमा ट्र्याकर',
      summary: 'काम र म्यादलाई आफ्नै उपकरणमा ट्र्याक गर्नुहोस्।',
      keywords: [
        'assignment tracker',
        'homework planner',
        'deadline tracker',
        'student planner',
        'गृहकार्य सूची',
      ],
    },
    'cover-letter-builder': {
      name: 'कभर लेटर बिल्डर',
      summary: 'टेम्प्लेट भरेर कभर लेटर PDF मा सुरक्षित गर्नुहोस्।',
      keywords: ['cover letter', 'cover letter maker', 'cover letter template', 'आवेदन पत्र'],
    },
    'chemical-equation-balancer': {
      name: 'रासायनिक समीकरण सन्तुलन',
      summary: 'रासायनिक समीकरण सन्तुलन गर्नुहोस् र मोलर द्रव्यमान निकाल्नुहोस्।',
      keywords: [
        'chemical equation balancer',
        'balance equation',
        'molar mass calculator',
        'रासायनिक समीकरण',
        'stoichiometry',
      ],
    },
    'periodic-table': {
      name: 'आवर्त तालिका',
      summary: 'विद्यार्थीले खोज्ने तथ्यसहितको अन्तरक्रियात्मक आवर्त तालिका।',
      keywords: ['periodic table', 'आवर्त तालिका', 'elements', 'atomic mass', 'chemistry reference'],
    },
    // Calculators
    'unit-converter': {
      name: 'एकाइ कन्भर्टर',
      summary: 'लम्बाइ, तौल, तापक्रम, क्षेत्रफल, आयतन, गति, डाटा र अरू बदल्नुहोस्।',
      keywords: [
        'unit converter',
        'एकाइ रूपान्तरण',
        'convert units',
        'measurement converter',
        'metric to imperial',
      ],
    },
    'length-converter': {
      name: 'लम्बाइ कन्भर्टर',
      summary: 'मिटर, फिट, इन्च, माइल, किलोमिटर र अरूबीच बदल्नुहोस्।',
      keywords: ['length converter', 'km to miles', 'feet to meters', 'cm to inches', 'distance converter'],
    },
    'weight-converter': {
      name: 'तौल कन्भर्टर',
      summary: 'किलोग्राम, पाउन्ड, औंस, स्टोन र टनबीच बदल्नुहोस्।',
      keywords: ['weight converter', 'kg to lbs', 'pounds to kg', 'तौल रूपान्तरण', 'mass converter'],
    },
    'temperature-converter': {
      name: 'तापक्रम कन्भर्टर',
      summary: 'सेल्सियस, फरेनहाइट, केल्भिन र र‍्यान्किनबीच बदल्नुहोस्।',
      keywords: [
        'temperature converter',
        'celsius to fahrenheit',
        'fahrenheit to celsius',
        'kelvin',
        'तापक्रम',
      ],
    },
    'area-converter': {
      name: 'क्षेत्रफल कन्भर्टर',
      summary: 'वर्ग मिटर, एकड, हेक्टर र वर्ग फिटबीच बदल्नुहोस्।',
      keywords: [
        'area converter',
        'ropani to square feet',
        'क्षेत्रफल रूपान्तरण',
        'acres to hectares',
        'sq ft to sq m',
      ],
    },
    'volume-converter': {
      name: 'आयतन कन्भर्टर',
      summary: 'लिटर, ग्यालन, कप, मिलिलिटर र अरूबीच बदल्नुहोस्।',
      keywords: ['volume converter', 'liters to gallons', 'cups to ml', 'आयतन रूपान्तरण', 'liquid converter'],
    },
    'speed-converter': {
      name: 'गति कन्भर्टर',
      summary: 'km/h, mph, m/s, नट र माखबीच बदल्नुहोस्।',
      keywords: ['speed converter', 'kmh to mph', 'mph to kmh', 'knots', 'गति रूपान्तरण'],
    },
    'data-size-converter': {
      name: 'डाटा साइज कन्भर्टर',
      summary: 'बिट, बाइट, KB, MB, GB, TB र बाइनरी KiB, MiB, GiB बीच बदल्नुहोस्।',
      keywords: ['data size converter', 'mb to gb', 'gb to mb', 'file size converter', 'storage converter'],
    },
    'pressure-converter': {
      name: 'चाप कन्भर्टर',
      summary: 'प्यास्कल, बार, psi, एटमस्फियर र mmHg बीच बदल्नुहोस्।',
      keywords: ['pressure converter', 'psi to bar', 'bar to psi', 'चाप रूपान्तरण'],
    },
    'energy-converter': {
      name: 'ऊर्जा कन्भर्टर',
      summary: 'जुल, क्यालोरी, kWh र BTU बीच बदल्नुहोस्।',
      keywords: ['energy converter', 'calories to joules', 'kwh to joules', 'ऊर्जा रूपान्तरण'],
    },
    'time-converter': {
      name: 'समय एकाइ कन्भर्टर',
      summary: 'सेकेन्ड, मिनेट, घण्टा, दिन, हप्ता र वर्षबीच बदल्नुहोस्।',
      keywords: ['time converter', 'hours to minutes', 'days to hours', 'seconds converter', 'समय रूपान्तरण'],
    },
    'angle-converter': {
      name: 'कोण कन्भर्टर',
      summary: 'डिग्री, रेडियन, ग्रेडियन र फन्कोबीच बदल्नुहोस्।',
      keywords: ['angle converter', 'degrees to radians', 'radians to degrees', 'कोण रूपान्तरण'],
    },
    'power-converter': {
      name: 'शक्ति कन्भर्टर',
      summary: 'वाट, किलोवाट र अश्वशक्तिबीच बदल्नुहोस्।',
      keywords: ['power converter', 'hp to kw', 'kw to hp', 'horsepower', 'शक्ति रूपान्तरण'],
    },
    'scientific-calculator': {
      name: 'वैज्ञानिक क्याल्कुलेटर',
      summary: 'टाइप गर्न मिल्ने क्याल्कुलेटरमा त्रिकोणमिति, लग, घात र मेमोरी।',
      keywords: ['scientific calculator', 'calculator', 'sin cos tan', 'वैज्ञानिक क्याल्कुलेटर', 'math calculator'],
    },
    'graphing-calculator': {
      name: 'ग्राफ क्याल्कुलेटर',
      summary: 'फङ्सन प्लट गर्नुहोस्, स्लाइडर थप्नुहोस् र ग्राफबाट मान पढ्नुहोस्।',
      keywords: [
        'graphing calculator',
        'function plotter',
        'graph equation',
        'plot function',
        'desmos alternative',
      ],
    },
    'percentage-calculator': {
      name: 'प्रतिशत क्याल्कुलेटर',
      summary: 'Y को X%, कति प्रतिशत, प्रतिशत परिवर्तन र अरू एउटै पृष्ठमा।',
      keywords: [
        'percentage calculator',
        'प्रतिशत निकाल्ने',
        'percent calculator',
        'what percent of',
        'percent of a number',
      ],
    },
    'percentage-change-calculator': {
      name: 'प्रतिशत परिवर्तन क्याल्कुलेटर',
      summary: 'एउटा संख्याबाट अर्कोसम्म कति प्रतिशत बढ्यो वा घट्यो पत्ता लगाउनुहोस्।',
      keywords: ['percentage change', 'percent increase', 'percent decrease', 'प्रतिशत परिवर्तन'],
    },
    'percentage-increase-calculator': {
      name: 'प्रतिशत वृद्धि क्याल्कुलेटर',
      summary: 'संख्यामा प्रतिशत जोड्नुहोस्।',
      keywords: ['percentage increase', 'add percent', 'increase by percent', 'markup', 'प्रतिशत थप्ने'],
    },
    'percentage-decrease-calculator': {
      name: 'प्रतिशत कटौती क्याल्कुलेटर',
      summary: 'संख्याबाट प्रतिशत घटाउनुहोस्।',
      keywords: ['percentage decrease', 'subtract percent', 'reduce by percent', 'प्रतिशत घटाउने'],
    },
    'percentage-difference-calculator': {
      name: 'प्रतिशत फरक क्याल्कुलेटर',
      summary: 'दुई संख्या एकअर्काबाट कति प्रतिशत टाढा छन् पत्ता लगाउनुहोस्।',
      keywords: ['percentage difference', 'percent difference', 'relative difference', 'प्रतिशत फरक'],
    },
    'age-calculator': {
      name: 'उमेर क्याल्कुलेटर',
      summary: 'वर्ष, महिना र दिनमा ठ्याक्कै उमेर र अर्को जन्मदिन हेर्नुहोस्।',
      keywords: [
        'age calculator',
        'उमेर निकाल्ने',
        'how old am i',
        'date of birth calculator',
        'birthday countdown',
      ],
    },
    'date-difference-calculator': {
      name: 'मिति फरक क्याल्कुलेटर',
      summary: 'दुई मितिबीचका दिन, हप्ता, महिना र वर्ष।',
      keywords: [
        'date difference',
        'days between dates',
        'date calculator',
        'मितिबीच कति दिन',
        'how many days until',
      ],
    },
    'add-days-to-date': {
      name: 'मितिमा दिन जोड्नुहोस्',
      summary: 'मितिमा दिन, हप्ता, महिना वा वर्ष जोड्नुहोस् वा घटाउनुहोस्।',
      keywords: [
        'add days to date',
        'date calculator',
        'days from date',
        '90 days from now',
        'मितिमा दिन जोड्ने',
      ],
    },
    'working-days-calculator': {
      name: 'कार्यदिन क्याल्कुलेटर',
      summary: 'मितिबीचका कार्यदिन गन्नुहोस् वा बिदासहित कार्यदिन जोड्नुहोस्।',
      keywords: ['working days calculator', 'business days', 'कार्यदिन', 'workdays', 'networkdays'],
    },
    'week-number-calculator': {
      name: 'हप्ता नम्बर क्याल्कुलेटर',
      summary: 'जुनसुकै मितिको ISO हप्ता नम्बर र वर्षको कतिऔँ दिन भएको पत्ता लगाउनुहोस्।',
      keywords: ['week number', 'iso week', 'what week is it', 'day of year', 'हप्ता नम्बर'],
    },
    'bmi-calculator': {
      name: 'BMI क्याल्कुलेटर',
      summary: 'तपाईंको बडी मास इन्डेक्स र उचाइअनुसार स्वस्थ तौलको दायरा निकाल्नुहोस्।',
      keywords: ['bmi calculator', 'bmi निकाल्ने', 'body mass index', 'healthy weight', 'बीएमआई'],
    },
    'loan-calculator': {
      name: 'ऋण क्याल्कुलेटर',
      summary: 'मासिक किस्ता, कुल ब्याज र पूरा भुक्तानी तालिका।',
      keywords: ['loan calculator', 'ऋण क्याल्कुलेटर', 'loan payment', 'amortization', 'repayment calculator'],
    },
    'emi-calculator': {
      name: 'EMI क्याल्कुलेटर',
      summary: 'ऋणको मासिक किस्ता निकाल्नुहोस् र ब्याजको बाँडफाँड हेर्नुहोस्।',
      keywords: [
        'emi calculator',
        'emi निकाल्ने',
        'car loan emi',
        'home loan emi',
        'equated monthly installment',
      ],
    },
    'mortgage-calculator': {
      name: 'मोर्गेज क्याल्कुलेटर',
      summary: 'सम्पत्ति कर, बिमा र शुल्कसहित मासिक मोर्गेज भुक्तानी।',
      keywords: ['mortgage calculator', 'home loan calculator', 'घर ऋण', 'mortgage payment', 'house payment'],
    },
    'compound-interest-calculator': {
      name: 'चक्रवृद्धि ब्याज क्याल्कुलेटर',
      summary: 'ब्याज र नियमित जम्मासहित बचत कसरी बढ्छ हेर्नुहोस्।',
      keywords: [
        'compound interest',
        'चक्रवृद्धि ब्याज',
        'interest calculator',
        'savings calculator',
        'investment growth',
      ],
    },
    'discount-calculator': {
      name: 'छुट क्याल्कुलेटर',
      summary: 'बिक्री छुटपछिको मूल्य, चाहिए कर पनि जोडेर।',
      keywords: ['discount calculator', 'छुट निकाल्ने', 'sale price', 'percent off', 'coupon calculator'],
    },
    'tip-calculator': {
      name: 'टिप क्याल्कुलेटर',
      summary: 'टिप निकाल्नुहोस् र साथीहरूबीच बिल बाँड्नुहोस्।',
      keywords: ['tip calculator', 'split bill', 'bill splitter', 'बिल बाँड्ने', 'gratuity'],
    },
    'salary-converter': {
      name: 'तलब र घण्टाको ज्याला कन्भर्टर',
      summary: 'घण्टाको ज्यालालाई वार्षिक तलबमा र उल्टो बदल्नुहोस्, हातमा आउने रकमको अनुमानसहित।',
      keywords: ['salary converter', 'hourly to salary', 'annual salary', 'hourly wage', 'तलब रूपान्तरण'],
    },
    'profit-margin-calculator': {
      name: 'नाफा मार्जिन क्याल्कुलेटर',
      summary: 'लागत र मूल्यबाट नाफा, मार्जिन र मार्कअप।',
      keywords: ['profit margin', 'नाफा निकाल्ने', 'markup calculator', 'gross margin', 'selling price'],
    },
    'break-even-calculator': {
      name: 'ब्रेक-इभन क्याल्कुलेटर',
      summary: 'लागत उठाउन कति एकाइ बेच्नुपर्छ।',
      keywords: ['break even calculator', 'break even point', 'ब्रेक इभन', 'बराबर बिन्दु'],
    },
    'roi-calculator': {
      name: 'ROI क्याल्कुलेटर',
      summary: 'लगानीमा प्रतिफल प्रतिशतमा।',
      keywords: ['roi calculator', 'return on investment', 'लगानी प्रतिफल', 'roi निकाल्ने'],
    },
    'fraction-calculator': {
      name: 'भिन्न क्याल्कुलेटर',
      summary: 'भिन्न र मिश्रित संख्या जोड्नुहोस्, घटाउनुहोस्, गुणा र भाग गर्नुहोस्।',
      keywords: ['fraction calculator', 'भिन्न', 'simplify fractions', 'mixed numbers', 'fraction to decimal'],
    },
    'quadratic-equation-solver': {
      name: 'वर्ग समीकरण समाधानकर्ता',
      summary: 'ax² + bx + c = 0 लाई चरणबद्ध हल गर्नुहोस्, जटिल मूलसहित।',
      keywords: [
        'quadratic equation solver',
        'quadratic formula',
        'वर्ग समीकरण',
        'discriminant',
        'roots calculator',
      ],
    },
    'linear-equation-solver': {
      name: 'रेखीय समीकरण प्रणाली समाधानकर्ता',
      summary: '2 देखि 6 अज्ञात भएका रेखीय समीकरणका प्रणाली हल गर्नुहोस्।',
      keywords: ['linear equation solver', 'simultaneous equations', 'system of equations', 'युगपत समीकरण'],
    },
    'matrix-calculator': {
      name: 'म्याट्रिक्स क्याल्कुलेटर',
      summary: 'म्याट्रिक्स जोड्नुहोस्, गुणा गर्नुहोस्, ट्रान्सपोज, इन्भर्स र निर्धारक निकाल्नुहोस्।',
      keywords: ['matrix calculator', 'determinant', 'inverse matrix', 'matrix multiplication', 'म्याट्रिक्स'],
    },
    'permutation-combination-calculator': {
      name: 'क्रमचय र संयोजन क्याल्कुलेटर',
      summary: 'nPr, nCr र फ्याक्टोरियल, जतिसुकै ठूलो भए पनि ठ्याक्कै।',
      keywords: ['permutation combination', 'ncr npr', 'factorial calculator', 'क्रमचय संयोजन', 'combinations'],
    },
    'prime-factorization-calculator': {
      name: 'अभाज्य गुणनखण्ड क्याल्कुलेटर',
      summary: 'संख्यालाई अभाज्य गुणनखण्डमा भाँड्नुहोस् र अभाज्य हो कि जाँच्नुहोस्।',
      keywords: ['prime factorization', 'prime checker', 'अभाज्य संख्या', 'is it prime', 'prime factors'],
    },
    'statistics-calculator': {
      name: 'तथ्याङ्क क्याल्कुलेटर',
      summary: 'जुनसुकै डाटा सेटको औसत, मध्यिका, बहुलक, चतुर्थांश र मानक विचलन।',
      keywords: [
        'statistics calculator',
        'mean median mode',
        'औसत निकाल्ने',
        'average calculator',
        'descriptive statistics',
      ],
    },
    'standard-deviation-calculator': {
      name: 'मानक विचलन क्याल्कुलेटर',
      summary: 'नमुना र जनसंख्याको मानक विचलन र प्रसरण, गणना देखाएर।',
      keywords: ['standard deviation', 'मानक विचलन', 'variance calculator', 'std dev', 'sd calculator'],
    },
    'number-base-converter': {
      name: 'संख्या आधार कन्भर्टर',
      summary: 'बाइनरी, अक्टल, दशमलव, हेक्स र 36 सम्मको जुनसुकै आधारबीच बदल्नुहोस्।',
      keywords: [
        'number base converter',
        'binary to decimal',
        'hex to decimal',
        'decimal to binary',
        'बाइनरी',
      ],
    },
    'currency-converter': {
      name: 'मुद्रा कन्भर्टर',
      summary: 'दैनिक विनिमय दरले पैसा बदल्नुहोस्, अफलाइनका लागि क्यास गरिएको।',
      keywords: ['currency converter', 'exchange rate', 'मुद्रा विनिमय', 'npr to usd', 'forex'],
    },
    // Dev & Data
    'json-formatter': {
      name: 'JSON फर्म्याटर',
      summary: 'JSON राम्ररी मिलाउनुहोस् र कुनै गल्तीको ठ्याक्कै पङ्क्ति र स्तम्भ हेर्नुहोस्।',
      keywords: ['json formatter', 'json beautifier', 'json prettify', 'json viewer', 'json format गर्ने'],
    },
    'json-validator': {
      name: 'JSON भ्यालिडेटर',
      summary: 'JSON जाँच्नुहोस् र कहाँ बिग्रेको छ सरल भाषामा हेर्नुहोस्।',
      keywords: ['json validator', 'json checker', 'check json', 'json error', 'json lint'],
    },
    'json-minifier': {
      name: 'JSON मिनिफायर',
      summary: 'JSON बाट खाली ठाउँ हटाएर सकेसम्म सानो बनाउनुहोस्।',
      keywords: ['json minifier', 'minify json', 'compress json', 'json सानो बनाउने'],
    },
    'json-to-csv': {
      name: 'JSON बाट CSV',
      summary: 'JSON सूचीलाई Excel वा Sheets मा खुल्ने CSV फाइल बनाउनुहोस्।',
      keywords: ['json to csv', 'convert json to csv', 'json excel', 'json csv बनाउने'],
    },
    'csv-to-json': {
      name: 'CSV बाट JSON',
      summary: 'CSV का पङ्क्तिलाई JSON एरेमा बदल्नुहोस्, डिलिमिटर आफैँ पत्ता लगाएर।',
      keywords: ['csv to json', 'convert csv to json', 'excel to json', 'csv json बनाउने'],
    },
    'json-to-yaml': {
      name: 'JSON बाट YAML',
      summary: 'एक क्लिकमा JSON लाई सफा YAML मा बदल्नुहोस्।',
      keywords: ['json to yaml', 'convert json to yaml', 'json yml', 'json yaml बनाउने'],
    },
    'yaml-to-json': {
      name: 'YAML बाट JSON',
      summary: 'YAML (र बहु-कागजात YAML) लाई मिलाइएको JSON मा बदल्नुहोस्।',
      keywords: ['yaml to json', 'convert yaml to json', 'yml to json', 'yaml json बनाउने'],
    },
    'json-to-typescript': {
      name: 'JSON बाट TypeScript',
      summary: 'JSON नमुनाबाट TypeScript टाइप बनाउनुहोस्।',
      keywords: [
        'json to typescript',
        'json to ts',
        'typescript interface',
        'quicktype',
        'json to interface',
      ],
    },
    'json-sort-keys': {
      name: 'JSON की सर्टर',
      summary: 'JSON का सबै की वर्णानुक्रममा मिलाउनुहोस्।',
      keywords: ['json sort keys', 'sort json', 'json key sorter', 'order keys', 'json alphabetical'],
    },
    'base64-encode': {
      name: 'Base64 एन्कोड',
      summary: 'पाठ वा जुनसुकै फाइललाई Base64 मा एन्कोड गर्नुहोस्, सामान्य वा URL-सुरक्षित।',
      keywords: ['base64 encode', 'base64 encoder', 'base64 image', 'data uri', 'base64 बनाउने'],
    },
    'base64-decode': {
      name: 'Base64 डिकोड',
      summary: 'Base64 लाई पाठमा फर्काउनुहोस् वा फाइलका रूपमा डाउनलोड गर्नुहोस्।',
      keywords: ['base64 decode', 'base64 decoder', 'base64 to text', 'base64 to file', 'base64 खोल्ने'],
    },
    'url-encode': {
      name: 'URL एन्कोड',
      summary: 'पाठलाई प्रतिशत-एन्कोड गर्नुहोस् ताकि लिङ्कभित्र सुरक्षित होस्।',
      keywords: ['url encode', 'urlencode', 'percent encoding', 'escape url'],
    },
    'url-decode': {
      name: 'URL डिकोड',
      summary: '%20 र अन्य प्रतिशत-एन्कोड गरिएको पाठ डिकोड गर्नुहोस्।',
      keywords: ['url decode', 'urldecode', 'percent decoding', 'unescape url'],
    },
    'html-entities-encoder': {
      name: 'HTML एन्टिटी एन्कोडर',
      summary: '< > & र उद्धरण चिन्ह एस्केप गर्नुहोस् ताकि पाठ HTML भित्र सुरक्षित होस्।',
      keywords: ['html entity encoder', 'html escape', 'escape html', 'html entities'],
    },
    'html-entities-decoder': {
      name: 'HTML एन्टिटी डिकोडर',
      summary: '&amp; &lt; &#39; जस्ता एन्टिटीलाई पाठमा फर्काउनुहोस्।',
      keywords: ['html entity decoder', 'html unescape', 'unescape html', 'decode entities'],
    },
    'jwt-decoder': {
      name: 'JWT डिकोडर',
      summary: 'JSON Web Token को हेडर र पेलोड कतै नपठाई पढ्नुहोस्।',
      keywords: ['jwt decoder', 'decode jwt', 'jwt', 'bearer token', 'jwt claims'],
    },
    'hash-generator': {
      name: 'ह्यास जेनेरेटर',
      summary: 'जुनसुकै पाठको MD5, SHA-1, SHA-256, SHA-512, SHA-3 र BLAKE3 ह्यास।',
      keywords: ['hash generator', 'md5', 'sha256', 'checksum', 'ह्यास बनाउने'],
    },
    'md5-hash-generator': {
      name: 'MD5 ह्यास जेनेरेटर',
      summary: 'पाठ वा फाइलको MD5 ह्यास पाउनुहोस्।',
      keywords: ['md5 hash', 'md5 generator', 'md5 checksum', 'md5 online'],
    },
    'sha256-hash-generator': {
      name: 'SHA-256 ह्यास जेनेरेटर',
      summary: 'पाठ वा फाइलको SHA-256 ह्यास पाउनुहोस्।',
      keywords: ['sha256 hash', 'sha256 generator', 'sha-256', 'sha256 checksum'],
    },
    'hmac-generator': {
      name: 'HMAC जेनेरेटर',
      summary: 'HMAC-SHA256 र अरूले गोप्य कुञ्जीसहित सन्देशमा हस्ताक्षर गर्नुहोस्।',
      keywords: ['hmac generator', 'hmac sha256', 'keyed hash', 'signature generator'],
    },
    'file-checksum': {
      name: 'फाइल चेकसम जाँचकर्ता',
      summary: 'जुनसुकै फाइलको, गिगाबाइटका फाइलको पनि, ह्यास निकाल्नुहोस् र प्रमाणित गर्नुहोस्।',
      keywords: ['file checksum', 'file hash', 'verify download', 'sha256 file', 'md5 file'],
    },
    'uuid-generator': {
      name: 'UUID जेनेरेटर',
      summary: 'UUID v4 र v7 बनाउनुहोस्, एउटा वा हजारौँ एकैचोटि।',
      keywords: ['uuid generator', 'uuid v4', 'guid generator', 'uuid v7', 'bulk uuid'],
    },
    'nanoid-generator': {
      name: 'NanoID जेनेरेटर',
      summary: 'आफ्नै लम्बाइ र अक्षरमालाका छोटा, URL-सुरक्षित अनियमित आईडी बनाउनुहोस्।',
      keywords: ['nanoid generator', 'nano id', 'short id', 'random string', 'random id generator'],
    },
    'ulid-generator': {
      name: 'ULID जेनेरेटर',
      summary: 'क्रमबद्ध गर्न मिल्ने ULID बनाउनुहोस् र भित्रको समय पढ्नुहोस्।',
      keywords: ['ulid generator', 'ulid', 'sortable id', 'ulid decoder'],
    },
    'unix-timestamp-converter': {
      name: 'Unix टाइमस्ट्याम्प कन्भर्टर',
      summary: 'Unix समयलाई मितिमा र मितिलाई Unix समयमा बदल्नुहोस्, जुनसुकै समय क्षेत्रमा।',
      keywords: [
        'unix timestamp converter',
        'epoch converter',
        'timestamp to date',
        'epoch time',
        'milliseconds',
      ],
    },
    'regex-tester': {
      name: 'रेगेक्स टेस्टर',
      summary: 'रेगुलर एक्सप्रेसन प्रत्यक्ष जाँच्नुहोस्: समूह, व्याख्या र प्रतिस्थापनसहित।',
      keywords: ['regex tester', 'regex', 'regular expression', 'regex explain', 'regex match'],
    },
    'cron-expression-explainer': {
      name: 'क्रोन एक्सप्रेसन व्याख्याता',
      summary: 'क्रोन तालिकालाई शब्दमा बुझाउनुहोस् र अर्को चल्ने समय सूचीबद्ध गर्नुहोस्।',
      keywords: ['cron expression', 'crontab', 'cron generator', 'cron explainer', 'cron helper'],
    },
    'api-tester': {
      name: 'API टेस्टर',
      summary: 'HTTP अनुरोध पठाउनुहोस् र जवाफ पढ्नुहोस्: params, हेडर, बडी, प्रमाणीकरण र cURL।',
      keywords: ['api tester', 'rest client', 'http client', 'test api online', 'curl'],
    },
    'xml-formatter': {
      name: 'XML फर्म्याटर',
      summary: 'XML मिलाउनुहोस् र प्रमाणित गर्नुहोस्।',
      keywords: ['xml formatter', 'xml validator', 'pretty xml', 'xml beautifier'],
    },
    'sql-formatter': {
      name: 'SQL फर्म्याटर',
      summary: 'SQL क्वेरी मिलाउनुहोस् र सानो बनाउनुहोस्।',
      keywords: ['sql formatter', 'sql beautifier', 'pretty sql', 'sql format गर्ने'],
    },
    'code-beautifier': {
      name: 'HTML, CSS र JS ब्युटिफायर',
      summary: 'HTML, CSS र JavaScript मिलाउनुहोस् र सानो बनाउनुहोस्।',
      keywords: ['code beautifier', 'html formatter', 'css formatter', 'js minifier', 'html beautifier'],
    },
    'csv-viewer': {
      name: 'CSV भ्युअर र सम्पादक',
      summary: 'CSV फाइल खोल्नुहोस्, क्रमबद्ध गर्नुहोस्, फिल्टर गर्नुहोस् र सम्पादन गर्नुहोस्।',
      keywords: ['csv viewer', 'csv editor', 'csv खोल्ने', 'csv cleaner', 'open csv online'],
    },
    'csv-charts': {
      name: 'CSV चार्ट',
      summary: 'CSV फाइलबाट छिटो चार्ट बनाउनुहोस्।',
      keywords: ['csv charts', 'chart from csv', 'graph csv', 'csv बाट चार्ट'],
    },
    'mock-data-generator': {
      name: 'नमुना डाटा जेनेरेटर',
      summary: 'JSON वा CSV मा नक्कली नाम, ठेगाना र पङ्क्ति बनाउनुहोस्।',
      keywords: ['mock data generator', 'fake data', 'test data', 'faker', 'dummy data'],
    },
    'http-status-codes': {
      name: 'HTTP स्टेटस कोड',
      summary: 'सबै HTTP स्टेटस कोडको खोज्न मिल्ने सन्दर्भ।',
      keywords: ['http status codes', '404 error', '500 error', 'http errors', 'status code list'],
    },
    'curl-to-code': {
      name: 'cURL बाट कोड',
      summary: 'cURL कमान्डलाई fetch, axios वा Python मा बदल्नुहोस्।',
      keywords: ['curl to code', 'curl to fetch', 'curl to python', 'curl converter'],
    },
    // Color & Design
    'color-picker': {
      name: 'रङ पिकर र कन्भर्टर',
      summary: 'रङ छान्नुहोस् र HEX, RGB, HSL, OKLCH र अरू पाउनुहोस्।',
      keywords: ['color picker', 'colour picker', 'रङ छान्ने', 'color converter', 'eyedropper'],
    },
    'hex-to-rgb': {
      name: 'HEX बाट RGB',
      summary: 'HEX रङ कोडलाई RGB मा बदल्नुहोस्।',
      keywords: ['hex to rgb', 'hex to rgb converter', 'rgb', 'hex rgb बनाउने'],
    },
    'rgb-to-hex': {
      name: 'RGB बाट HEX',
      summary: 'RGB मानलाई HEX रङ कोडमा बदल्नुहोस्।',
      keywords: ['rgb to hex', 'rgb to hex converter', 'hex code', 'rgb hex बनाउने'],
    },
    'hex-to-hsl': {
      name: 'HEX बाट HSL',
      summary: 'HEX रङ कोडलाई HSL मा बदल्नुहोस्।',
      keywords: ['hex to hsl', 'hex to hsl converter', 'hsl', 'hex hsl बनाउने'],
    },
    'oklch-converter': {
      name: 'OKLCH रङ कन्भर्टर',
      summary: 'जुनसुकै रङलाई OKLCH, OKLAB र LCH मा बदल्नुहोस्।',
      keywords: ['oklch converter', 'oklch', 'oklab', 'lch', 'css color 4'],
    },
    'palette-generator': {
      name: 'रङ प्यालेट जेनेरेटर',
      summary: 'एउटा रङबाट मेल खाने रङ प्यालेट बनाउनुहोस्।',
      keywords: [
        'color palette generator',
        'palette generator',
        'color scheme',
        'रङ प्यालेट',
        'complementary colors',
      ],
    },
    'color-palette-from-image': {
      name: 'तस्बिरबाट रङ प्यालेट',
      summary: 'जुनसुकै फोटोबाट मुख्य रङ निकाल्नुहोस्।',
      keywords: [
        'color palette from image',
        'image colors',
        'color extractor',
        'dominant color',
        'फोटोबाट रङ',
      ],
    },
    'gradient-generator': {
      name: 'CSS ग्रेडियन्ट जेनेरेटर',
      summary: 'रेखीय, गोलाकार र कोनिक ग्रेडियन्ट डिजाइन गर्नुहोस् र CSS कपी गर्नुहोस्।',
      keywords: [
        'css gradient generator',
        'gradient generator',
        'linear gradient',
        'conic gradient',
        'gradient background',
      ],
    },
    'contrast-checker': {
      name: 'कन्ट्रास्ट जाँचकर्ता',
      summary: 'पाठ र पृष्ठभूमिका रङ WCAG AA र AAA अनुसार जाँच्नुहोस्।',
      keywords: ['contrast checker', 'wcag contrast', 'color contrast', 'accessibility', 'a11y'],
    },
    'color-shades-generator': {
      name: 'रङ शेड जेनेरेटर',
      summary: 'जुनसुकै रङबाट 50 देखि 950 सम्मको शेड स्केल बनाउनुहोस्।',
      keywords: ['color shades generator', 'tailwind colors', 'tints and shades', 'color scale', 'रङ शेड'],
    },
    'random-color-generator': {
      name: 'अनियमित रङ जेनेरेटर',
      summary: 'राम्रा अनियमित रङ बनाउनुहोस्।',
      keywords: ['random color generator', 'random hex', 'random color', 'अनियमित रङ'],
    },
    'box-shadow-generator': {
      name: 'CSS बक्स शेडो जेनेरेटर',
      summary: 'तहदार, चिल्ला बक्स शेडो बनाउनुहोस् र CSS कपी गर्नुहोस्।',
      keywords: ['box shadow generator', 'css shadow', 'drop shadow', 'layered shadow'],
    },
    'glassmorphism-generator': {
      name: 'ग्लासमोर्फिज्म CSS जेनेरेटर',
      summary: 'ब्याकड्रप ब्लरसहित कुहिरोजस्तो सिसाको प्रभाव बनाउनुहोस्।',
      keywords: ['glassmorphism generator', 'frosted glass', 'backdrop filter', 'glass ui', 'glass css'],
    },
    'px-to-rem': {
      name: 'PX बाट REM कन्भर्टर',
      summary: 'पिक्सेललाई rem मा र rem लाई पिक्सेलमा बदल्नुहोस्।',
      keywords: ['px to rem', 'rem to px', 'css units', 'px rem converter', 'em'],
    },
    'type-scale-calculator': {
      name: 'टाइप स्केल क्याल्कुलेटर',
      summary: 'आधार आकार र अनुपातबाट क्रमिक फन्ट-साइज स्केल बनाउनुहोस्।',
      keywords: ['type scale calculator', 'font size scale', 'modular scale', 'typography scale'],
    },
    // QR & Generators
    'qr-code-generator': {
      name: 'QR कोड जेनेरेटर',
      summary: 'लिङ्क, पाठ, Wi-Fi, सम्पर्क र अरूका लागि QR कोड बनाउनुहोस्। SVG मा डाउनलोड गर्नुहोस्।',
      keywords: ['qr code generator', 'qr code बनाउने', 'create qr', 'qr maker', 'qr code'],
    },
    'url-qr-code': {
      name: 'URL QR कोड जेनेरेटर',
      summary: 'जुनसुकै वेब ठेगानालाई QR कोडमा बदल्नुहोस्।',
      keywords: ['url qr code', 'link qr code', 'website qr', 'लिङ्कको qr'],
    },
    'wifi-qr-code': {
      name: 'Wi-Fi QR कोड जेनेरेटर',
      summary: 'पाहुनालाई QR कोड स्क्यान गरेर तपाईंको Wi-Fi मा जोडिन दिनुहोस्।',
      keywords: ['wifi qr code', 'wifi qr', 'वाइफाइ qr', 'wireless qr', 'network qr'],
    },
    'vcard-qr-code': {
      name: 'vCard QR कोड जेनेरेटर',
      summary: 'QR कोडले आफ्नो सम्पर्क विवरण साझा गर्नुहोस्।',
      keywords: ['vcard qr code', 'contact qr', 'business card qr', 'सम्पर्क qr'],
    },
    'email-qr-code': {
      name: 'इमेल QR कोड जेनेरेटर',
      summary: 'पठाउन तयार इमेल खोल्ने QR कोड बनाउनुहोस्।',
      keywords: ['email qr code', 'mailto qr', 'इमेल qr', 'email qr बनाउने'],
    },
    'sms-qr-code': {
      name: 'SMS QR कोड जेनेरेटर',
      summary: 'टेक्स्ट सन्देश खोल्ने QR कोड बनाउनुहोस्।',
      keywords: ['sms qr code', 'text message qr', 'एसएमएस qr', 'sms qr बनाउने'],
    },
    'qr-code-scanner': {
      name: 'QR कोड स्क्यानर',
      summary: 'क्यामेराले वा तस्बिरबाट QR कोड स्क्यान गर्नुहोस्।',
      keywords: ['qr code scanner', 'qr reader', 'scan qr', 'qr स्क्यान गर्ने', 'qr code पढ्ने'],
    },
    'invoice-generator': {
      name: 'इनभ्वाइस जेनेरेटर',
      summary: 'कर र छुटसहित वस्तुअनुसार इनभ्वाइस बनाउनुहोस्, तपाईंकै उपकरणमा मात्र सुरक्षित।',
      keywords: ['invoice generator', 'invoice maker', 'इनभ्वाइस बनाउने', 'free invoice', 'billing'],
    },
    'receipt-generator': {
      name: 'रसिद जेनेरेटर',
      summary: 'सामान्य रसिद बनाउनुहोस्।',
      keywords: ['receipt generator', 'receipt maker', 'रसिद बनाउने', 'bill maker'],
    },
    'wheel-spinner': {
      name: 'व्हील स्पिनर',
      summary: 'नाम वा विकल्पको चक्का घुमाउनुहोस् र निष्पक्ष अनियमित विजेता पाउनुहोस्।',
      keywords: ['wheel spinner', 'spin the wheel', 'random picker wheel', 'name picker', 'चक्का घुमाउने'],
    },
    'random-name-picker': {
      name: 'अनियमित नाम छनोटकर्ता',
      summary: 'सूचीबाट एक वा धेरै नाम अनियमित रूपमा छान्नुहोस्।',
      keywords: ['random name picker', 'random picker', 'raffle', 'giveaway', 'लकी ड्र'],
    },
    'random-number-generator': {
      name: 'अनियमित संख्या जेनेरेटर',
      summary: 'जुनसुकै दायरामा अनियमित संख्या, दोहोरिने वा नदोहोरिने।',
      keywords: ['random number generator', 'rng', 'अनियमित संख्या', 'random integer', 'lottery numbers'],
    },
    'dice-roller': {
      name: 'पासा रोलर',
      summary: 'd6, d20 वा 3d8+2 जस्ता जुनसुकै पासा फाल्नुहोस्।',
      keywords: ['dice roller', 'roll dice', 'पासा फाल्ने', 'd20', 'dnd dice'],
    },
    'coin-flip': {
      name: 'सिक्का उफार्ने',
      summary: 'निष्पक्ष सिक्का एक पटक वा धेरै पटक उफार्नुहोस्।',
      keywords: ['coin flip', 'flip a coin', 'heads or tails', 'सिक्का उफार्ने', 'चिट्ठा'],
    },
    'team-generator': {
      name: 'अनियमित टोली जेनेरेटर',
      summary: 'नामको सूचीलाई निष्पक्ष अनियमित टोलीमा बाँड्नुहोस्।',
      keywords: ['team generator', 'random team generator', 'team picker', 'random groups', 'टोली बनाउने'],
    },
    'utm-link-builder': {
      name: 'UTM लिङ्क बिल्डर',
      summary: 'जुनसुकै लिङ्कमा UTM ट्र्याकिङ प्यारामिटर थप्नुहोस्।',
      keywords: ['utm link builder', 'utm builder', 'campaign url', 'tracking link', 'utm generator'],
    },
    'tracking-link-cleaner': {
      name: 'ट्र्याकिङ लिङ्क सफा गर्ने',
      summary: 'लिङ्कबाट utm_, fbclid र gclid ट्र्याकिङ हटाउनुहोस्।',
      keywords: ['tracking link cleaner', 'remove utm', 'clean url', 'strip tracking', 'लिङ्क सफा गर्ने'],
    },
    'calendar-event-generator': {
      name: 'क्यालेन्डर इभेन्ट (ICS) जेनेरेटर',
      summary: 'जुनसुकै क्यालेन्डरमा कार्यक्रम थप्ने .ics फाइल बनाउनुहोस्।',
      keywords: ['ics generator', 'calendar event generator', 'ics file', 'add to calendar', 'icalendar'],
    },
    'barcode-generator': {
      name: 'बारकोड जेनेरेटर',
      summary: 'Code 128, EAN र UPC बारकोड बनाउनुहोस्।',
      keywords: ['barcode generator', 'barcode बनाउने', 'ean', 'upc', 'code128'],
    },
    'signature-maker': {
      name: 'हस्ताक्षर मेकर',
      summary: 'हस्ताक्षर कोर्नुहोस् वा टाइप गर्नुहोस् र पारदर्शी PNG डाउनलोड गर्नुहोस्।',
      keywords: ['signature maker', 'signature generator', 'e-signature', 'सही बनाउने', 'online signature'],
    },
    // Privacy & Security
    'password-generator': {
      name: 'पासवर्ड जेनेरेटर',
      summary: 'ब्राउजरको सुरक्षित अनियमित जेनेरेटरले बलियो अनियमित पासवर्ड बनाउनुहोस्।',
      keywords: [
        'password generator',
        'strong password',
        'पासवर्ड बनाउने',
        'random password',
        'secure password',
      ],
    },
    'password-strength-checker': {
      name: 'पासवर्ड मजबुती जाँच',
      summary: 'पासवर्ड कतै नपठाई त्यो कति समय टिक्छ पत्ता लगाउनुहोस्।',
      keywords: [
        'password strength checker',
        'password checker',
        'पासवर्ड जाँच',
        'password test',
        'how strong',
      ],
    },
    'passphrase-generator': {
      name: 'पासफ्रेज जेनेरेटर',
      summary: 'अनियमित शब्दबाट सम्झन सजिलो पासफ्रेज बनाउनुहोस्।',
      keywords: ['passphrase generator', 'diceware', 'word password', 'memorable password', 'पासफ्रेज'],
    },
    'api-key-generator': {
      name: 'API कुञ्जी र सिक्रेट जेनेरेटर',
      summary: 'hex, Base64 वा अक्षर-संख्यामा अनियमित टोकन बनाउनुहोस्।',
      keywords: ['api key generator', 'token generator', 'secret key generator', 'random hex', 'api token'],
    },
    'text-encryptor': {
      name: 'पाठ इन्क्रिप्ट र डिक्रिप्ट',
      summary: 'AES-256 ले सन्देशलाई पासवर्डले इन्क्रिप्ट गर्नुहोस्। अनलाइन केही पठाइँदैन।',
      keywords: ['text encryptor', 'encrypt text', 'decrypt text', 'aes encryption', 'secure message'],
    },
    'file-encryptor': {
      name: 'फाइल इन्क्रिप्ट र डिक्रिप्ट',
      summary: 'ब्राउजरमै AES-256 ले जुनसुकै फाइलमा पासवर्ड लगाउनुहोस्।',
      keywords: ['file encryptor', 'encrypt file', 'password protect file', 'decrypt file', 'फाइलमा पासवर्ड'],
    },
    'metadata-cleaner': {
      name: 'मेटाडाटा सफा गर्ने',
      summary: 'तस्बिर, PDF र Office फाइलबाट लुकेको मेटाडाटा हटाउनुहोस्।',
      keywords: ['metadata cleaner', 'remove metadata', 'clean file', 'मेटाडाटा हटाउने'],
    },
    'browser-privacy-check': {
      name: 'ब्राउजर गोपनीयता जाँच',
      summary: 'तपाईंको ब्राउजरले तपाईंबारे के देखाउँछ हेर्नुहोस्।',
      keywords: ['browser privacy check', 'browser fingerprint', 'what is my browser', 'गोपनीयता जाँच'],
    },
    'network-proof-badge': {
      name: 'नेटवर्क प्रमाण',
      summary: 'टुल चलाउँदा केही अपलोड भइरहेको छैन भन्ने प्रत्यक्ष प्रमाण।',
      keywords: ['network proof', 'no upload', 'privacy proof', 'अपलोड नहुने'],
    },
    // Time & Focus
    'pomodoro-timer': {
      name: 'पोमोडोरो टाइमर',
      summary: 'ब्राउजरमै ध्यान र विश्रामका चक्र, हरेकको अन्त्यमा आवाजसहित।',
      keywords: ['pomodoro timer', 'pomodoro technique', 'study timer', 'focus timer', '25 minute timer'],
    },
    'countdown-timer': {
      name: 'काउन्टडाउन टाइमर',
      summary: 'कुनै मितिसम्म उल्टो गन्ती गर्नुहोस् र कार्यक्रमको नामसहित लिङ्क साझा गर्नुहोस्।',
      keywords: ['countdown timer', 'countdown to date', 'काउन्टडाउन', 'days until', 'event countdown'],
    },
    'online-timer': {
      name: 'अनलाइन टाइमर',
      summary: 'मिनेट वा घण्टाको टाइमर राख्नुहोस्, रोक्न मिल्ने र अलार्मसहित।',
      keywords: ['online timer', 'timer', 'टाइमर', 'alarm timer', 'set a timer'],
    },
    'world-clock': {
      name: 'विश्व घडी',
      summary: 'जुनसुकै सहरको समय एकैचोटि अगल-बगल हेर्नुहोस्।',
      keywords: ['world clock', 'विश्व घडी', 'time in cities', 'current time around the world', 'clock'],
    },
    'time-zone-converter': {
      name: 'समय क्षेत्र कन्भर्टर',
      summary: 'एउटा क्षेत्रको समयलाई अर्कोमा बदल्नुहोस्, डेलाइट सेभिङ मिलाएर।',
      keywords: [
        'time zone converter',
        'timezone converter',
        'समय क्षेत्र',
        'convert time',
        'nepal time converter',
      ],
    },
    'meeting-planner': {
      name: 'बैठक योजनाकार',
      summary: 'विभिन्न समय क्षेत्रमा सबैलाई मिल्ने घण्टा पत्ता लगाउनुहोस्।',
      keywords: [
        'meeting planner',
        'best time to meet',
        'overlap hours',
        'बैठकको समय',
        'schedule across timezones',
      ],
    },
    stopwatch: {
      name: 'स्टपवाच',
      summary: 'ल्यापसहितको स्टपवाच जुन पृष्ठभूमिमा पनि गनिरहन्छ।',
      keywords: ['stopwatch', 'online stopwatch', 'स्टपवाच', 'lap timer', 'timer with laps'],
    },
    'scratchpad-notes': {
      name: 'स्क्र्याचप्याड नोट',
      summary: 'टाइप गर्दै जाँदा सेभ हुने नोट लेख्नुहोस्, markdown सहित। ती तपाईंको उपकरण छोड्दैनन्।',
      keywords: ['scratchpad notes', 'online notepad', 'quick notes', 'नोटप्याड', 'text pad'],
    },
    'todo-kanban-board': {
      name: 'टु-डु र कानबान बोर्ड',
      summary: 'आफ्नै उपकरणमा रहने बोर्डमा कामलाई स्तम्भबीच सार्नुहोस्।',
      keywords: ['kanban board', 'to do list', 'task board', 'कानबान', 'trello alternative'],
    },
    'ambient-sounds': {
      name: 'ध्यान केन्द्रित गर्ने वातावरणीय आवाज',
      summary: 'एकाग्र हुन मद्दत गर्ने वर्षा, नोइज र बाइनरल बिट्स।',
      keywords: ['ambient sounds', 'white noise', 'rain sounds', 'focus music', 'binaural beats'],
    },
  },
}
