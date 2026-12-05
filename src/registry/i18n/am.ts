import type { RegistryTranslation } from './types'

export const am: RegistryTranslation = {
  categories: {
    pdf: {
      name: 'PDF',
      blurb: 'PDF ያዋህዱ፣ ይከፋፍሉ፣ ያሳንሱና ይፈርሙ',
    },
    image: {
      name: 'ምስል',
      blurb: 'ፎቶዎችን ይቀይሩ፣ ያሳንሱ፣ መጠን ይለውጡና ያጽዱ',
    },
    media: {
      name: 'ቪዲዮና ድምፅ',
      blurb: 'ቪዲዮና ድምፅን ይከርክሙ፣ ይቀይሩና ያጭምቁ',
    },
    convert: {
      name: 'መቀየሪያና ማህደር',
      blurb: 'ፎርማት ይቀይሩ፤ ፋይሎችን ዚፕ ያድርጉ ወይም ይፍቱ',
    },
    writing: {
      name: 'ጽሑፍ',
      blurb: 'ጽሑፍን ይቁጠሩ፣ ያወዳድሩ፣ ያስተካክሉና ምንጭ ይጥቀሱ',
    },
    latex: {
      name: 'LaTeX',
      blurb: 'LaTeX ን በአሳሽዎ ይጻፉ፣ ያጠናቅሩና ይመልከቱ',
    },
    study: {
      name: 'ጥናት',
      blurb: 'ውጤት፣ ፍላሽ ካርዶችና የጥናት መሣሪያዎች',
    },
    calc: {
      name: 'ማስሊያዎች',
      blurb: 'ሂሳብ፣ አሃዶች፣ መቶኛና ቀኖች',
    },
    dev: {
      name: 'ዳታና ገንቢ',
      blurb: 'JSON፣ ኢንኮደሮች፣ ሃሾችና ሌሎችም',
    },
    color: {
      name: 'ቀለምና ዲዛይን',
      blurb: 'ቀለሞችን ይምረጡ፣ ይቀይሩና ይፈትሹ',
    },
    generate: {
      name: 'QR እና ማመንጫዎች',
      blurb: 'QR ኮዶች፣ ኢንቮይሶች፣ ደረሰኞችና የዘፈቀደ መራጮች',
    },
    privacy: {
      name: 'ግላዊነትና ደህንነት',
      blurb: 'የይለፍ ቃሎችና የግል ፋይሎች',
    },
    time: {
      name: 'ጊዜና ትኩረት',
      blurb: 'ሰዓት ቆጣሪዎች፣ የሰዓት ሰቆችና ማስታወሻዎች',
    },
  },
  tools: {
    // PDF
    'merge-pdf': {
      name: 'PDF ማዋሃድ',
      summary: 'ብዙ PDF ፋይሎችን በፈለጉት ቅደም ተከተል ወደ አንድ ፋይል ያዋህዱ።',
      keywords: ['pdf አዋህድ', 'merge pdf', 'pdf ማገናኘት', 'pdf ፋይሎችን ማጣመር', 'ብዙ pdf ወደ አንድ'],
    },
    'split-pdf': {
      name: 'PDF መከፋፈል',
      summary: 'PDF ን በገጽ ክልል፣ በየ N ገጹ ወይም በየገጹ አንድ ፋይል ይከፋፍሉ።',
      keywords: ['pdf መከፋፈል', 'split pdf', 'pdf መቁረጥ', 'pdf መለያየት', 'pdf ገጾችን መለየት'],
    },
    'organize-pdf': {
      name: 'PDF ማደራጀት',
      summary: 'ገጾችን በገጽ ፍርግርግ ላይ ያስተካክሉ፣ ያሽከርክሩ፣ ይሰርዙ ወይም ይቅዱ።',
      keywords: ['pdf ገጾችን ማስተካከል', 'organize pdf', 'pdf ገጽ ቅደም ተከተል', 'ገጽ መቅዳት'],
    },
    'reorder-pdf-pages': {
      name: 'PDF ገጾችን ቅደም ተከተል መቀየር',
      summary: 'የPDF ገጾችን ጎትተው በአዲስ ቅደም ተከተል ያስቀምጡ።',
      keywords: ['pdf ገጾችን ማንቀሳቀስ', 'reorder pdf', 'የገጽ ቅደም ተከተል ለውጥ', 'pdf ገጽ ማስተካከል'],
    },
    'rotate-pdf': {
      name: 'PDF ማሽከርከር',
      summary: 'የPDF ሁሉንም ወይም የተወሰኑ ገጾችን በ90፣ 180 ወይም 270 ዲግሪ ያዙሩ።',
      keywords: ['pdf ማዞር', 'rotate pdf', 'pdf ገጽ ማዞር', 'የተገለበጠ pdf ማስተካከል'],
    },
    'delete-pdf-pages': {
      name: 'የPDF ገጾችን መሰረዝ',
      summary: 'የማይፈልጓቸውን ገጾች ከPDF ያስወግዱ።',
      keywords: ['pdf ገጽ ማጥፋት', 'delete pdf pages', 'pdf ገጽ ማስወገድ', 'remove pages from pdf'],
    },
    'extract-pdf-pages': {
      name: 'የPDF ገጾችን ማውጣት',
      summary: 'የመረጧቸውን ገጾች ብቻ እንደ አዲስ PDF ያስቀምጡ።',
      keywords: ['pdf ገጽ መምረጥ', 'extract pdf pages', 'pdf ገጽ መለየት', 'አንድ ገጽ ከpdf ማውጣት'],
    },
    'add-page-numbers-to-pdf': {
      name: 'በPDF ላይ የገጽ ቁጥር ማስገባት',
      summary: 'ለPDF ገጾች እንደ 3 / 10፣ i፣ ii፣ iii ወይም A፣ B፣ C ያሉ ቁጥሮችን በፈለጉት ቦታ ይስጡ።',
      keywords: ['pdf ገጽ ቁጥር', 'add page numbers to pdf', 'ገጽ ቁጥር መስጠት', 'pdf ቁጥር መጨመር', 'የገጽ ግርጌ ቁጥር'],
    },
    'watermark-pdf': {
      name: 'በPDF ላይ የውሃ ምልክት ማድረግ',
      summary: 'በPDF ገጾች ላይ ጽሑፍ ወይም አርማ ያስቀምጡ፤ አንድ ጊዜ ወይም ደጋግሞ፣ ግልጽነቱንና ማዕዘኑን እያስተካከሉ።',
      keywords: ['pdf watermark', 'pdf ላይ ማህተም', 'pdf ላይ ጽሑፍ መጨመር', 'አርማ በpdf ላይ', 'ሚስጥራዊ ማህተም'],
    },
    'reverse-pdf-pages': {
      name: 'የPDF ገጾችን መገልበጥ',
      summary: 'የPDF ገጽ ቅደም ተከተልን ገልብጠው የመጨረሻው ገጽ መጀመሪያ እንዲሆን ያድርጉ።',
      keywords: ['pdf ገጾችን መቀልበስ', 'reverse pdf', 'የገጽ ቅደም ተከተል መገልበጥ', 'የመጨረሻ ገጽ መጀመሪያ'],
    },
    'n-up-pdf': {
      name: 'PDF N-Up (በአንድ ወረቀት ብዙ ገጽ)',
      summary: 'ወረቀት ለመቆጠብ 2፣ 4፣ 6 ወይም 9 የPDF ገጾችን በአንድ ወረቀት ላይ ያትሙ።',
      keywords: ['በአንድ ወረቀት ብዙ ገጽ', 'pdf n-up', 'ገጾችን ማጣመር', '2 up', '4 up'],
    },
    'pdf-to-booklet': {
      name: 'PDF ወደ ቡክሌት',
      summary: 'በሁለት ጎን የታተመው ወረቀት እንደ ቡክሌት እንዲታጠፍ ገጾቹን ያስተካክሉ።',
      keywords: ['ቡክሌት ማተም', 'pdf booklet', 'መጽሐፍ ማተም', 'pdf ወደ ትንሽ መጽሐፍ'],
    },
    'flatten-pdf': {
      name: 'PDF ጠፍጣፋ ማድረግ',
      summary: 'የቅጽ መስኮችን ወደ ተራ የገጽ ይዘት ይቀይሩ፣ ማንም እንዳያስተካክላቸው።',
      keywords: ['pdf form መቆለፍ', 'flatten pdf', 'pdf ቅጽ መቆለፍ', 'የሚሞላ ቅጽ ማስወገድ'],
    },
    'split-pdf-odd-even': {
      name: 'PDF ወደ ጎዶሎና ጥንድ ገጾች መከፋፈል',
      summary: 'የPDF ጎዶሎ ገጾችንና ጥንድ ገጾችን እንደ ሁለት ፋይል ያስቀምጡ።',
      keywords: ['ጎዶሎ ገጾች', 'ጥንድ ገጾች', 'odd even pdf', 'pdf odd pages', 'duplex ማተም'],
    },
    'bates-numbering-pdf': {
      name: 'Bates ቁጥር በPDF',
      summary: 'እንደ DOC-000123 ያሉ ተከታታይ የሰነድ ቁጥሮችን በእያንዳንዱ ገጽ ላይ ያትሙ።',
      keywords: ['bates stamp', 'የሰነድ ቁጥር', 'የሕግ ሰነድ ቁጥር', 'bates numbering pdf'],
    },
    'image-to-pdf': {
      name: 'ምስል ወደ PDF',
      summary: 'JPG፣ PNG እና WebP ምስሎችን ወደ አንድ PDF ይቀይሩ።',
      keywords: ['ፎቶ ወደ pdf', 'image to pdf', 'ምስል pdf ማድረግ', 'ፎቶዎችን ወደ pdf መቀየር'],
    },
    'jpg-to-pdf': {
      name: 'JPG ወደ PDF',
      summary: 'JPG ፎቶዎችን ወደ PDF ይቀይሩ፤ የገጽ መጠንና ህዳግ ያስተካክሉ።',
      keywords: ['jpeg ወደ pdf', 'jpg to pdf', 'ፎቶ ወደ pdf', 'jpg pdf ማድረግ'],
    },
    'png-to-pdf': {
      name: 'PNG ወደ PDF',
      summary: 'PNG ምስሎችን ወደ PDF ይቀይሩ፤ የገጽ መጠንና ህዳግ ያስተካክሉ።',
      keywords: ['png to pdf', 'ስክሪንሾት ወደ pdf', 'png pdf ማድረግ'],
    },
    'pdf-to-jpg': {
      name: 'PDF ወደ JPG',
      summary: 'እያንዳንዱን የPDF ገጽ እንደ JPG ምስል በZIP ያስቀምጡ።',
      keywords: ['pdf to jpg', 'pdf ወደ jpeg', 'pdf ወደ ምስል', 'pdf ወደ ፎቶ መቀየር'],
    },
    'pdf-to-png': {
      name: 'PDF ወደ PNG',
      summary: 'እያንዳንዱን የPDF ገጽ እንደ ጥርት ያለ PNG ምስል በZIP ያስቀምጡ።',
      keywords: ['pdf to png', 'pdf ወደ ምስል', 'pdf ስክሪንሾት', 'pdf ወደ ፎቶ'],
    },
    'pdf-to-webp': {
      name: 'PDF ወደ WebP',
      summary: 'እያንዳንዱን የPDF ገጽ እንደ ትንሽ WebP ምስል በZIP ያስቀምጡ።',
      keywords: ['pdf to webp', 'pdf ወደ ምስል', 'pdf ወደ ፎቶ', 'pdf ወደ webp መቀየር'],
    },
    'unlock-pdf': {
      name: 'PDF መክፈት',
      summary: 'የPDF የይለፍ ቃልን ወይም የማተምና የመቅዳት ገደቦችን ያስወግዱ።',
      keywords: ['pdf password ማስወገድ', 'unlock pdf', 'pdf የይለፍ ቃል መክፈት', 'pdf ገደብ ማስወገድ', 'የተጠበቀ pdf መክፈት'],
    },
    'protect-pdf': {
      name: 'PDF መጠበቅ',
      summary: 'PDF ን በAES-256 ምስጠራ በይለፍ ቃል ይቆልፉ።',
      keywords: ['pdf password', 'protect pdf', 'pdf መቆለፍ', 'pdf በይለፍ ቃል መጠበቅ', 'pdf ምስጠራ'],
    },
    'compress-pdf': {
      name: 'PDF ማጭመቅ',
      summary: 'PDF ን ያሳንሱ፦ ጥራት ሳይቀንስ፣ ፎቶዎችን በማሳነስ ወይም ወደሚፈልጉት መጠን።',
      keywords: ['compress pdf', 'pdf መጠን መቀነስ', 'pdf ማሳነስ', 'pdf ፋይል ማሳነስ', 'pdf ለኢሜይል ማሳነስ'],
    },
    'compress-pdf-to-1mb': {
      name: 'PDF ወደ 1 MB ማጭመቅ',
      summary: 'PDF ከ1 MB በታች እስኪሆን ድረስ ያሳንሱ፤ ለቅጾችና ለመስቀል ይጠቅማል።',
      keywords: ['pdf ከ1mb በታች', 'compress pdf to 1mb', 'pdf ወደ 1 mb ማሳነስ', 'የመስቀል ገደብ'],
    },
    'compress-pdf-to-200kb': {
      name: 'PDF ወደ 200 KB ማጭመቅ',
      summary: 'PDF ከ200 KB በታች እስኪሆን ድረስ ያሳንሱ፤ ጥብቅ ለሆኑ የመስቀል ገደቦች።',
      keywords: ['pdf ከ200kb በታች', 'compress pdf to 200kb', 'pdf ወደ 200 kb ማሳነስ', 'ለማመልከቻ pdf መስቀል'],
    },
    'pdf-to-text': {
      name: 'PDF ወደ ጽሑፍ',
      summary: 'ከPDF ውስጥ መምረጥ የሚቻል ጽሑፍን በገጽ በገጽ ይቅዱ።',
      keywords: ['pdf ጽሑፍ ማውጣት', 'pdf to text', 'pdf ወደ txt', 'ከpdf ጽሑፍ መቅዳት', 'pdf ማንበብ'],
    },
    'sign-pdf': {
      name: 'PDF መፈረም',
      summary: 'ፊርማዎን ይሳሉ ወይም ይስቀሉና በPDF ገጽ ላይ ያስቀምጡ።',
      keywords: ['pdf ፊርማ', 'sign pdf', 'ፊርማ መጨመር', 'ሰነድ መፈረም', 'e-signature'],
    },
    'edit-pdf-metadata': {
      name: 'የPDF ሜታዳታ ማስተካከል',
      summary: 'የPDF ርዕስ፣ ደራሲና ጉዳይ ይመልከቱ እና ይቀይሩ።',
      keywords: ['pdf properties', 'pdf metadata', 'ደራሲ መቀየር', 'የሰነድ መረጃ', 'pdf ርዕስ መቀየር'],
    },
    'remove-pdf-metadata': {
      name: 'የPDF ሜታዳታ ማስወገድ',
      summary: 'ከማጋራትዎ በፊት ደራሲን፣ ሶፍትዌርንና ቀኖችን ከPDF ያጥፉ።',
      keywords: ['metadata ማጽዳት', 'remove pdf metadata', 'pdf የግል መረጃ ማጥፋት', 'ማንነት መደበቅ', 'ግላዊነት'],
    },
    'pdf-page-counter': {
      name: 'የPDF ገጽ ቆጣሪ',
      summary: 'የPDF ገጾችን ይቁጠሩ እና የገጹን መጠን ይመልከቱ።',
      keywords: ['pdf ስንት ገጽ', 'pdf page count', 'የገጽ ብዛት', 'pdf መረጃ', 'pdf መጠን'],
    },
    'pdf-to-word': {
      name: 'PDF ወደ Word',
      summary: 'PDF ን ሊስተካከል ወደሚችል የWord ሰነድ ይቀይሩ (ጽሑፍና መሠረታዊ አቀማመጥ)።',
      keywords: ['pdf to word', 'pdf ወደ docx', 'pdf ወደ ዎርድ', 'pdf ማስተካከል', 'ወደ word መቀየር'],
    },
    'word-to-pdf': {
      name: 'Word ወደ PDF',
      summary: 'የWord ሰነድን ከርዕሶቹ፣ ዝርዝሮቹ፣ ሰንጠረዦቹና ምስሎቹ ጋር ወደ PDF ይቀይሩ።',
      keywords: ['word to pdf', 'docx ወደ pdf', 'doc ወደ pdf', 'ዎርድ ወደ pdf', 'word ሰነድ ወደ pdf'],
    },
    'document-scanner': {
      name: 'የሰነድ ስካነር',
      summary: 'ወረቀትን በካሜራ ይቃኙ፤ ገጾቹን ያስተካክሉ፣ ያጽዱና እንደ አንድ PDF ያስቀምጡ።',
      keywords: ['ሰነድ ስካን', 'document scanner', 'በስልክ ስካን ማድረግ', 'scan to pdf', 'ካሜራ ስካነር', 'ደረሰኝ ስካን'],
    },
    'ocr-pdf': {
      name: 'PDF OCR',
      summary: 'የተቃኘ PDF ን ሊፈለግና ሊቀዳ የሚችል ያድርጉ። በመሣሪያዎ ላይ 17 ቋንቋዎችን ያነባል።',
      keywords: ['ocr', 'የተቃኘ pdf', 'ምስል ወደ ጽሑፍ', 'ጽሑፍ ማንበብ', 'searchable pdf', 'ከስካን ጽሑፍ መቅዳት'],
    },
    'pdf-editor': {
      name: 'PDF አርታዒ',
      summary: 'በPDF ውስጥ ቃላትን ያስተካክሉ፣ ምልክት ያድርጉ፣ ይፈርሙ፣ የግል ክፍሎችን ይሸፍኑ እና ገጾችን ያደራጁ።',
      keywords: ['pdf editor', 'pdf ማስተካከል', 'pdf ላይ ጽሑፍ መጨመር', 'pdf ማድመቅ', 'edit pdf'],
    },
    'crop-pdf': {
      name: 'PDF መከርከም',
      summary: 'የPDF ገጾችን ህዳግ ይከርክሙ።',
      keywords: ['crop pdf', 'pdf ህዳግ መቁረጥ', 'pdf ገጽ መቀነስ', 'pdf መጠን መቀየር'],
    },
    'redact-pdf': {
      name: 'PDF መሸፈን (Redact)',
      summary: 'በPDF ውስጥ የግል ጽሑፎችንና ክፍሎችን እስከመጨረሻው በጥቁር ይሸፍኑ።',
      keywords: ['redact pdf', 'ጽሑፍ መደበቅ', 'pdf ላይ ጥቁር ማድረግ', 'ከpdf ጽሑፍ ማጥፋት', 'ምስጢራዊ መረጃ መሸፈን'],
    },
    'compare-pdfs': {
      name: 'PDF ማወዳደር',
      summary: 'በሁለት የPDF ስሪቶች መካከል ያሉ የቃልና የገጽ ለውጦችን ያግኙ።',
      keywords: ['compare pdf', 'pdf ልዩነት', 'ሁለት pdf ማወዳደር', 'pdf diff', 'በpdf መካከል ያሉ ለውጦች'],
    },
    // Image
    'image-converter': {
      name: 'ምስል መቀየሪያ',
      summary: 'በJPG፣ PNG፣ WebP፣ AVIF፣ BMP እና ICO መካከል ይቀይሩ። ምንም አይሰቀልም።',
      keywords: [
        'ምስል መቀየር',
        'image converter',
        'የፎቶ ፎርማት መቀየር',
        'ፎቶ መቀየሪያ',
        'convert image',
        'jpeg png webp',
      ],
    },
    'heic-to-jpg': {
      name: 'HEIC ወደ JPG',
      summary: 'የiPhone HEIC ፎቶዎችን በየትኛውም ቦታ ሊከፈት ወደሚችል JPG ይቀይሩ።',
      keywords: ['heic to jpg', 'heic ወደ jpeg', 'የአይፎን ፎቶ', 'heif', 'heic መቀየር'],
    },
    'heic-to-png': {
      name: 'HEIC ወደ PNG',
      summary: 'የiPhone HEIC ፎቶዎችን ጥራት ሳይቀንስ ወደ PNG ይቀይሩ።',
      keywords: ['heic to png', 'heif ወደ png', 'የአይፎን ፎቶ', 'heic መቀየር'],
    },
    'png-to-jpg': {
      name: 'PNG ወደ JPG',
      summary: 'PNG ን ወደ ያነሰ JPG ይቀይሩ፤ ለግልጽነት ዳራ ይጨመራል።',
      keywords: ['png to jpg', 'png ወደ jpeg', 'png መቀየር', 'png ማሳነስ'],
    },
    'jpg-to-png': {
      name: 'JPG ወደ PNG',
      summary: 'JPG ፎቶዎችን ጥራት ሳይቀንስ ወደ PNG ይቀይሩ።',
      keywords: ['jpg to png', 'jpeg ወደ png', 'jpg መቀየር'],
    },
    'webp-to-jpg': {
      name: 'WebP ወደ JPG',
      summary: 'WebP ምስሎችን በሁሉም መተግበሪያ ወደሚሠራ JPG ይቀይሩ።',
      keywords: ['webp to jpg', 'webp ወደ jpeg', 'webp መቀየር'],
    },
    'webp-to-png': {
      name: 'WebP ወደ PNG',
      summary: 'WebP ምስሎችን ግልጽነታቸውን እንደያዙ ወደ PNG ይቀይሩ።',
      keywords: ['webp to png', 'webp መቀየር', 'webp ወደ ምስል'],
    },
    'png-to-webp': {
      name: 'PNG ወደ WebP',
      summary: 'PNG ፋይሎችን ግልጽነታቸውን እንደያዙ በWebP በጣም ያሳንሱ።',
      keywords: ['png to webp', 'png ማሳነስ', 'png መቀየር'],
    },
    'jpg-to-webp': {
      name: 'JPG ወደ WebP',
      summary: 'JPG ፎቶዎችን ወደ ያነሱ WebP ፋይሎች ይቀይሩ።',
      keywords: ['jpg to webp', 'jpeg ወደ webp', 'jpg መቀየር'],
    },
    'avif-to-jpg': {
      name: 'AVIF ወደ JPG',
      summary: 'AVIF ምስሎችን በሁሉም ቦታ ወደሚከፈት JPG ይቀይሩ።',
      keywords: ['avif to jpg', 'avif ወደ jpeg', 'avif መቀየር'],
    },
    'avif-to-png': {
      name: 'AVIF ወደ PNG',
      summary: 'AVIF ምስሎችን ወደ PNG ይቀይሩ።',
      keywords: ['avif to png', 'avif መቀየር', 'avif ወደ ምስል'],
    },
    'jpg-to-avif': {
      name: 'JPG ወደ AVIF',
      summary: 'ፎቶዎችን በAVIF፣ በጣም ትንሹ የድር ምስል ፎርማት ያሳንሱ።',
      keywords: ['jpg to avif', 'png ወደ avif', 'ወደ avif መቀየር'],
    },
    'gif-to-png': {
      name: 'GIF ወደ PNG',
      summary: 'የGIF የመጀመሪያውን ፍሬም እንደ PNG ያስቀምጡ።',
      keywords: ['gif to png', 'gif ወደ jpg', 'የgif ፍሬም'],
    },
    'bmp-to-png': {
      name: 'BMP ወደ PNG',
      summary: 'አሮጌ BMP ምስሎችን ወደ ትንሽ PNG ይቀይሩ።',
      keywords: ['bmp to png', 'bmp ወደ jpg', 'bitmap'],
    },
    'image-to-bmp': {
      name: 'ምስል ወደ BMP',
      summary: 'ማንኛውንም ምስል ወደ 24-ቢት BMP ፋይል ይቀይሩ።',
      keywords: ['image to bmp', 'png ወደ bmp', 'jpg ወደ bmp'],
    },
    'image-to-ico': {
      name: 'ምስል ወደ ICO',
      summary: 'ከማንኛውም ምስል የWindows ወይም የአሳሽ አዶ (ICO) ያዘጋጁ።',
      keywords: ['image to ico', 'png ወደ ico', 'jpg ወደ ico', 'አዶ ማዘጋጃ', 'icon maker'],
    },
    'compress-image': {
      name: 'ምስል ማጭመቅ',
      summary: 'JPG፣ PNG፣ WebP እና AVIF ፋይሎችን ያሳንሱ፤ ከማጭመቅ በፊትና በኋላ ያለውን መጠን ይመልከቱ።',
      keywords: ['compress image', 'ምስል ማሳነስ', 'የፎቶ መጠን መቀነስ', 'image compressor', 'ፎቶ ማጭመቅ'],
    },
    'batch-compress-images': {
      name: 'ብዙ ምስሎችን በአንድ ላይ ማጭመቅ',
      summary: 'ብዙ ፎቶዎችን በአንድ ጊዜ ያሳንሱና በZIP በአንድ ላይ ያውርዱ።',
      keywords: ['ብዙ ምስሎች ማጭመቅ', 'bulk image compressor', 'ብዙ ፎቶ ማሳነስ', 'compress multiple images'],
    },
    'compress-jpg': {
      name: 'JPG ማጭመቅ',
      summary: 'JPG ፎቶዎችን በMozJPEG ጥራታቸውን ጠብቀው ያሳንሱ።',
      keywords: ['compress jpg', 'jpeg ማጭመቅ', 'jpg ማሳነስ', 'jpg መጠን መቀነስ'],
    },
    'compress-png': {
      name: 'PNG ማጭመቅ',
      summary: 'ጥራት የማይቀንስ PNG ማሳነሻ፦ ፋይሉ ያነሰ፣ ፒክሰሎቹ ተመሳሳይ።',
      keywords: ['compress png', 'png ማሳነስ', 'png መጠን መቀነስ', 'png optimizer'],
    },
    'compress-webp': {
      name: 'WebP ማጭመቅ',
      summary: 'WebP ምስሎችን ያሳንሱና መጠኑን ያወዳድሩ።',
      keywords: ['compress webp', 'webp ማሳነስ', 'webp መጠን መቀነስ'],
    },
    'compress-image-to-100kb': {
      name: 'ምስል ወደ 100 KB ማጭመቅ',
      summary: 'ምስልን ከ100 KB በታች ያሳንሱ፤ በሚቻለው ከፍተኛ ጥራት።',
      keywords: ['image to 100kb', 'ምስል ከ100kb በታች', 'ፎቶ ወደ 100 kb ማሳነስ', 'reduce image to 100kb'],
    },
    'compress-image-to-200kb': {
      name: 'ምስል ወደ 200 KB ማጭመቅ',
      summary: 'ምስልን ከ200 KB በታች ያሳንሱ፤ በሚቻለው ከፍተኛ ጥራት።',
      keywords: ['image to 200kb', 'ምስል ከ200kb በታች', 'ፎቶ ወደ 200 kb ማሳነስ'],
    },
    'resize-image': {
      name: 'ምስል መጠን መቀየር',
      summary: 'ፎቶዎችን በፒክሰል፣ በመቶኛ ወይም በተዘጋጀ መጠን፣ አንድም ሆነ ብዙ በአንድ ላይ ይቀይሩ።',
      keywords: ['resize image', 'image resizer', 'የፎቶ መጠን መቀየር', 'ምስል ማሳነስ', 'ፎቶ ማስፋት'],
    },
    'batch-resize-images': {
      name: 'ብዙ ምስሎችን መጠን መቀየር',
      summary: 'ብዙ ፎቶዎችን በአንድ ጊዜ ወደ አንድ መጠን ይቀይሩና በZIP ያውርዱ።',
      keywords: ['ብዙ ምስሎች መጠን መቀየር', 'bulk resize', 'batch image resizer', 'resize multiple images'],
    },
    'watermark-image': {
      name: 'በምስል ላይ የውሃ ምልክት ማድረግ',
      summary: 'በፎቶዎች ላይ ጽሑፍ ወይም አርማ ይጨምሩ፤ በማዕዘን ወይም ደጋግሞ፣ በግልጽነት።',
      keywords: ['watermark', 'ፎቶ ላይ ጽሑፍ መጨመር', 'በፎቶ ላይ አርማ', 'add watermark to photo', 'ማህተም'],
    },
    'social-image-resizer': {
      name: 'የማህበራዊ ሚዲያ ምስል መጠን መቀየሪያ',
      summary: 'በአንድ ጠቅታ ወደ Instagram፣ Story፣ YouTube፣ X እና LinkedIn መጠኖች ይቀይሩ።',
      keywords: [
        'instagram size',
        'youtube thumbnail size',
        'የstory መጠን',
        'og image size',
        'social media image size',
      ],
    },
    'crop-image': {
      name: 'ምስል መከርከም',
      summary: 'ምስልን ወደ ማንኛውም ክፍል ወይም እንደ 1:1፣ 4:5 ወይም 16:9 ያለ ምጥጥን ይከርክሙ።',
      keywords: ['crop image', 'ፎቶ መቁረጥ', 'image cropper', 'crop photo', 'ፎቶ መከርከም'],
    },
    'passport-photo-maker': {
      name: 'የፓስፖርት ፎቶ ማዘጋጃ',
      summary: 'ፎቶን ለፓስፖርትና ለቪዛ መጠን ይከርክሙ፤ ለማተም ዝግጁ።',
      keywords: ['passport photo', 'የፓስፖርት ፎቶ መጠን', 'visa photo', 'id photo', 'የመታወቂያ ፎቶ'],
    },
    'rotate-image': {
      name: 'ምስል ማሽከርከር',
      summary: 'ምስልን በ90 ዲግሪ ወይም በማንኛውም አንግል ያዙሩ።',
      keywords: ['rotate image', 'ፎቶ ማዞር', 'rotate photo', 'ምስል ማዞር'],
    },
    'flip-image': {
      name: 'ምስል መገልበጥ',
      summary: 'ምስልን በአግድም ወይም በቁም ያንጸባርቁ።',
      keywords: ['flip image', 'mirror image', 'ፎቶ መገልበጥ', 'ምስል ማንጸባረቅ'],
    },
    'exif-remover': {
      name: 'EXIF ማስወገጃ',
      summary: 'ቦታን፣ ካሜራንና ሌሎች የተደበቁ መረጃዎችን ከፎቶዎች ያስወግዱ፤ ዳግም ሳያስቀምጡ።',
      keywords: ['exif remover', 'metadata ማስወገድ', 'ከፎቶ ቦታ ማጥፋት', 'remove gps from photo', 'የፎቶ ግላዊነት'],
    },
    'exif-viewer': {
      name: 'EXIF መመልከቻ',
      summary: 'በፎቶ ውስጥ የተደበቀውን ካሜራ፣ ቀን፣ ቅንብርና የGPS ቦታ ይመልከቱ።',
      keywords: ['exif viewer', 'የፎቶ metadata', 'exif data', 'ፎቶው የት ተነሳ', 'gps location of photo'],
    },
    'svg-to-png': {
      name: 'SVG ወደ PNG',
      summary: 'SVG ን በማንኛውም መጠን ግልጽነቱን እንደያዘ ወደ PNG ይቀይሩ።',
      keywords: ['svg to png', 'svg መቀየር', 'svg ወደ ምስል', 'rasterize svg'],
    },
    'svg-to-jpg': {
      name: 'SVG ወደ JPG',
      summary: 'SVG ን በማንኛውም መጠን ወደ JPG ይቀይሩ።',
      keywords: ['svg to jpg', 'svg ወደ jpeg', 'svg መቀየር'],
    },
    'favicon-generator': {
      name: 'Favicon ማመንጫ',
      summary: 'ከአንድ ምስል ሙሉ የfavicon ስብስብ ይስሩ፦ ICO፣ PNG፣ manifest እና HTML።',
      keywords: ['favicon generator', 'favicon maker', 'የድር ጣቢያ አዶ', 'apple touch icon', 'png ወደ favicon'],
    },
    'remove-background': {
      name: 'ዳራ ማስወገጃ',
      summary: 'በመሣሪያዎ ላይ በAI የፎቶ ዳራ ያስወግዱ። ግልጽ PNG፣ አዲስ ቀለም ወይም ብዥታ።',
      keywords: ['remove background', 'ዳራ ማጥፋት', 'remove bg', 'ግልጽ ዳራ', 'ዳራ መቀየር', 'background remover'],
    },
    'image-to-text': {
      name: 'ምስል ወደ ጽሑፍ (OCR)',
      summary: 'ከፎቶዎችና ስክሪንሾቶች ጽሑፍን በ17 ቋንቋዎች በመሣሪያዎ ላይ ይቅዱ።',
      keywords: ['ocr', 'image to text', 'ከፎቶ ጽሑፍ ማውጣት', 'ፎቶ ወደ ጽሑፍ', 'ስክሪንሾት ወደ ጽሑፍ', 'በእጅ የተጻፈ ማንበብ'],
    },
    'image-upscaler': {
      name: 'ምስል ማስፋፊያ',
      summary: 'ምስሎችን በAI 2x ወይም 4x ያስፉ፤ በመሣሪያዎ ላይ።',
      keywords: ['upscale image', 'ምስል ማስፋት', 'ፎቶ ማሻሻል', 'ai upscale', 'ጥራት መጨመር'],
    },
    // Video & Audio
    'video-converter': {
      name: 'ቪዲዮ መቀየሪያ',
      summary: 'ቪዲዮን በአሳሽዎ ወደ MP4፣ WebM፣ MOV ወይም MKV ይቀይሩ። ምንም አይሰቀልም።',
      keywords: ['video converter', 'ቪዲዮ መቀየር', 'የቪዲዮ ፎርማት መቀየር', 'convert video', 'mp4 webm mov'],
    },
    'mov-to-mp4': {
      name: 'MOV ወደ MP4',
      summary: 'የiPhone እና QuickTime MOV ቪዲዮዎችን በየቦታው ወደሚሠራ MP4 ይቀይሩ።',
      keywords: ['mov to mp4', 'mov መቀየር', 'የአይፎን ቪዲዮ ወደ mp4', 'quicktime to mp4'],
    },
    'mp4-to-webm': {
      name: 'MP4 ወደ WebM',
      summary: 'MP4 ን ለድር ጣቢያዎች ወደተሰራ ትንሽ የቪዲዮ ፎርማት WebM ይቀይሩ።',
      keywords: ['mp4 to webm', 'webm converter', 'mp4 ወደ webm መቀየር'],
    },
    'webm-to-mp4': {
      name: 'WebM ወደ MP4',
      summary: 'WebM ቪዲዮዎችንና የስክሪን ቀረጻዎችን ለማንኛውም ማጫወቻ ወደ MP4 ይቀይሩ።',
      keywords: ['webm to mp4', 'webm መቀየር', 'webm ወደ mp4 መቀየሪያ'],
    },
    'mkv-to-mp4': {
      name: 'MKV ወደ MP4',
      summary: 'MKV ቪዲዮዎችን ስልኮችና ቴሌቪዥኖች እንዲያጫውቷቸው ወደ MP4 ይቀይሩ።',
      keywords: ['mkv to mp4', 'mkv መቀየር', 'matroska to mp4'],
    },
    'mute-video': {
      name: 'የቪዲዮ ድምፅ ማጥፋት',
      summary: 'ምስሉን ሳይነኩ የቪዲዮውን ድምፅ ያስወግዱ።',
      keywords: ['mute video', 'ከቪዲዮ ድምፅ ማስወገድ', 'ቪዲዮ ያለ ድምፅ', 'remove audio from video'],
    },
    'extract-audio': {
      name: 'ከቪዲዮ ድምፅ ማውጣት',
      summary: 'የቪዲዮውን ድምፅ እንደ M4A፣ WAV ወይም OGG ያስቀምጡ።',
      keywords: ['extract audio', 'ቪዲዮ ወደ ድምፅ', 'mp4 to mp3', 'ከቪዲዮ ሙዚቃ ማውጣት', 'video to audio'],
    },
    'mp4-to-wav': {
      name: 'MP4 ወደ WAV',
      summary: 'የMP4 ቪዲዮን ድምፅ ሳይጨመቅ እንደ WAV ፋይል ያስቀምጡ።',
      keywords: ['mp4 to wav', 'video to wav', 'mov ወደ wav', 'wav ማውጣት'],
    },
    'audio-converter': {
      name: 'ድምፅ መቀየሪያ',
      summary: 'ድምፅን በM4A፣ WAV፣ OGG እና WebM ኦዲዮ መካከል ይቀይሩ።',
      keywords: ['audio converter', 'ኦዲዮ መቀየር', 'ድምፅ መቀየር', 'wav converter', 'convert audio'],
    },
    'm4a-to-wav': {
      name: 'M4A ወደ WAV',
      summary: 'M4A እና AAC ድምፅን ለአርትዖት ወደ WAV ይቀይሩ።',
      keywords: ['m4a to wav', 'aac ወደ wav', 'm4a መቀየር'],
    },
    'wav-to-m4a': {
      name: 'WAV ወደ M4A',
      summary: 'የWAV ቅጂዎችን ወደ ትናንሽ M4A ፋይሎች ያሳንሱ።',
      keywords: ['wav to m4a', 'wav ማሳነስ', 'wav ወደ aac', 'compress wav'],
    },
    'rotate-video': {
      name: 'ቪዲዮ ማሽከርከር',
      summary: 'ቪዲዮን በ90፣ 180 ወይም 270 ዲግሪ ያዙሩ ወይም ይገልብጡ፤ በአሳሽዎ ውስጥ።',
      keywords: ['rotate video', 'ቪዲዮ ማዞር', 'የተጋደመ ቪዲዮ ማስተካከል', 'flip video', 'rotate mp4'],
    },
    'crop-video': {
      name: 'ቪዲዮ መከርከም',
      summary: 'ቪዲዮን ለማህበራዊ ልጥፎች ወደ ካሬ፣ ቀጥ ያለ 9:16፣ 16:9 ወይም 4:5 ይከርክሙ።',
      keywords: ['crop video', 'ቪዲዮ መቁረጥ', 'video cropper', 'ቀጥ ያለ ቪዲዮ', '9:16', 'ለinstagram ቪዲዮ መከርከም'],
    },
    'resize-video': {
      name: 'ቪዲዮ መጠን መቀየር',
      summary: 'ፋይሉን ለማሳነስ ቪዲዮን ወደ 1080p፣ 720p ወይም 480p ያሳንሱ።',
      keywords: ['resize video', 'ቪዲዮ ማሳነስ', 'video resolution', '720p', '1080p'],
    },
    'change-video-speed': {
      name: 'የቪዲዮ ፍጥነት መቀየር',
      summary: 'ቪዲዮን ከግማሽ ፍጥነት እስከ 4x ያፍጥኑ ወይም ያዘግዩ።',
      keywords: ['video speed', 'ቪዲዮ ማፍጠን', 'ቪዲዮ ማዘግየት', 'slow motion', 'speed up video'],
    },
    'normalize-audio': {
      name: 'ድምፅ ማመጣጠን',
      summary: 'የድምፅ ወይም የቪዲዮ ድምፅ ደረጃን ያስተካክሉ፤ ከፍተኛው ጫፍ ከሙሉ መጠን በታች እንዲሆን።',
      keywords: ['normalize audio', 'audio normalizer', 'ድምፅ ማመጣጠን', 'ድምፅ ማጉላት', 'loudness'],
    },
    'change-audio-volume': {
      name: 'የድምፅ መጠን መቀየር',
      summary: 'ድምፅን ወይም ቪዲዮን ከዝምታ እስከ 300% ድረስ ከፍ ወይም ዝቅ ያድርጉ።',
      keywords: ['volume booster', 'ድምፅ ማጉላት', 'ድምፅ መቀነስ', 'ቪዲዮ ድምፅ መጨመር', 'audio volume'],
    },
    'stereo-to-mono': {
      name: 'ስቴሪዮ ወደ ሞኖ',
      summary: 'የስቴሪዮ ድምፅን ወደ አንድ ቻናል ያዋህዱ።',
      keywords: ['stereo to mono', 'ስቴሪዮ ወደ ሞኖ መቀየር', 'mono audio', 'merge channels'],
    },
    'compress-video': {
      name: 'ቪዲዮ ማጭመቅ',
      summary: 'ከተዘጋጁ የጥራት ደረጃዎች አንዱን መርጠው ቪዲዮን በአሳሽዎ ውስጥ በጣም ያሳንሱ።',
      keywords: ['compress video', 'video compressor', 'ቪዲዮ ማሳነስ', 'የቪዲዮ መጠን መቀነስ', 'shrink video'],
    },
    'compress-video-to-size': {
      name: 'ቪዲዮን ወደ ተመረጠ መጠን ማጭመቅ',
      summary: 'እንደ 25 MB ያለ የፋይል መጠን ይምረጡ፤ ቪዲዮውን ከዚያ በታች እናሳንሰዋለን።',
      keywords: ['video to exact size', 'ቪዲዮ ወደ mb ማሳነስ', 'target size video', 'ቪዲዮ በተወሰነ መጠን'],
    },
    'compress-video-to-10mb': {
      name: 'ቪዲዮ ወደ 10 MB ማጭመቅ',
      summary: 'ቪዲዮን ከ10 MB በታች ያሳንሱ፤ በቻትና በፎረም ለመላክ።',
      keywords: ['video under 10mb', 'ቪዲዮ ወደ 10mb', 'discord video size', 'reduce video to 10mb'],
    },
    'compress-video-to-25mb': {
      name: 'ቪዲዮ ወደ 25 MB ማጭመቅ',
      summary: 'ቪዲዮን ከ25 MB በታች ያሳንሱ፤ በኢሜይል እንዲላክ።',
      keywords: ['video under 25mb', 'ቪዲዮ ወደ 25mb', 'gmail video', 'email video size'],
    },
    'trim-video': {
      name: 'ቪዲዮ መቁረጥ',
      summary: 'የቪዲዮውን መጀመሪያና መጨረሻ ይቁረጡ፤ በተቻለ መጠን ጥራት ሳይቀንስ።',
      keywords: ['trim video', 'video cutter', 'ቪዲዮ ማሳጠር', 'ቪዲዮ መቁረጫ', 'cut video'],
    },
    'video-to-gif': {
      name: 'ቪዲዮ ወደ GIF',
      summary: 'ቅንጭብን ወደ ተንቀሳቃሽ GIF ይቀይሩ። ጅማሬውን፣ ርዝመቱን፣ ፍጥነቱንና መጠኑን ይምረጡ።',
      keywords: ['video to gif', 'gif maker', 'gif መስራት', 'ቪዲዮ ወደ gif መቀየር', 'make gif'],
    },
    'mp4-to-gif': {
      name: 'MP4 ወደ GIF',
      summary: 'የMP4 ቪዲዮን በአሳሽዎ ወደ ተንቀሳቃሽ GIF ይቀይሩ።',
      keywords: ['mp4 to gif', 'mp4 gif maker', 'mp4 ወደ gif መቀየር'],
    },
    'mov-to-gif': {
      name: 'MOV ወደ GIF',
      summary: 'የiPhone MOV ቅንጭብን ወደ ተንቀሳቃሽ GIF ይቀይሩ።',
      keywords: ['mov to gif', 'iphone video to gif', 'mov ወደ gif መቀየር'],
    },
    'webm-to-gif': {
      name: 'WebM ወደ GIF',
      summary: 'የWebM ቪዲዮን ወይም የስክሪን ቀረጻን ወደ ተንቀሳቃሽ GIF ይቀይሩ።',
      keywords: ['webm to gif', 'webm ወደ gif መቀየር', 'ስክሪን ቀረጻ ወደ gif'],
    },
    'video-to-images': {
      name: 'ቪዲዮ ወደ ምስሎች',
      summary: 'ከቪዲዮ ፍሬሞችን እንደ PNG፣ JPG ወይም WebP ያስቀምጡ፦ አንድ፣ ብዙ ወይም በየጥቂት ሰከንዱ አንድ።',
      keywords: ['video to images', 'extract frames', 'ከቪዲዮ ፎቶ ማውጣት', 'video to jpg', 'ቪዲዮ ወደ ፎቶ'],
    },
    'audio-trimmer': {
      name: 'ድምፅ መቁረጫ',
      summary: 'ድምፅን በሞገድ ቅርጹ ላይ ይቁረጡ እና መግቢያና መውጫ ደብዘዛ ይጨምሩ። ምንም አይሰቀልም።',
      keywords: [
        'audio cutter',
        'ድምፅ መቁረጥ',
        'mp3 cutter',
        'ringtone maker',
        'የስልክ ጥሪ ድምፅ መስራት',
        'trim audio',
      ],
    },
    'audio-fade': {
      name: 'የድምፅ መግቢያና መውጫ ደብዘዛ',
      summary: 'ድምፅን በመጀመሪያው ቀስ ብለው ያስገቡና በመጨረሻው ያደብዝዙ፤ በሞገድ ቅርጽ እየተመሩ።',
      keywords: ['audio fade', 'fade out audio', 'ድምፅ ማደብዘዝ', 'fade in music', 'ሙዚቃ ማደብዘዝ'],
    },
    'speech-to-text': {
      name: 'ንግግር ወደ ጽሑፍ',
      summary: 'ንግግሮችን፣ የድምፅ መልዕክቶችንና ቪዲዮዎችን ከጊዜ ምልክት ጋር ወደ ጽሑፍ ይቀይሩ። በመሣሪያዎ ላይ ይሠራል።',
      keywords: [
        'speech to text',
        'transcribe audio',
        'ድምፅ ወደ ጽሑፍ',
        'ንግግር ወደ ጽሑፍ',
        'ቪዲዮ ወደ ጽሑፍ',
        'የትምህርት ንግግር ጽሑፍ',
      ],
    },
    'voice-recorder': {
      name: 'ድምፅ መቅረጫ',
      summary: 'ድምፅዎን በማይክሮፎን ይቅረጹና ያውርዱ። ምንም አይሰቀልም።',
      keywords: ['voice recorder', 'audio recorder', 'ድምፅ መቅዳት', 'online microphone recorder', 'ድምፅ ቅጂ'],
    },
    'screen-recorder': {
      name: 'ስክሪን መቅረጫ',
      summary: 'ስክሪንዎን፣ መስኮትን ወይም ትርን ይቅረጹ፤ ከፈለጉ ከድምፅ ጋር።',
      keywords: ['screen recorder', 'ስክሪን መቅረጽ', 'record screen', 'ስክሪን ቪዲዮ መቅዳት', 'screen capture video'],
    },
    'webcam-recorder': {
      name: 'ዌብካም መቅረጫ',
      summary: 'በካሜራና በማይክሮፎንዎ ቪዲዮ ይቅረጹና ያውርዱ።',
      keywords: ['webcam recorder', 'ካሜራ መቅረጫ', 'record webcam', 'online video recorder', 'ቪዲዮ መቅዳት'],
    },
    // Convert & Archive
    'zip-files': {
      name: 'ፋይሎችን ዚፕ ማድረግ',
      summary: 'ፋይሎችንና አቃፊዎችን በአሳሽዎ ወደ ZIP ያስገቡ።',
      keywords: ['zip files', 'ዚፕ መስራት', 'zip creator', 'ፋይል ማጭመቅ', 'አቃፊ ዚፕ ማድረግ'],
    },
    'unzip-files': {
      name: 'ዚፕ መፍታት',
      summary: 'ZIP ይክፈቱ፣ ውስጡን ይመልከቱና የሚፈልጓቸውን ፋይሎች ብቻ ያስቀምጡ።',
      keywords: ['unzip', 'ዚፕ መክፈት', 'zip extractor', 'unzip online', 'zip ፋይል መክፈት'],
    },
    'gzip-compress': {
      name: 'Gzip ማጭመቂያ',
      summary: 'ማንኛውንም ፋይል በአሳሹ አብሮ በተሰራው gzip ወደ .gz ያጭምቁ።',
      keywords: ['gzip online', 'gz compress', 'gz መስራት', 'gzip ማጭመቅ'],
    },
    'gunzip-file': {
      name: 'Gunzip (.gz መክፈት)',
      summary: '.gz ፋይሎችን በአሳሽዎ ይፍቱ።',
      keywords: ['gunzip', 'gz extractor', 'open gz', 'ungzip', 'gz መክፈት'],
    },
    // Writing
    'word-counter': {
      name: 'ቃላት ቆጣሪ',
      summary: 'በሚጽፉበት ጊዜ ቃላትን፣ ፊደላትን፣ ዓረፍተ ነገሮችንና የንባብ ጊዜን ይቁጠሩ።',
      keywords: ['word counter', 'ቃላት መቁጠር', 'word count', 'የቃላት ብዛት', 'የንባብ ጊዜ'],
    },
    'character-counter': {
      name: 'ፊደል ቆጣሪ',
      summary: 'ፊደላትን ከክፍተት ጋርና ያለ ክፍተት ይቁጠሩ እና የመድረክ ገደቦችን ይፈትሹ።',
      keywords: [
        'character counter',
        'ፊደላት መቁጠር',
        'character count',
        'የፊደል ብዛት',
        'twitter limit',
        'sms length',
      ],
    },
    'readability-score': {
      name: 'የንባብ ቀላልነት ውጤት',
      summary: 'ለጽሑፍዎ የFlesch የንባብ ቀላልነት፣ የክፍል ደረጃና ተደራጊ ድምፅ (passive voice) ጥቆማዎች።',
      keywords: ['readability score', 'flesch', 'flesch kincaid', 'grade level', 'reading level'],
    },
    'keyword-density-checker': {
      name: 'የቁልፍ ቃል ድግግሞሽ መፈተሻ',
      summary: 'በጽሑፍዎ ውስጥ ብዙ ጊዜ የተደጋገሙ ቃላትንና ሐረጎችን እና የድግግሞሽ ብዛታቸውን ይመልከቱ።',
      keywords: ['keyword density', 'ቃላት ድግግሞሽ', 'word frequency', 'keyword counter', 'seo'],
    },
    'reading-time-calculator': {
      name: 'የንባብ ጊዜ ማስሊያ',
      summary: 'ጽሑፍዎ በዝምታ ለማንበብና ጮክ ብሎ ለመናገር ምን ያህል ጊዜ እንደሚወስድ ይወቁ።',
      keywords: ['reading time', 'የንባብ ጊዜ', 'speaking time', 'read time', 'የንግግር ርዝመት'],
    },
    'case-converter': {
      name: 'ትልቅና ትንሽ ፊደል መቀየሪያ',
      summary: 'UPPER፣ lower፣ Title፣ Sentence፣ camelCase፣ snake_case እና ሌሎችም በአንድ ቦታ።',
      keywords: ['case converter', 'uppercase lowercase', 'capitalize', 'ትልቅ ፊደል ወደ ትንሽ', 'text case'],
    },
    'uppercase-converter': {
      name: 'ወደ ትልቅ ፊደል መቀየሪያ',
      summary: 'ማንኛውንም ጽሑፍ ወደ ትላልቅ ፊደላት ይቀይሩ።',
      keywords: ['uppercase', 'to uppercase', 'all caps', 'ትልቅ ፊደል', 'capital letters'],
    },
    'lowercase-converter': {
      name: 'ወደ ትንሽ ፊደል መቀየሪያ',
      summary: 'ማንኛውንም ጽሑፍ ወደ ትናንሽ ፊደላት ይቀይሩ።',
      keywords: ['lowercase', 'to lowercase', 'small letters', 'ትንሽ ፊደል'],
    },
    'title-case-converter': {
      name: 'የርዕስ ፊደል መቀየሪያ',
      summary: 'ርዕስን የአጻጻፍ መመሪያዎች በሚጠብቁት መንገድ በትልቅ ፊደል ይጀምሩ።',
      keywords: ['title case', 'headline case', 'capitalize title', 'ap style title'],
    },
    'sentence-case-converter': {
      name: 'የዓረፍተ ነገር ፊደል መቀየሪያ',
      summary: 'የእያንዳንዱ ዓረፍተ ነገር የመጀመሪያ ቃል ብቻ በትልቅ ፊደል እንዲጀምር ጽሑፍን ያስተካክሉ።',
      keywords: ['sentence case', 'fix caps lock', 'capitalize sentences', 'ትልቅ ፊደል ማስተካከል'],
    },
    'camel-case-converter': {
      name: 'camelCase መቀየሪያ',
      summary: 'ቃላትን ወይም መለያዎችን ወደ camelCase ይቀይሩ።',
      keywords: ['camelcase', 'camel case converter', 'pascal case', 'variable name'],
    },
    'snake-case-converter': {
      name: 'snake_case መቀየሪያ',
      summary: 'ቃላትን ወይም መለያዎችን ወደ snake_case ወይም CONSTANT_CASE ይቀይሩ።',
      keywords: ['snake_case', 'snake case converter', 'underscore', 'constant case'],
    },
    'kebab-case-converter': {
      name: 'kebab-case መቀየሪያ',
      summary: 'ቃላትን ወይም መለያዎችን ወደ kebab-case ይቀይሩ።',
      keywords: ['kebab-case', 'kebab case converter', 'dash case', 'hyphen case'],
    },
    'text-diff-checker': {
      name: 'የጽሑፍ ልዩነት መፈተሻ',
      summary: 'ሁለት ጽሑፎችን ጎን ለጎን ያወዳድሩና የተጨመረውን እና የተወገደውን እያንዳንዱን መስመር ይመልከቱ።',
      keywords: [
        'text diff',
        'ጽሑፍ ማወዳደር',
        'compare text',
        'difference checker',
        'ሁለት ሰነዶችን ማወዳደር',
        'find differences',
      ],
    },
    'lorem-ipsum-generator': {
      name: 'Lorem Ipsum ማመንጫ',
      summary: 'በአንድ ጠቅታ ቦታ ያዥ አንቀጾችን፣ ዓረፍተ ነገሮችን፣ ቃላትን ወይም ዝርዝሮችን ያዘጋጁ።',
      keywords: ['lorem ipsum', 'lorem ipsum generator', 'dummy text', 'placeholder text', 'ናሙና ጽሑፍ'],
    },
    'markdown-editor': {
      name: 'Markdown አርታዒ',
      summary: 'markdown ን በቀጥታ ቅድመ እይታ ይጻፉና ንጹህ HTML ይቅዱ ወይም ያውርዱ።',
      keywords: ['markdown editor', 'markdown preview', 'md editor', 'markdown viewer', 'live preview'],
    },
    'markdown-to-html': {
      name: 'Markdown ወደ HTML',
      summary: 'markdown ን በየትኛውም ቦታ ሊለጥፉት ወደሚችሉት ንጹህና ደህንነቱ የተጠበቀ HTML ይቀይሩ።',
      keywords: ['markdown to html', 'md to html', 'markdown መቀየር', 'convert markdown'],
    },
    'markdown-toc-generator': {
      name: 'የMarkdown ማውጫ',
      summary: 'ከmarkdown ርዕሶችዎ አገናኝ ያለው ማውጫ ያዘጋጁ።',
      keywords: ['markdown toc', 'table of contents', 'ማውጫ ማዘጋጀት', 'readme contents', 'toc generator'],
    },
    'citation-generator': {
      name: 'ማጣቀሻ ማመንጫ',
      summary: 'መጽሐፍን፣ ድር ጣቢያን፣ ጽሑፍን ወይም ቪዲዮን በAPA፣ MLA፣ Chicago ወይም Harvard ይጥቀሱ።',
      keywords: ['citation generator', 'ምንጭ መጥቀስ', 'bibliography', 'references', 'works cited', 'cite'],
    },
    'apa-citation-generator': {
      name: 'APA ማጣቀሻ ማመንጫ',
      summary: 'የAPA 7ኛ እትም ማጣቀሻዎችንና በጽሑፍ ውስጥ ጥቅሶችን ያዘጋጁ።',
      keywords: ['apa citation generator', 'apa 7', 'apa format', 'apa reference', 'apa ማጣቀሻ'],
    },
    'mla-citation-generator': {
      name: 'MLA ማጣቀሻ ማመንጫ',
      summary: 'የMLA 9ኛ እትም የተጠቀሱ ሥራዎች ዝርዝርና በጽሑፍ ውስጥ ጥቅሶችን ያዘጋጁ።',
      keywords: ['mla citation generator', 'mla 9', 'mla format', 'works cited', 'mla ማጣቀሻ'],
    },
    'chicago-citation-generator': {
      name: 'Chicago ማጣቀሻ ማመንጫ',
      summary: 'የChicago 17ኛ እትም የመጽሐፍ ዝርዝር ግቤቶችንና ማስታወሻዎችን ያዘጋጁ።',
      keywords: ['chicago citation generator', 'chicago style', 'turabian', 'footnotes'],
    },
    'harvard-referencing-generator': {
      name: 'Harvard ማጣቀሻ ማመንጫ',
      summary: 'የHarvard ዘይቤ ማጣቀሻዎችንና በጽሑፍ ውስጥ ጥቅሶችን ያዘጋጁ።',
      keywords: ['harvard referencing', 'harvard style', 'harvard reference', 'cite them right'],
    },
    'bibliography-manager': {
      name: 'የመጽሐፍ ዝርዝር አስተዳዳሪ',
      summary: 'ጥቅሶችን በመሣሪያዎ ያስቀምጡ፣ ይደርድሩና እንደ BibTeX ወይም RIS ይላኩ።',
      keywords: ['bibliography manager', 'bibtex', 'ris', 'reference manager', 'zotero import'],
    },
    'remove-duplicate-lines': {
      name: 'የተደጋገሙ መስመሮችን ማስወገድ',
      summary: 'ከዝርዝር ውስጥ የተደጋገሙ መስመሮችን ይሰርዙ፤ የእያንዳንዱን የመጀመሪያ ያቆዩ።',
      keywords: ['remove duplicate lines', 'የተደጋገመ መስመር ማጥፋት', 'dedupe', 'unique lines', 'remove duplicates'],
    },
    'sort-lines': {
      name: 'መስመሮችን መደርደር',
      summary: 'መስመሮችን በፊደል፣ በቁጥር ወይም በርዝመት፣ በሚወጣ ወይም በሚወርድ ቅደም ተከተል ይደርድሩ።',
      keywords: ['sort lines', 'ዝርዝር መደርደር', 'sort alphabetically', 'alphabetize', 'sort list'],
    },
    'shuffle-lines': {
      name: 'መስመሮችን ማደባለቅ',
      summary: 'የዝርዝር መስመሮችን በዘፈቀደ ቅደም ተከተል ያስቀምጡ።',
      keywords: ['shuffle lines', 'randomize list', 'ዝርዝር ማደባለቅ', 'random order'],
    },
    'reverse-lines': {
      name: 'መስመሮችን መገልበጥ',
      summary: 'ዝርዝርን ይገልብጡ፤ የመጨረሻው መስመር መጀመሪያ ይሆናል።',
      keywords: ['reverse lines', 'reverse list', 'ዝርዝር መገልበጥ', 'reverse order'],
    },
    'remove-empty-lines': {
      name: 'ባዶ መስመሮችን ማስወገድ',
      summary: 'ከማንኛውም ጽሑፍ ባዶ መስመሮችን ይሰርዙ።',
      keywords: ['remove empty lines', 'ባዶ መስመር ማጥፋት', 'remove blank lines', 'delete empty lines'],
    },
    'add-line-numbers': {
      name: 'የመስመር ቁጥር ማስገባት',
      summary: 'በእያንዳንዱ የጽሑፍ መስመር ፊት ቁጥር ያስቀምጡ።',
      keywords: ['add line numbers', 'መስመሮችን ቁጥር መስጠት', 'number lines', 'numbered list'],
    },
    'find-and-replace': {
      name: 'ፈልግና ተካ',
      summary: 'ጽሑፍን በብዛት ይተኩ፤ ከፈለጉ በregular expression።',
      keywords: ['find and replace', 'ፈልግና ተካ', 'search replace', 'bulk replace', 'regex replace'],
    },
    'text-cleaner': {
      name: 'ጽሑፍ ማጽጃ',
      summary: 'ከልክ ያለፉ ክፍተቶችንና ባዶ መስመሮችን ያስወግዱ፣ HTML ያጽዱና የተጠማዘዙ ጥቅሶችን ያስተካክሉ።',
      keywords: ['text cleaner', 'ጽሑፍ ማጽዳት', 'remove extra spaces', 'strip html tags', 'whitespace remover'],
    },
    'email-extractor': {
      name: 'ኢሜይል አውጪ',
      summary: 'ከማንኛውም ጽሑፍ ሁሉንም የኢሜይል አድራሻዎች ያውጡ።',
      keywords: ['email extractor', 'ኢሜይል ማውጣት', 'extract emails', 'find email addresses'],
    },
    'url-extractor': {
      name: 'URL አውጪ',
      summary: 'ከማንኛውም ጽሑፍ ሁሉንም አገናኞች ያውጡ።',
      keywords: ['url extractor', 'አገናኝ ማውጣት', 'extract links', 'extract urls', 'find links'],
    },
    'number-extractor': {
      name: 'ቁጥር አውጪ',
      summary: 'ከማንኛውም ጽሑፍ ሁሉንም ቁጥሮች ያውጡ።',
      keywords: ['number extractor', 'ቁጥር ማውጣት', 'extract numbers', 'find numbers'],
    },
    'hashtag-extractor': {
      name: 'ሃሽታግ አውጪ',
      summary: 'ከማንኛውም ጽሑፍ ሁሉንም ሃሽታጎች ያውጡ።',
      keywords: ['hashtag extractor', 'ሃሽታግ ማውጣት', 'extract hashtags', 'find hashtags'],
    },
    'phone-number-extractor': {
      name: 'ስልክ ቁጥር አውጪ',
      summary: 'ከማንኛውም ጽሑፍ ሁሉንም የስልክ ቁጥሮች ያውጡ።',
      keywords: ['phone number extractor', 'ስልክ ቁጥር ማውጣት', 'extract phone numbers', 'find phone numbers'],
    },
    'fancy-text-generator': {
      name: 'ማራኪ ጽሑፍ ማመንጫ',
      summary: 'ለመግለጫዎች ጽሑፍዎን በደማቅ፣ በእጅ ጽሑፍ፣ በአረፋ እና በሌሎች የUnicode ፎንቶች ያስውቡ።',
      keywords: [
        'fancy text generator',
        'cool fonts',
        'ቆንጆ ፊደላት',
        'instagram fonts',
        'stylish text',
        'font generator',
      ],
    },
    'bold-text-generator': {
      name: 'ደማቅ ጽሑፍ ማመንጫ',
      summary: 'በማንኛውም መግለጫ ወይም ልጥፍ ላይ ሊለጥፉት የሚችሉትን ደማቅ ጽሑፍ ያዘጋጁ።',
      keywords: ['bold text generator', 'bold font', 'ደማቅ ጽሑፍ', 'unicode bold'],
    },
    'upside-down-text': {
      name: 'የተገለበጠ ጽሑፍ',
      summary: 'ጽሑፍዎን በUnicode ቁምፊዎች ወደ ላይ ወደ ታች ይገልብጡ።',
      keywords: ['upside down text', 'flip text', 'ጽሑፍ መገልበጥ', 'inverted text'],
    },
    'strikethrough-text-generator': {
      name: 'የተሰረዘ ጽሑፍ ማመንጫ',
      summary: 'በየትኛውም ቦታ በሚሠራ መስመር ጽሑፍን ይሰርዙ።',
      keywords: ['strikethrough text', 'strike text', 'cross out text', 'የተሰረዘ ጽሑፍ'],
    },
    'slug-generator': {
      name: 'Slug ማመንጫ',
      summary: 'ርዕስን ወደ ንጹህ URL slug ይቀይሩ።',
      keywords: ['slug generator', 'url slug', 'slugify', 'permalink', 'seo url'],
    },
    'number-to-words': {
      name: 'ቁጥር ወደ ቃላት',
      summary: 'ማንኛውንም ቁጥር በእንግሊዝኛ ቃላት ይጻፉ፤ ከተራ ቁጥሮች (1st፣ 2nd) ጋር።',
      keywords: ['number to words', 'ቁጥር ወደ ቃላት', 'number to text', 'spell number', 'numbers in words'],
    },
    'amount-in-words': {
      name: 'መጠንን በቃላት መጻፍ',
      summary: 'ለቼክና ለደረሰኞች የገንዘብ መጠንን በቃላት ይጻፉ።',
      keywords: ['amount in words', 'ገንዘብ በቃላት', 'check writer', 'cheque amount', 'currency to words'],
    },
    'text-summarizer': {
      name: 'ጽሑፍ ማጠቃለያ',
      summary: 'ከረጅም ጽሑፍ ዋና ዋና ዓረፍተ ነገሮችን ይምረጡ፤ ያለ ኢንተርኔትና ያለ AI።',
      keywords: ['text summarizer', 'ጽሑፍ ማጠቃለል', 'summarize text', 'tldr', 'shorten text'],
    },
    'spell-checker': {
      name: 'የፊደልና ሰዋሰው መፈተሻ',
      summary: 'ጽሑፍዎን የትም ሳይልኩ የፊደል እና ቀላል የሰዋሰው ስህተቶችን ያግኙ።',
      keywords: ['spell checker', 'spellcheck', 'grammar check', 'የፊደል ስህተት መፈተሻ', 'proofread'],
    },
    'text-to-handwriting': {
      name: 'ጽሑፍ ወደ የእጅ ጽሑፍ',
      summary: 'የታይፕ ጽሑፍን ወደ በእጅ የተጻፉ የደብተር ገጾች ይቀይሩና እንደ PDF ያስቀምጡ።',
      keywords: [
        'text to handwriting',
        'handwriting generator',
        'የእጅ ጽሑፍ',
        'assignment writer',
        'notebook paper',
      ],
    },
    // LaTeX
    'latex-editor': {
      name: 'LaTeX አርታዒ',
      summary: 'LaTeX ይጻፉና እውነተኛ PDF ን በአሳሽዎ ያጠናቅሩ፤ ምንም ሳይሰቅሉ።',
      keywords: [
        'latex online',
        'latex editor',
        'overleaf alternative',
        'compile latex',
        'pdflatex',
        'tex editor',
      ],
    },
    'latex-equation-editor': {
      name: 'LaTeX እና ቀመር አርታዒ',
      summary: 'ቀመሮችን በቀጥታ ቅድመ እይታ ይጻፉና PNG ወይም SVG ይላኩ።',
      keywords: ['latex equation editor', 'katex', 'የሂሳብ ቀመር', 'ቀመር መጻፍ', 'latex preview'],
    },
    // Study
    'gpa-calculator': {
      name: 'GPA ማስሊያ',
      summary: 'የሴሚስተር GPA ን ከክሬዲት ጋር በ4.0፣ በ5.0 ወይም በUK ሚዛን ያስሉ።',
      keywords: ['gpa calculator', 'gpa ማስላት', 'grade point average', 'semester gpa', 'college gpa'],
    },
    'grade-calculator': {
      name: 'ውጤት ማስሊያ',
      summary: 'የኮርስ ውጤትዎን ከክብደት ካላቸው ሥራዎች፣ አጫጭር ፈተናዎችና ዋና ፈተናዎች ያስሉ።',
      keywords: ['grade calculator', 'ውጤት ማስላት', 'weighted grade', 'course grade', 'የኮርስ ውጤት'],
    },
    'final-grade-calculator': {
      name: 'የመጨረሻ ፈተና ውጤት ማስሊያ',
      summary: 'የታለመውን ውጤት ለማግኘት በመጨረሻ ፈተና ምን ያህል ማምጣት እንዳለብዎ ይወቁ።',
      keywords: [
        'final grade calculator',
        'final exam calculator',
        'የመጨረሻ ፈተና ውጤት',
        'what do i need on my final',
      ],
    },
    'cumulative-gpa-calculator': {
      name: 'የድምር GPA ማስሊያ',
      summary: 'ቀደም ያለውን GPA ከዚህ ሴሚስተር ጋር አጣምረው አዲሱን ድምር GPA ያግኙ።',
      keywords: ['cumulative gpa', 'cgpa', 'ድምር gpa', 'overall gpa', 'total gpa'],
    },
    'weighted-gpa-calculator': {
      name: 'ክብደት ያለው GPA ማስሊያ',
      summary: 'Honors እና AP ኮርሶችን በ5.0 ሚዛን ያስሉ።',
      keywords: ['weighted gpa', 'ap gpa', 'honors gpa', '5.0 scale'],
    },
    'percentage-to-gpa-converter': {
      name: 'መቶኛ ወደ GPA መቀየሪያ',
      summary: 'የመቶኛ ውጤትን ወደ ፊደል ደረጃና ወደ 4.0 የደረጃ ነጥብ ይቀይሩ።',
      keywords: ['percentage to gpa', 'percent to gpa', 'መቶኛ ወደ gpa', 'grade conversion'],
    },
    'cgpa-to-percentage-calculator': {
      name: 'CGPA ወደ መቶኛ ማስሊያ',
      summary: 'የ10 ነጥብ CGPA ን ወደ መቶኛ እና ከመቶኛ ወደ CGPA ይቀይሩ።',
      keywords: ['cgpa to percentage', 'cgpa ወደ መቶኛ', 'cgpa to percent', 'percentage to cgpa'],
    },
    flashcards: {
      name: 'ፍላሽ ካርዶች',
      summary: 'የካርድ ስብስቦችን ይስሩና በክፍተት ድግግሞሽ ያጥኑ። ካርዶችዎ በመሣሪያዎ ላይ ይቆያሉ።',
      keywords: ['flashcards', 'ፍላሽ ካርድ', 'anki alternative', 'spaced repetition', 'የጥናት ካርዶች', 'memorize'],
    },
    'words-to-pages-calculator': {
      name: 'ቃላት ወደ ገጽ ማስሊያ',
      summary: 'የቃላት ብዛት በፎንትና በመስመር ክፍተት ምን ያህል ገጽ እንደሚሞላ ይወቁ።',
      keywords: ['words to pages', 'ቃላት ወደ ገጽ', 'how many pages is 1000 words', 'essay length', 'page count'],
    },
    'typing-speed-test': {
      name: 'የታይፒንግ ፍጥነት ሙከራ',
      summary: 'የታይፒንግ ፍጥነትዎን በደቂቃ ቃላትና በትክክለኛነት ይለኩ።',
      keywords: ['typing speed test', 'typing test', 'wpm test', 'የታይፒንግ ፍጥነት', 'typing practice'],
    },
    'resume-builder': {
      name: 'CV ማዘጋጃ',
      summary: 'ከአብነቶች CV ያዘጋጁ፤ በቀጥታ ቅድመ እይታ እየተመለከቱ እንደ PDF ያስቀምጡ።',
      keywords: ['cv maker', 'resume builder', 'ሲቪ ማዘጋጀት', 'resume maker', 'curriculum vitae'],
    },
    'class-timetable-maker': {
      name: 'የክፍል የጊዜ ሰሌዳ ማዘጋጃ',
      summary: 'ሳምንታዊ የክፍል ፕሮግራምዎን ያደራጁና እንደ ምስል ወይም PDF ይላኩ።',
      keywords: ['class timetable', 'የክፍል ፕሮግራም', 'schedule maker', 'class schedule', 'weekly planner'],
    },
    'assignment-tracker': {
      name: 'የቤት ሥራና የማስረከቢያ ቀን መከታተያ',
      summary: 'ሥራዎችንና የማስረከቢያ ቀኖችን በራስዎ መሣሪያ ላይ ይከታተሉ።',
      keywords: [
        'assignment tracker',
        'deadline tracker',
        'የቤት ሥራ መከታተያ',
        'homework planner',
        'student planner',
      ],
    },
    'cover-letter-builder': {
      name: 'የማመልከቻ ደብዳቤ ማዘጋጃ',
      summary: 'አብነት ይሙሉና የማመልከቻ ደብዳቤን እንደ PDF ያስቀምጡ።',
      keywords: [
        'cover letter',
        'የማመልከቻ ደብዳቤ',
        'cover letter maker',
        'cover letter template',
        'የሥራ ማመልከቻ ደብዳቤ',
      ],
    },
    'chemical-equation-balancer': {
      name: 'የኬሚካል እኩልታ ማመጣጠኛ',
      summary: 'የኬሚካል እኩልታዎችን ያመጣጥኑና የሞላር ክብደትን ያስሉ።',
      keywords: [
        'chemical equation balancer',
        'balance equation',
        'ኬሚካል እኩልታ',
        'molar mass calculator',
        'stoichiometry',
      ],
    },
    'periodic-table': {
      name: 'ፔሪዮዲክ ሰንጠረዥ',
      summary: 'ተማሪዎች የሚፈልጓቸውን መረጃዎች የያዘ በይነተገናኝ ፔሪዮዲክ ሰንጠረዥ።',
      keywords: ['periodic table', 'ፔሪዮዲክ ቴብል', 'ንጥረ ነገሮች', 'atomic mass', 'chemistry reference'],
    },
    // Calculators
    'unit-converter': {
      name: 'አሃድ መቀየሪያ',
      summary: 'ርዝመትን፣ ክብደትን፣ ሙቀትን፣ ስፋትን፣ ይዘትን፣ ፍጥነትን፣ ዳታን እና ሌሎችንም ይቀይሩ።',
      keywords: [
        'unit converter',
        'አሃድ መቀየር',
        'measurement converter',
        'metric to imperial',
        'convert units',
      ],
    },
    'length-converter': {
      name: 'የርዝመት መቀየሪያ',
      summary: 'በሜትር፣ ጫማ፣ ኢንች፣ ማይል፣ ኪሎሜትር እና ሌሎችም መካከል ይቀይሩ።',
      keywords: ['length converter', 'ርዝመት መቀየር', 'km to miles', 'feet to meters', 'cm to inches'],
    },
    'weight-converter': {
      name: 'የክብደት መቀየሪያ',
      summary: 'በኪሎግራም፣ ፓውንድ፣ ኦንስ፣ ስቶን እና ቶን መካከል ይቀይሩ።',
      keywords: ['weight converter', 'ክብደት መቀየር', 'kg to lbs', 'pounds to kg', 'mass converter'],
    },
    'temperature-converter': {
      name: 'የሙቀት መቀየሪያ',
      summary: 'በሴልሺየስ፣ ፋራናይት፣ ኬልቪንና ራንኪን መካከል ይቀይሩ።',
      keywords: [
        'temperature converter',
        'ሙቀት መቀየር',
        'celsius to fahrenheit',
        'fahrenheit to celsius',
        'kelvin',
      ],
    },
    'area-converter': {
      name: 'የስፋት መቀየሪያ',
      summary: 'በካሬ ሜትር፣ ኤከር፣ ሄክታርና ካሬ ጫማ መካከል ይቀይሩ።',
      keywords: [
        'area converter',
        'ስፋት መቀየር',
        'hectares',
        'acres to hectares',
        'square feet to square meters',
      ],
    },
    'volume-converter': {
      name: 'የይዘት መቀየሪያ',
      summary: 'በሊትር፣ ጋሎን፣ ኩባያ፣ ሚሊሊትር እና ሌሎችም መካከል ይቀይሩ።',
      keywords: ['volume converter', 'ሊትር መቀየር', 'cups to ml', 'gallons to liters', 'cooking measurements'],
    },
    'speed-converter': {
      name: 'የፍጥነት መቀየሪያ',
      summary: 'በkm/h፣ mph፣ m/s፣ ኖት እና ማክ መካከል ይቀይሩ።',
      keywords: ['speed converter', 'ፍጥነት መቀየር', 'kmh to mph', 'mph to kmh', 'knots'],
    },
    'data-size-converter': {
      name: 'የዳታ መጠን መቀየሪያ',
      summary: 'ቢት፣ ባይት፣ KB፣ MB፣ GB፣ TB እና የሁለትዮሽ KiB፣ MiB፣ GiB ይቀይሩ።',
      keywords: ['data size converter', 'mb to gb', 'gb to mb', 'file size converter', 'storage converter'],
    },
    'pressure-converter': {
      name: 'የግፊት መቀየሪያ',
      summary: 'በፓስካል፣ ባር፣ psi፣ አትሞስፌር እና mmHg መካከል ይቀይሩ።',
      keywords: ['pressure converter', 'psi to bar', 'bar to psi', 'ግፊት መቀየር'],
    },
    'energy-converter': {
      name: 'የኃይል መቀየሪያ',
      summary: 'በጁል፣ ካሎሪ፣ kWh እና BTU መካከል ይቀይሩ።',
      keywords: ['energy converter', 'calories to joules', 'kwh to joules', 'ኃይል መቀየር'],
    },
    'time-converter': {
      name: 'የጊዜ አሃድ መቀየሪያ',
      summary: 'በሰከንድ፣ ደቂቃ፣ ሰዓት፣ ቀን፣ ሳምንትና ዓመት መካከል ይቀይሩ።',
      keywords: ['time converter', 'hours to minutes', 'days to hours', 'ጊዜ መቀየር', 'seconds converter'],
    },
    'angle-converter': {
      name: 'የማዕዘን መቀየሪያ',
      summary: 'በዲግሪ፣ ራዲያን፣ ግራዲያን እና ዙር መካከል ይቀይሩ።',
      keywords: ['angle converter', 'degrees to radians', 'radians to degrees', 'ማዕዘን መቀየር'],
    },
    'power-converter': {
      name: 'የኃይል አቅም መቀየሪያ',
      summary: 'በዋት፣ ኪሎዋትና የፈረስ ጉልበት መካከል ይቀይሩ።',
      keywords: ['power converter', 'hp to kw', 'kw to hp', 'horsepower', 'ዋት መቀየር'],
    },
    'scientific-calculator': {
      name: 'ሳይንሳዊ ካልኩሌተር',
      summary: 'ትሪጎኖሜትሪ፣ ሎጋሪዝም፣ አርቢዎችና ሜሞሪ ያለው፣ በመተየብ የሚሠራ ካልኩሌተር።',
      keywords: ['scientific calculator', 'ካልኩሌተር', 'calculator', 'sin cos tan', 'math calculator'],
    },
    'graphing-calculator': {
      name: 'የግራፍ ካልኩሌተር',
      summary: 'ተግባራትን ይሳሉ፣ ተንሸራታቾችን ይጨምሩና ከግራፉ እሴቶችን ያንብቡ።',
      keywords: ['graphing calculator', 'ግራፍ መሳል', 'function plotter', 'desmos alternative', 'plot function'],
    },
    'percentage-calculator': {
      name: 'መቶኛ ማስሊያ',
      summary: 'ከY ውስጥ X%፣ ስንት በመቶ፣ የመቶኛ ለውጥ እና ሌሎችም በአንድ ገጽ።',
      keywords: ['percentage calculator', 'መቶኛ ማስላት', 'percent', 'what percent of', 'በመቶ'],
    },
    'percentage-change-calculator': {
      name: 'የመቶኛ ለውጥ ማስሊያ',
      summary: 'ከአንድ ቁጥር ወደ ሌላ ያለውን የመቶኛ ጭማሪ ወይም ቅናሽ ያግኙ።',
      keywords: ['percentage change', 'percent change', 'የመቶኛ ጭማሪ', 'percent increase', 'percent decrease'],
    },
    'percentage-increase-calculator': {
      name: 'የመቶኛ ጭማሪ ማስሊያ',
      summary: 'በአንድ ቁጥር ላይ መቶኛ ይጨምሩ።',
      keywords: ['percentage increase', 'add percent', 'increase by percent', 'markup', 'መቶኛ መጨመር'],
    },
    'percentage-decrease-calculator': {
      name: 'የመቶኛ ቅናሽ ማስሊያ',
      summary: 'ከአንድ ቁጥር መቶኛ ይቀንሱ።',
      keywords: ['percentage decrease', 'subtract percent', 'reduce by percent', 'መቶኛ መቀነስ'],
    },
    'percentage-difference-calculator': {
      name: 'የመቶኛ ልዩነት ማስሊያ',
      summary: 'ሁለት ቁጥሮች በመቶኛ ምን ያህል እንደሚራራቁ ያግኙ።',
      keywords: ['percentage difference', 'percent difference', 'relative difference', 'የመቶኛ ልዩነት'],
    },
    'age-calculator': {
      name: 'ዕድሜ ማስሊያ',
      summary: 'ትክክለኛ ዕድሜዎን በዓመት፣ በወርና በቀን እንዲሁም ቀጣዩን ልደትዎን ይወቁ።',
      keywords: [
        'age calculator',
        'ዕድሜ ማስላት',
        'how old am i',
        'date of birth calculator',
        'birthday countdown',
      ],
    },
    'date-difference-calculator': {
      name: 'የቀን ልዩነት ማስሊያ',
      summary: 'በሁለት ቀኖች መካከል ያሉ ቀናትን፣ ሳምንታትን፣ ወራትንና ዓመታትን ያስሉ።',
      keywords: [
        'date difference',
        'days between dates',
        'የቀን ልዩነት',
        'date calculator',
        'how many days until',
      ],
    },
    'add-days-to-date': {
      name: 'ቀናትን ወደ ቀን መጨመር',
      summary: 'ከአንድ ቀን ቀናትን፣ ሳምንታትን፣ ወራትን ወይም ዓመታትን ይጨምሩ ወይም ይቀንሱ።',
      keywords: [
        'add days to date',
        'ቀን መደመር',
        'date calculator',
        'days from date',
        'what date is 90 days from now',
      ],
    },
    'working-days-calculator': {
      name: 'የሥራ ቀናት ማስሊያ',
      summary: 'በቀኖች መካከል የሥራ ቀናትን ይቁጠሩ ወይም የሥራ ቀናትን ይጨምሩ፤ በዓላትን ጨምሮ።',
      keywords: ['working days calculator', 'business days', 'የሥራ ቀናት', 'workdays', 'networkdays'],
    },
    'week-number-calculator': {
      name: 'የሳምንት ቁጥር ማስሊያ',
      summary: 'ለማንኛውም ቀን የISO ሳምንት ቁጥርንና የዓመቱን ቀን ቁጥር ያግኙ።',
      keywords: ['week number', 'iso week', 'የሳምንት ቁጥር', 'what week is it', 'day of year'],
    },
    'bmi-calculator': {
      name: 'BMI ማስሊያ',
      summary: 'የሰውነት ክብደት መጠን ጠቋሚዎን (BMI) እና ለቁመትዎ ጤናማ የክብደት ክልልን ያስሉ።',
      keywords: ['bmi calculator', 'bmi ማስላት', 'body mass index', 'healthy weight', 'የሰውነት ክብደት'],
    },
    'loan-calculator': {
      name: 'የብድር ማስሊያ',
      summary: 'ወርሃዊ ክፍያ፣ ጠቅላላ ወለድና ሙሉ የክፍያ ሰንጠረዥ።',
      keywords: ['loan calculator', 'ብድር ማስላት', 'loan payment', 'amortization', 'repayment calculator'],
    },
    'emi-calculator': {
      name: 'EMI ማስሊያ',
      summary: 'የብድር ወርሃዊ ክፍያዎን ያስሉና የወለዱን ድርሻ ይመልከቱ።',
      keywords: [
        'emi calculator',
        'emi ማስላት',
        'equated monthly installment',
        'car loan emi',
        'home loan emi',
      ],
    },
    'mortgage-calculator': {
      name: 'የቤት ብድር ማስሊያ',
      summary: 'ወርሃዊ የቤት ብድር ክፍያ ከንብረት ታክስ፣ ኢንሹራንስና ክፍያዎች ጋር።',
      keywords: ['mortgage calculator', 'የቤት ብድር', 'home loan', 'house payment', 'mortgage payment'],
    },
    'compound-interest-calculator': {
      name: 'የውሁድ ወለድ ማስሊያ',
      summary: 'ቁጠባ በወለድና በመደበኛ ተቀማጭ እንዴት እንደሚያድግ ይመልከቱ።',
      keywords: ['compound interest', 'ውሁድ ወለድ', 'savings calculator', 'ተደራራቢ ወለድ', 'interest calculator'],
    },
    'discount-calculator': {
      name: 'የቅናሽ ማስሊያ',
      summary: 'ከሽያጭ ቅናሽ በኋላ ያለውን ዋጋ ያስሉ፤ ከፈለጉ ከታክስ ጋር።',
      keywords: ['discount calculator', 'ቅናሽ ማስላት', 'sale price', 'percent off', 'coupon calculator'],
    },
    'tip-calculator': {
      name: 'ቲፕ ማስሊያ',
      summary: 'ቲፑን ያስሉና ሂሳቡን ከጓደኞችዎ ጋር ይካፈሉ።',
      keywords: ['tip calculator', 'ቲፕ ማስላት', 'split bill', 'gratuity', 'bill splitter'],
    },
    'salary-converter': {
      name: 'የደመወዝና የሰዓት ክፍያ መቀየሪያ',
      summary: 'የሰዓት ክፍያን ወደ ዓመታዊ ደመወዝ እና በተቃራኒው ይቀይሩ፤ የተጣራ ገቢ ግምትንም ጨምሮ።',
      keywords: ['salary converter', 'hourly to salary', 'ደመወዝ ማስላት', 'annual salary', 'hourly wage'],
    },
    'profit-margin-calculator': {
      name: 'የትርፍ ህዳግ ማስሊያ',
      summary: 'ከወጪና ከዋጋ ትርፍን፣ ህዳግንና ማርክአፕን ያስሉ።',
      keywords: ['profit margin', 'ትርፍ ማስላት', 'markup calculator', 'gross margin', 'selling price'],
    },
    'break-even-calculator': {
      name: 'የBreak-Even ነጥብ ማስሊያ',
      summary: 'ወጪዎን ለመሸፈን ምን ያህል ዕቃ መሸጥ እንዳለብዎ ይወቁ።',
      keywords: ['break even calculator', 'break even point', 'ወጪ መሸፈኛ ነጥብ', 'ትርፍና ኪሳራ'],
    },
    'roi-calculator': {
      name: 'ROI ማስሊያ',
      summary: 'የኢንቨስትመንት ተመላሽን እንደ መቶኛ ያስሉ።',
      keywords: ['roi calculator', 'return on investment', 'የኢንቨስትመንት ትርፍ', 'roi ማስላት'],
    },
    'fraction-calculator': {
      name: 'የክፍልፋይ ማስሊያ',
      summary: 'ክፍልፋዮችንና ድብልቅ ቁጥሮችን ይደምሩ፣ ይቀንሱ፣ ያባዙና ያካፍሉ።',
      keywords: [
        'fraction calculator',
        'ክፍልፋይ ማስላት',
        'simplify fractions',
        'mixed numbers',
        'fraction to decimal',
      ],
    },
    'quadratic-equation-solver': {
      name: 'የኳድራቲክ እኩልታ መፍቻ',
      summary: 'ax² + bx + c = 0 ን ደረጃ በደረጃ ይፍቱ፤ ውስብስብ ሥሮችንም ጨምሮ።',
      keywords: [
        'quadratic equation solver',
        'quadratic formula',
        'discriminant',
        'roots calculator',
        'parabola vertex',
      ],
    },
    'linear-equation-solver': {
      name: 'የመስመራዊ ስርዓት መፍቻ',
      summary: 'ከ2 እስከ 6 ያልታወቁ ቁጥሮች ያሏቸውን የመስመራዊ እኩልታ ስርዓቶች ይፍቱ።',
      keywords: ['linear equation solver', 'simultaneous equations', 'system of equations', 'እኩልታ መፍታት'],
    },
    'matrix-calculator': {
      name: 'የማትሪክስ ማስሊያ',
      summary: 'ማትሪክሶችን ይደምሩ፣ ያባዙ፣ ይገልብጡ (transpose)፣ ይቀልብሱና ዲተርሚናንት ያግኙ።',
      keywords: ['matrix calculator', 'ማትሪክስ ማስላት', 'determinant', 'inverse matrix', 'matrix multiplication'],
    },
    'permutation-combination-calculator': {
      name: 'የፐርሙቴሽንና ኮምቢኔሽን ማስሊያ',
      summary: 'nPr፣ nCr እና ፋክቶሪያሎች፤ ለማንኛውም ትልቅ ቁጥር ትክክለኛ።',
      keywords: ['permutation combination', 'ncr', 'npr', 'factorial calculator', 'combinations'],
    },
    'prime-factorization-calculator': {
      name: 'የዋና አካፋዮች ማስሊያ',
      summary: 'ቁጥርን ወደ ዋና አካፋዮቹ ይተንትኑና ዋና ቁጥር መሆኑን ይፈትሹ።',
      keywords: ['prime factorization', 'ዋና ቁጥር', 'prime checker', 'is it prime', 'prime factors'],
    },
    'statistics-calculator': {
      name: 'የስታቲስቲክስ ማስሊያ',
      summary: 'ለማንኛውም ዳታ ስብስብ አማካይ፣ ሚዲያን፣ ሞድ፣ ኳርታይል እና መደበኛ መዛባት ያስሉ።',
      keywords: [
        'statistics calculator',
        'ስታቲስቲክስ',
        'average calculator',
        'median calculator',
        'descriptive statistics',
      ],
    },
    'standard-deviation-calculator': {
      name: 'የመደበኛ መዛባት ማስሊያ',
      summary: 'የናሙናና የጠቅላላ ስብስብ (population) መደበኛ መዛባትና ቫሪያንስን ከስሌቱ ጋር ያግኙ።',
      keywords: ['standard deviation', 'መደበኛ መዛባት', 'variance calculator', 'std dev', 'ቫሪያንስ'],
    },
    'number-base-converter': {
      name: 'የቁጥር መሠረት መቀየሪያ',
      summary: 'በሁለትዮሽ፣ ስምንትዮሽ፣ አስርዮሽ፣ ሄክስ እና እስከ 36 ባለ ማንኛውም መሠረት ይቀይሩ።',
      keywords: [
        'number base converter',
        'binary to decimal',
        'hex to decimal',
        'decimal to binary',
        'radix',
      ],
    },
    'currency-converter': {
      name: 'የገንዘብ መቀየሪያ',
      summary: 'ገንዘብን በየቀኑ በሚዘምን የምንዛሪ ተመን ይቀይሩ፤ ያለ ኢንተርኔትም ለመጠቀም ተቀምጧል።',
      keywords: ['currency converter', 'የገንዘብ ምንዛሪ', 'exchange rate', 'forex', 'ዶላር ወደ ብር'],
    },
    // Dev & Data
    'json-formatter': {
      name: 'JSON ቅርጸት ማስተካከያ',
      summary: 'JSON ን በንጽህና ያስተካክሉ፤ የስህተቱን ትክክለኛ መስመርና ዓምድ ይነግርዎታል።',
      keywords: ['json formatter', 'json beautify', 'json viewer', 'prettify json', 'json ማስተካከል'],
    },
    'json-validator': {
      name: 'JSON አረጋጋጭ',
      summary: 'JSON ን ይፈትሹ እና የት እንደሚሰበር በቀላል ቃላት ይመልከቱ።',
      keywords: ['json validator', 'json ማረጋገጥ', 'check json', 'json error', 'json lint'],
    },
    'json-minifier': {
      name: 'JSON ማሳነሻ',
      summary: 'JSON በተቻለ መጠን ትንሽ እንዲሆን ክፍተቶችን ያስወግዱ።',
      keywords: ['json minifier', 'minify json', 'compress json', 'json ማሳነስ'],
    },
    'json-to-csv': {
      name: 'JSON ወደ CSV',
      summary: 'የJSON ዝርዝርን በExcel ወይም በSheets ወደሚከፈት CSV ፋይል ይቀይሩ።',
      keywords: ['json to csv', 'json ወደ excel', 'convert json to csv', 'json ወደ csv መቀየር', 'spreadsheet'],
    },
    'csv-to-json': {
      name: 'CSV ወደ JSON',
      summary: 'የCSV ረድፎችን ወደ JSON ድርድር ይቀይሩ፤ መለያውን በራስ-ሰር ያውቃል።',
      keywords: ['csv to json', 'csv ወደ json መቀየር', 'excel to json', 'tsv', 'convert csv to json'],
    },
    'json-to-yaml': {
      name: 'JSON ወደ YAML',
      summary: 'JSON ን በአንድ ጠቅታ ወደ ንጹህ YAML ይቀይሩ።',
      keywords: ['json to yaml', 'json ወደ yml', 'convert json to yaml', 'yaml መቀየር'],
    },
    'yaml-to-json': {
      name: 'YAML ወደ JSON',
      summary: 'YAML ን (እና ባለብዙ ሰነድ YAML ን) ወደ ተስተካከለ JSON ይቀይሩ።',
      keywords: ['yaml to json', 'yml ወደ json', 'convert yaml to json', 'yaml መቀየር'],
    },
    'json-to-typescript': {
      name: 'JSON ወደ TypeScript',
      summary: 'ከJSON ናሙና TypeScript ዓይነቶችን ይፍጠሩ።',
      keywords: ['json to typescript', 'json ወደ ts', 'typescript interface', 'quicktype', 'json types'],
    },
    'json-sort-keys': {
      name: 'JSON ቁልፎችን መደርደር',
      summary: 'በJSON ፋይል ውስጥ ያሉትን ሁሉንም ቁልፎች በፊደል ቅደም ተከተል ይደርድሩ።',
      keywords: ['json sort keys', 'sort json', 'json መደርደር', 'alphabetical order keys'],
    },
    'base64-encode': {
      name: 'Base64 ኢንኮድ',
      summary: 'ጽሑፍን ወይም ማንኛውንም ፋይል ወደ Base64 ይቀይሩ፤ መደበኛ ወይም ለURL ተስማሚ።',
      keywords: ['base64 encode', 'base64 ኢንኮድ', 'base64 image', 'data uri', 'encoder'],
    },
    'base64-decode': {
      name: 'Base64 ዲኮድ',
      summary: 'Base64 ን ወደ ጽሑፍ ይመልሱ ወይም እንደ ፋይል ያውርዱ።',
      keywords: ['base64 decode', 'base64 ዲኮድ', 'base64 to text', 'base64 to file', 'decoder'],
    },
    'url-encode': {
      name: 'URL ኢንኮድ',
      summary: 'ጽሑፉ በአገናኝ ውስጥ ያለ ችግር እንዲሠራ በ% (percent) ኢንኮድ ያድርጉ።',
      keywords: ['url encode', 'urlencode', 'percent encoding', 'escape url', 'url ኢንኮድ'],
    },
    'url-decode': {
      name: 'URL ዲኮድ',
      summary: '%20 እና ሌሎች በ% ኢንኮድ የተደረጉ ጽሑፎችን ወደ መደበኛ ጽሑፍ ይመልሱ።',
      keywords: ['url decode', 'urldecode', 'percent decoding', 'unescape url', 'url ዲኮድ'],
    },
    'html-entities-encoder': {
      name: 'HTML Entity ኢንኮደር',
      summary: 'ጽሑፉ በHTML ውስጥ ደህንነቱ የተጠበቀ እንዲሆን < > & እና ትዕምርተ ጥቅሶችን escape ያድርጉ።',
      keywords: ['html entities encode', 'escape html', 'html escape', 'entities', 'html ኢንኮድ'],
    },
    'html-entities-decoder': {
      name: 'HTML Entity ዲኮደር',
      summary: '&amp; &lt; &#39; እና ሌሎች entities ን ወደ ጽሑፍ ይመልሱ።',
      keywords: ['html entities decode', 'unescape html', 'html unescape', 'decode entities', 'html ዲኮድ'],
    },
    'jwt-decoder': {
      name: 'JWT ዲኮደር',
      summary: 'የJSON Web Token ራስጌንና ጭነት የትም ሳይልኩ ያንብቡ።',
      keywords: ['jwt decoder', 'jwt decode', 'jwt ማንበብ', 'token', 'bearer token'],
    },
    'hash-generator': {
      name: 'Hash ማመንጫ',
      summary: 'የማንኛውም ጽሑፍ MD5፣ SHA-1፣ SHA-256፣ SHA-512፣ SHA-3 እና BLAKE3 ሃሾች።',
      keywords: ['hash generator', 'ሃሽ መስራት', 'checksum', 'md5', 'sha256', 'digest'],
    },
    'md5-hash-generator': {
      name: 'MD5 Hash ማመንጫ',
      summary: 'የጽሑፍ ወይም የፋይል MD5 ሃሽ ያግኙ።',
      keywords: ['md5 hash generator', 'md5 checksum', 'md5 online', 'md5 ሃሽ'],
    },
    'sha256-hash-generator': {
      name: 'SHA-256 Hash ማመንጫ',
      summary: 'የጽሑፍ ወይም የፋይል SHA-256 ሃሽ ያግኙ።',
      keywords: ['sha256 hash generator', 'sha-256', 'sha256 checksum', 'sha256 ሃሽ'],
    },
    'hmac-generator': {
      name: 'HMAC ማመንጫ',
      summary: 'መልዕክትን በሚስጥር ቁልፍ በHMAC-SHA256 እና በሌሎችም ይፈርሙ።',
      keywords: ['hmac generator', 'hmac sha256', 'signature', 'keyed hash', 'hmac ፊርማ'],
    },
    'file-checksum': {
      name: 'የፋይል Checksum መፈተሻ',
      summary: 'የማንኛውም ፋይል፣ ብዙ ጊጋባይት ያለውንም ጭምር፣ ሃሽ ያስሉና ያረጋግጡ።',
      keywords: ['file checksum', 'file hash', 'verify download', 'sha256 file', 'md5 file'],
    },
    'uuid-generator': {
      name: 'UUID ማመንጫ',
      summary: 'UUID v4 እና v7 ይፍጠሩ፤ አንድም ሆነ በሺዎች በአንድ ጊዜ።',
      keywords: ['uuid generator', 'uuid መስራት', 'guid', 'uuid v4', 'uuid v7', 'bulk uuid'],
    },
    'nanoid-generator': {
      name: 'NanoID ማመንጫ',
      summary: 'በራስዎ ርዝመትና ፊደላት አጫጭር ለURL ተስማሚ የዘፈቀደ መለያዎችን ይፍጠሩ።',
      keywords: ['nanoid generator', 'nano id', 'short id', 'random string', 'የዘፈቀደ መለያ'],
    },
    'ulid-generator': {
      name: 'ULID ማመንጫ',
      summary: 'ሊደረደሩ የሚችሉ ULID ዎችን ይፍጠሩና በውስጡ ያለውን ጊዜ ያንብቡ።',
      keywords: ['ulid generator', 'ulid', 'sortable id', 'ulid መስራት'],
    },
    'unix-timestamp-converter': {
      name: 'Unix Timestamp መቀየሪያ',
      summary: 'Unix ጊዜን ወደ ቀን እና ከቀን ወደ Unix ጊዜ ይቀይሩ፤ በማንኛውም የሰዓት ሰቅ።',
      keywords: ['unix timestamp', 'epoch converter', 'timestamp መቀየር', 'epoch', 'milliseconds'],
    },
    'regex-tester': {
      name: 'Regex መሞከሪያ',
      summary: 'regular expression ን በቀጥታ ይሞክሩ፤ ከቡድኖች፣ ማብራሪያዎችና መተኪያ ጋር።',
      keywords: ['regex tester', 'regex', 'regular expression', 'regex explain', 'regex match'],
    },
    'cron-expression-explainer': {
      name: 'Cron አገላለጽ ማብራሪያ',
      summary: 'የcron መርሐ ግብርን በቃላት ያብራሩና ቀጣይ የሚሠራባቸውን ጊዜያት ይዘርዝሩ።',
      keywords: ['cron expression', 'cron explainer', 'crontab', 'cron generator', 'cron መርሐ ግብር'],
    },
    'api-tester': {
      name: 'API መሞከሪያ',
      summary: 'የHTTP ጥያቄዎችን ይላኩና ምላሹን ያንብቡ፦ params፣ headers፣ body፣ auth እና cURL።',
      keywords: ['api tester', 'rest client', 'http client', 'test api online', 'curl', 'api request'],
    },
    'xml-formatter': {
      name: 'XML ቅርጸት ማስተካከያ',
      summary: 'XML ን ያስተካክሉና ያረጋግጡ።',
      keywords: ['xml formatter', 'xml validator', 'pretty xml', 'xml ማስተካከል'],
    },
    'sql-formatter': {
      name: 'SQL ቅርጸት ማስተካከያ',
      summary: 'የSQL ጥያቄዎችን ያስተካክሉና ያሳንሱ።',
      keywords: ['sql formatter', 'sql beautifier', 'pretty sql', 'sql ማስተካከል'],
    },
    'code-beautifier': {
      name: 'HTML፣ CSS እና JS ማስዋቢያ',
      summary: 'HTML፣ CSS እና JavaScript ን ያስተካክሉና ያሳንሱ።',
      keywords: ['code beautifier', 'html formatter', 'css formatter', 'js minifier', 'ኮድ ማስተካከል'],
    },
    'csv-viewer': {
      name: 'CSV መመልከቻና አርታዒ',
      summary: 'የCSV ፋይሎችን ይክፈቱ፣ ያደራጁ፣ ያጣሩና ያስተካክሉ።',
      keywords: ['csv viewer', 'csv editor', 'csv መክፈት', 'csv cleaner', 'csv ማስተካከል'],
    },
    'csv-charts': {
      name: 'CSV ገበታዎች',
      summary: 'ከCSV ፋይል ፈጣን ገበታ ይስሩ።',
      keywords: ['csv charts', 'chart from csv', 'graph csv', 'csv ግራፍ'],
    },
    'mock-data-generator': {
      name: 'የሙከራ ዳታ ማመንጫ',
      summary: 'የሙከራ ስሞችን፣ አድራሻዎችንና ረድፎችን እንደ JSON ወይም CSV ያመንጩ።',
      keywords: ['mock data generator', 'fake data', 'test data', 'faker', 'የሙከራ ዳታ'],
    },
    'http-status-codes': {
      name: 'HTTP ስቴተስ ኮዶች',
      summary: 'የእያንዳንዱ HTTP ስቴተስ ኮድ ሊፈለግ የሚችል ማጣቀሻ።',
      keywords: ['http status codes', '404', '500', 'http errors', 'http ኮድ'],
    },
    'curl-to-code': {
      name: 'cURL ወደ ኮድ መቀየሪያ',
      summary: 'የcURL ትዕዛዝን ወደ fetch፣ axios ወይም Python ይቀይሩ።',
      keywords: ['curl to code', 'curl to fetch', 'curl to python', 'curl መቀየር'],
    },
    // Color & Design
    'color-picker': {
      name: 'ቀለም መራጭና መቀየሪያ',
      summary: 'ቀለም ይምረጡና HEX፣ RGB፣ HSL፣ OKLCH እና ሌሎችንም ያግኙ።',
      keywords: ['color picker', 'ቀለም መምረጥ', 'color converter', 'eyedropper', 'hex'],
    },
    'hex-to-rgb': {
      name: 'HEX ወደ RGB',
      summary: 'የHEX የቀለም ኮድን ወደ RGB ይቀይሩ።',
      keywords: ['hex to rgb', 'hex to rgb converter', 'rgb', 'hex ወደ rgb መቀየር'],
    },
    'rgb-to-hex': {
      name: 'RGB ወደ HEX',
      summary: 'የRGB እሴቶችን ወደ HEX የቀለም ኮድ ይቀይሩ።',
      keywords: ['rgb to hex', 'rgb to hex converter', 'hex code', 'rgb ወደ hex መቀየር'],
    },
    'hex-to-hsl': {
      name: 'HEX ወደ HSL',
      summary: 'የHEX የቀለም ኮድን ወደ HSL ይቀይሩ።',
      keywords: ['hex to hsl', 'hsl', 'hex to hsl converter', 'hex ወደ hsl መቀየር'],
    },
    'oklch-converter': {
      name: 'OKLCH ቀለም መቀየሪያ',
      summary: 'ማንኛውንም ቀለም ወደ OKLCH፣ OKLAB እና LCH ይቀይሩ።',
      keywords: ['oklch converter', 'oklab', 'oklch', 'lch', 'css color 4'],
    },
    'palette-generator': {
      name: 'የቀለም ፓሌት ማመንጫ',
      summary: 'ከአንድ ቀለም የሚሄዱ የቀለም ፓሌቶችን ይስሩ።',
      keywords: [
        'color palette generator',
        'የቀለም ፓሌት',
        'color scheme',
        'complementary',
        'triadic',
        'analogous',
      ],
    },
    'color-palette-from-image': {
      name: 'ከምስል የቀለም ፓሌት',
      summary: 'ከማንኛውም ፎቶ ዋና ዋና ቀለሞችን ያውጡ።',
      keywords: [
        'color palette from image',
        'ከፎቶ ቀለም ማውጣት',
        'image colors',
        'color extractor',
        'dominant color',
      ],
    },
    'gradient-generator': {
      name: 'CSS Gradient ማመንጫ',
      summary: 'ቀጥተኛ፣ ክብ እና ሾጣጣ gradient ዎችን ይንደፉና CSS ይቅዱ።',
      keywords: ['css gradient generator', 'gradient', 'linear gradient', 'conic gradient', 'ግራዲየንት መስራት'],
    },
    'contrast-checker': {
      name: 'የቀለም ንፅፅር መፈተሻ',
      summary: 'የጽሑፍና የዳራ ቀለሞችን ከWCAG AA እና AAA ጋር ይፈትሹ።',
      keywords: ['contrast checker', 'color contrast', 'wcag', 'accessibility', 'a11y'],
    },
    'color-shades-generator': {
      name: 'የቀለም ጥላ ማመንጫ',
      summary: 'ከማንኛውም ቀለም ከ50 እስከ 950 ያለ የጥላ ደረጃ ይስሩ።',
      keywords: ['color shades generator', 'tints and shades', 'tailwind colors', 'color scale', 'የቀለም ጥላ'],
    },
    'random-color-generator': {
      name: 'የዘፈቀደ ቀለም ማመንጫ',
      summary: 'ደስ የሚሉ የዘፈቀደ ቀለሞችን ይፍጠሩ።',
      keywords: ['random color generator', 'random hex', 'የዘፈቀደ ቀለም', 'color picker random'],
    },
    'box-shadow-generator': {
      name: 'CSS Box Shadow ማመንጫ',
      summary: 'ባለ ብዙ ንብርብር ለስላሳ box shadow ይስሩና CSS ይቅዱ።',
      keywords: ['box shadow generator', 'css shadow', 'drop shadow', 'layered shadow', 'ጥላ መስራት'],
    },
    'glassmorphism-generator': {
      name: 'Glassmorphism CSS ማመንጫ',
      summary: 'በጀርባ ብዥታ የደበዘዘ የመስታወት ውጤት ይፍጠሩ።',
      keywords: ['glassmorphism generator', 'frosted glass', 'backdrop filter', 'glass ui', 'መስታወት ውጤት'],
    },
    'px-to-rem': {
      name: 'PX ወደ REM መቀየሪያ',
      summary: 'ፒክሰልን ወደ rem እና rem ን ወደ ፒክሰል ይቀይሩ።',
      keywords: ['px to rem', 'rem to px', 'css units', 'em', 'px ወደ rem መቀየር'],
    },
    'type-scale-calculator': {
      name: 'የፊደል መጠን ደረጃ ማስሊያ',
      summary: 'ከመነሻ መጠንና ምጥጥን የፊደል መጠን ደረጃ ይፍጠሩ።',
      keywords: ['type scale calculator', 'font size scale', 'modular scale', 'typography', 'የፊደል መጠን'],
    },
    // QR & Generators
    'qr-code-generator': {
      name: 'QR ኮድ ማመንጫ',
      summary: 'ለአገናኞች፣ ጽሑፍ፣ Wi-Fi፣ እውቂያዎችና ሌሎችም QR ኮዶችን ይስሩ። እንደ SVG ያውርዱ።',
      keywords: ['qr code generator', 'qr code መስራት', 'create qr', 'qr maker', 'free qr code'],
    },
    'url-qr-code': {
      name: 'URL QR ኮድ ማመንጫ',
      summary: 'ማንኛውንም የድር አድራሻ ወደ QR ኮድ ይቀይሩ።',
      keywords: ['url qr code', 'link qr code', 'website qr', 'አገናኝ qr'],
    },
    'wifi-qr-code': {
      name: 'Wi-Fi QR ኮድ ማመንጫ',
      summary: 'እንግዶች QR ኮድ በመቃኘት ከWi-Fi ጋር እንዲገናኙ ያድርጉ።',
      keywords: ['wifi qr code', 'wifi qr', 'wireless qr', 'network qr', 'የዋይፋይ qr'],
    },
    'vcard-qr-code': {
      name: 'vCard QR ኮድ ማመንጫ',
      summary: 'የእውቂያ መረጃዎን በQR ኮድ ያጋሩ።',
      keywords: ['vcard qr code', 'contact qr', 'business card qr', 'የእውቂያ qr'],
    },
    'email-qr-code': {
      name: 'ኢሜይል QR ኮድ ማመንጫ',
      summary: 'ለመላክ ዝግጁ የሆነ ኢሜይል የሚከፍት QR ኮድ ይስሩ።',
      keywords: ['email qr code', 'mailto qr', 'የኢሜይል qr'],
    },
    'sms-qr-code': {
      name: 'SMS QR ኮድ ማመንጫ',
      summary: 'የጽሑፍ መልዕክት የሚከፍት QR ኮድ ይስሩ።',
      keywords: ['sms qr code', 'text message qr', 'የsms qr'],
    },
    'qr-code-scanner': {
      name: 'QR ኮድ ስካነር',
      summary: 'QR ኮድን በካሜራዎ ወይም ከምስል ይቃኙ።',
      keywords: ['qr code scanner', 'qr reader', 'scan qr', 'qr ማንበብ', 'qr መቃኘት'],
    },
    'invoice-generator': {
      name: 'ኢንቮይስ ማመንጫ',
      summary: 'ከታክስና ከቅናሽ ጋር ዝርዝር ኢንቮይስ ይስሩ፤ በመሣሪያዎ ላይ ብቻ ይቀመጣል።',
      keywords: ['invoice generator', 'ኢንቮይስ መስራት', 'invoice maker', 'free invoice', 'billing'],
    },
    'receipt-generator': {
      name: 'ደረሰኝ ማመንጫ',
      summary: 'ቀላል ደረሰኝ ይስሩ።',
      keywords: ['receipt generator', 'receipt maker', 'ደረሰኝ መስራት', 'ሪሲት'],
    },
    'wheel-spinner': {
      name: 'ዕጣ መንኮራኩር',
      summary: 'የስሞችን ወይም የአማራጮችን መንኮራኩር ያሽከርክሩና ፍትሐዊ የዘፈቀደ አሸናፊ ያግኙ።',
      keywords: ['wheel spinner', 'spin the wheel', 'random picker wheel', 'name picker', 'ዕጣ ማውጣት'],
    },
    'random-name-picker': {
      name: 'የዘፈቀደ ስም መራጭ',
      summary: 'ከዝርዝር አንድ ወይም ከዚያ በላይ ስም በዘፈቀደ ይምረጡ።',
      keywords: ['random name picker', 'ስም መምረጥ', 'raffle', 'giveaway', 'draw'],
    },
    'random-number-generator': {
      name: 'የዘፈቀደ ቁጥር ማመንጫ',
      summary: 'በማንኛውም ክልል የዘፈቀደ ቁጥሮች፣ ከመደጋገም ጋር ወይም ያለ።',
      keywords: ['random number generator', 'የዘፈቀደ ቁጥር', 'rng', 'random integer', 'lottery numbers'],
    },
    'dice-roller': {
      name: 'ዳይስ መወርወሪያ',
      summary: 'd6፣ d20 ወይም እንደ 3d8+2 ያለ ማንኛውንም ዳይስ ይጣሉ።',
      keywords: ['dice roller', 'ዳይስ መጣል', 'roll dice', 'd20', 'dnd dice'],
    },
    'coin-flip': {
      name: 'ሳንቲም መጣል',
      summary: 'ፍትሐዊ ሳንቲም አንድ ጊዜ ወይም ብዙ ጊዜ ይጣሉ።',
      keywords: ['coin flip', 'ሳንቲም መጣል', 'heads or tails', 'flip a coin', 'ዕጣ'],
    },
    'team-generator': {
      name: 'የዘፈቀደ ቡድን ማመንጫ',
      summary: 'የስም ዝርዝርን ወደ ፍትሐዊ የዘፈቀደ ቡድኖች ይከፋፍሉ።',
      keywords: ['team generator', 'random team generator', 'ቡድን መከፋፈል', 'team picker', 'random groups'],
    },
    'utm-link-builder': {
      name: 'UTM አገናኝ ማመንጫ',
      summary: 'በማንኛውም አገናኝ ላይ የUTM መከታተያ መለኪያዎችን ይጨምሩ።',
      keywords: ['utm builder', 'utm link builder', 'campaign url', 'tracking link', 'utm አገናኝ'],
    },
    'tracking-link-cleaner': {
      name: 'የመከታተያ አገናኝ ማጽጃ',
      summary: 'ከአገናኞች utm_፣ fbclid እና gclid መከታተያዎችን ያስወግዱ።',
      keywords: ['tracking link cleaner', 'remove utm', 'clean url', 'strip tracking', 'አገናኝ ማጽዳት'],
    },
    'calendar-event-generator': {
      name: 'የቀን መቁጠሪያ ክስተት (ICS) ማመንጫ',
      summary: 'ክስተትን ወደ ማንኛውም የቀን መቁጠሪያ የሚጨምር .ics ፋይል ይስሩ።',
      keywords: ['ics generator', 'ics file', 'add to calendar', 'icalendar', 'calendar event'],
    },
    'barcode-generator': {
      name: 'ባርኮድ ማመንጫ',
      summary: 'Code 128፣ EAN እና UPC ባርኮዶችን ይስሩ።',
      keywords: ['barcode generator', 'ባርኮድ መስራት', 'ean', 'upc', 'code128'],
    },
    'signature-maker': {
      name: 'ፊርማ ማዘጋጃ',
      summary: 'ፊርማ ይሳሉ ወይም ይተይቡና ግልጽ PNG ያውርዱ።',
      keywords: ['signature maker', 'ፊርማ መስራት', 'e-signature', 'signature generator', 'online signature'],
    },
    // Privacy & Security
    'password-generator': {
      name: 'የይለፍ ቃል ማመንጫ',
      summary: 'በአሳሽዎ ደህንነቱ በተጠበቀ የዘፈቀደ ቁጥር አመንጪ ጠንካራ የይለፍ ቃሎችን ይፍጠሩ።',
      keywords: [
        'password generator',
        'የይለፍ ቃል መስራት',
        'random password',
        'strong password',
        'secure password',
      ],
    },
    'password-strength-checker': {
      name: 'የይለፍ ቃል ጥንካሬ መፈተሻ',
      summary: 'የይለፍ ቃልዎን ለመስበር ምን ያህል ጊዜ እንደሚወስድ የትም ሳይልኩ ይወቁ።',
      keywords: ['password strength checker', 'password checker', 'የይለፍ ቃል መፈተሽ', 'zxcvbn', 'how strong'],
    },
    'passphrase-generator': {
      name: 'Passphrase ማመንጫ',
      summary: 'ከዘፈቀደ ቃላት ለማስታወስ ቀላል የሆኑ የይለፍ ሐረጎችን (passphrase) ይፍጠሩ።',
      keywords: [
        'passphrase generator',
        'diceware',
        'word password',
        'memorable password',
        'passphrase መስራት',
      ],
    },
    'api-key-generator': {
      name: 'API ቁልፍና ሚስጥር ማመንጫ',
      summary: 'በhex፣ Base64 ወይም ፊደል-ቁጥር የዘፈቀደ ቶከኖችን ይፍጠሩ።',
      keywords: ['api key generator', 'token generator', 'secret key', 'random hex', 'api token'],
    },
    'text-encryptor': {
      name: 'ጽሑፍ መመስጠርና መፍታት',
      summary: 'መልዕክትን በይለፍ ቃል በAES-256 ያመስጥሩ። ወደ ኢንተርኔት ምንም አይላክም።',
      keywords: [
        'text encryptor',
        'ጽሑፍ ማመስጠር',
        'aes encryption',
        'encrypt text',
        'decrypt text',
        'secure message',
      ],
    },
    'file-encryptor': {
      name: 'ፋይል መመስጠርና መፍታት',
      summary: 'ማንኛውንም ፋይል በአሳሽዎ ውስጥ በይለፍ ቃል በAES-256 ይቆልፉ።',
      keywords: ['file encryptor', 'ፋይል ማመስጠር', 'encrypt file', 'password protect file', 'decrypt file'],
    },
    'metadata-cleaner': {
      name: 'Metadata ማጽጃ',
      summary: 'ከምስሎች፣ PDF እና Office ፋይሎች የተደበቀ metadata ያስወግዱ።',
      keywords: ['metadata cleaner', 'metadata ማጽዳት', 'remove metadata', 'clean file', 'ፋይል ማጽዳት'],
    },
    'browser-privacy-check': {
      name: 'የአሳሽ ግላዊነት ፍተሻ',
      summary: 'አሳሽዎ ስለእርስዎ ምን እንደሚገልጥ ይመልከቱ።',
      keywords: ['browser privacy check', 'what is my browser', 'fingerprint', 'የአሳሽ ግላዊነት'],
    },
    'network-proof-badge': {
      name: 'የኔትወርክ ማረጋገጫ',
      summary: 'መሣሪያን ሲጠቀሙ ምንም እንደማይሰቀል የቀጥታ ማረጋገጫ።',
      keywords: ['network proof', 'no upload', 'privacy proof', 'ምንም አይሰቀልም'],
    },
    // Time & Focus
    'pomodoro-timer': {
      name: 'ፖሞዶሮ ሰዓት ቆጣሪ',
      summary: 'በአሳሽዎ ውስጥ የትኩረትና የእረፍት ዑደቶች፤ በእያንዳንዱ መጨረሻ ድምፅ ያሰማል።',
      keywords: ['pomodoro timer', 'ፖሞዶሮ', 'pomodoro technique', 'study timer', 'focus timer'],
    },
    'countdown-timer': {
      name: 'የሚቀሩ ቀናት ቆጣሪ',
      summary: 'እስከ አንድ ቀን ድረስ ይቁጠሩና ከክስተቱ ስም ጋር አገናኙን ያጋሩ።',
      keywords: ['countdown timer', 'countdown to date', 'ቀን ቆጠራ', 'days until', 'event countdown'],
    },
    'online-timer': {
      name: 'ኦንላይን ሰዓት ቆጣሪ',
      summary: 'ለደቂቃዎች ወይም ለሰዓታት ቆጣሪ ያዘጋጁ፤ ለአፍታ ማቆምና ማንቂያ አለው።',
      keywords: ['online timer', 'ሰዓት ቆጣሪ', 'timer', 'alarm timer', 'set a timer'],
    },
    'world-clock': {
      name: 'የዓለም ሰዓት',
      summary: 'በማንኛውም ከተማ ያለውን ሰዓት ጎን ለጎን በአንድ ጊዜ ይመልከቱ።',
      keywords: ['world clock', 'የዓለም ሰዓት', 'time in cities', 'current time around the world', 'clock'],
    },
    'time-zone-converter': {
      name: 'የሰዓት ሰቅ መቀየሪያ',
      summary: 'ሰዓትን ከአንድ ሰቅ ወደ ሌላ ይቀይሩ፤ የቀን ብርሃን ቁጠባ ጊዜ ይታሰባል።',
      keywords: ['time zone converter', 'timezone converter', 'የሰዓት ሰቅ', 'convert time', 'gmt converter'],
    },
    'meeting-planner': {
      name: 'የስብሰባ እቅድ አውጪ',
      summary: 'በተለያዩ የሰዓት ሰቆች ለሁሉም የሚስማሙ ሰዓታትን ያግኙ።',
      keywords: [
        'meeting planner',
        'best time to meet',
        'overlap hours',
        'ስብሰባ ማቀድ',
        'schedule across timezones',
      ],
    },
    stopwatch: {
      name: 'ስቶፕዋች',
      summary: 'በጀርባ መቁጠሩን የሚቀጥል የዙር ጊዜ ያለው ስቶፕዋች።',
      keywords: ['stopwatch', 'online stopwatch', 'ስቶፕዋች', 'lap timer', 'timer with laps'],
    },
    'scratchpad-notes': {
      name: 'ፈጣን ማስታወሻ',
      summary: 'በሚጽፉበት ጊዜ የሚቀመጡ ማስታወሻዎች፣ ከmarkdown ጋር። ከመሣሪያዎ አይወጡም።',
      keywords: ['scratchpad notes', 'notepad', 'online notes', 'ማስታወሻ መያዝ', 'quick notes'],
    },
    'todo-kanban-board': {
      name: 'የሥራ ዝርዝርና Kanban ሰሌዳ',
      summary: 'በመሣሪያዎ ላይ በሚኖር ሰሌዳ ላይ ሥራዎችን በዓምዶች መካከል ያንቀሳቅሱ።',
      keywords: ['kanban board', 'to do list', 'የሥራ ዝርዝር', 'task board', 'trello alternative'],
    },
    'ambient-sounds': {
      name: 'የትኩረት ድባብ ድምፆች',
      summary: 'ለማተኮር የሚረዱ የዝናብ፣ የድምፅ ጫጫታና የባይኖራል ቢትስ ድምፆች።',
      keywords: ['ambient sounds', 'white noise', 'rain sounds', 'focus music', 'binaural beats'],
    },
  },
}
