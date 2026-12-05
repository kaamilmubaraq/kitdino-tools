import type { RegistryTranslation } from './types'

export const km: RegistryTranslation = {
  categories: {
    pdf: { name: 'PDF', blurb: 'បញ្ចូល បំបែក បង្រួម និងចុះហត្ថលេខា PDF' },
    image: { name: 'រូបភាព', blurb: 'បម្លែង បង្រួម ប្តូរទំហំ និងសម្អាតរូបថត' },
    media: { name: 'វីដេអូ និងសំឡេង', blurb: 'កាត់ បម្លែង និងបង្រួមវីដេអូ និងសំឡេង' },
    convert: { name: 'បម្លែង និងបង្ហាប់', blurb: 'ប្តូរទម្រង់ឯកសារ និងបង្ហាប់ ឬពន្លា ZIP' },
    writing: { name: 'ការសរសេរ', blurb: 'រាប់ ប្រៀបធៀប ធ្វើទ្រង់ទ្រាយ និងយោងអត្ថបទ' },
    latex: { name: 'LaTeX', blurb: 'សរសេរ ចងក្រង និងមើលជាមុន LaTeX ក្នុងកម្មវិធីរុករក' },
    study: { name: 'ការសិក្សា', blurb: 'ពិន្ទុ កាតរៀន និងជំនួយការសិក្សា' },
    calc: { name: 'ម៉ាស៊ីនគិតលេខ', blurb: 'គណិតវិទ្យា ខ្នាត ភាគរយ និងកាលបរិច្ឆេទ' },
    dev: { name: 'អ្នកអភិវឌ្ឍន៍ និងទិន្នន័យ', blurb: 'JSON ការអ៊ិនកូដ ហាស និងច្រើនទៀត' },
    color: { name: 'ពណ៌ និងការរចនា', blurb: 'ជ្រើស បម្លែង និងពិនិត្យពណ៌' },
    generate: { name: 'QR និងឧបករណ៍បង្កើត', blurb: 'កូដ QR វិក្កយបត្រ និងឧបករណ៍ជ្រើសចៃដន្យ' },
    privacy: { name: 'ឯកជនភាព និងសុវត្ថិភាព', blurb: 'ពាក្យសម្ងាត់ និងឯកសារឯកជន' },
    time: { name: 'ពេលវេលា និងការផ្តោតអារម្មណ៍', blurb: 'នាឡិកាកំណត់ម៉ោង ល្វែងម៉ោង និងកំណត់ចំណាំ' },
  },
  tools: {
    // PDF
    'merge-pdf': {
      name: 'បញ្ចូល PDF',
      summary: 'បញ្ចូល PDF ជាច្រើនជាឯកសារតែមួយតាមលំដាប់ណាក៏បាន។',
      keywords: ['បញ្ចូលឯកសារ pdf', 'merge pdf', 'ភ្ជាប់ pdf', 'បញ្ចូល pdf ឥតគិតថ្លៃ', 'combine pdf'],
    },
    'split-pdf': {
      name: 'បំបែក PDF',
      summary: 'កាត់ PDF តាមជួរទំព័រ រៀងរាល់ N ទំព័រ ឬមួយទំព័រមួយឯកសារ។',
      keywords: ['ញែក pdf', 'split pdf', 'កាត់ pdf', 'ចែក pdf', 'បំបែកទំព័រ pdf'],
    },
    'organize-pdf': {
      name: 'រៀបចំ PDF',
      summary: 'តម្រៀប បង្វិល លុប និងចម្លងទំព័រនៅលើក្រឡាទំព័រ។',
      keywords: ['រៀបចំទំព័រ pdf', 'organize pdf', 'តម្រៀបទំព័រ', 'ចម្លងទំព័រ pdf'],
    },
    'reorder-pdf-pages': {
      name: 'តម្រៀបទំព័រ PDF ឡើងវិញ',
      summary: 'អូសទំព័រនៃ PDF ទៅលំដាប់ថ្មី។',
      keywords: ['ប្តូរលំដាប់ទំព័រ pdf', 'reorder pdf', 'រៀបទំព័រ pdf', 'រុញទំព័រ pdf'],
    },
    'rotate-pdf': {
      name: 'បង្វិល PDF',
      summary: 'បង្វិលទំព័រទាំងអស់ ឬខ្លះនៃ PDF 90 180 ឬ 270 ដឺក្រេ។',
      keywords: ['បង្វិលទំព័រ pdf', 'rotate pdf', 'ត្រឡប់ pdf', 'pdf ដួលចំហៀង'],
    },
    'delete-pdf-pages': {
      name: 'លុបទំព័រ PDF',
      summary: 'ដកទំព័រដែលមិនចង់បានចេញពី PDF។',
      keywords: ['លុបទំព័រ pdf', 'delete pages pdf', 'ដកទំព័រ pdf', 'កាត់ទំព័រចេញ'],
    },
    'extract-pdf-pages': {
      name: 'ស្រង់ទំព័រ PDF',
      summary: 'រក្សាទុកតែទំព័រដែលអ្នកជ្រើសជា PDF ថ្មី។',
      keywords: ['ស្រង់ទំព័រ pdf', 'extract pdf pages', 'ជ្រើសទំព័រ pdf', 'យកទំព័រ pdf'],
    },
    'add-page-numbers-to-pdf': {
      name: 'ដាក់លេខទំព័រក្នុង PDF',
      summary: 'ដាក់លេខទំព័រ PDF ជា 3 / 10, i, ii, iii ឬ A, B, C នៅកន្លែងណាក៏បាន។',
      keywords: ['ដាក់លេខទំព័រ pdf', 'page numbers pdf', 'ដាក់លេខ pdf', 'លេខទំព័រ'],
    },
    'watermark-pdf': {
      name: 'ដាក់ Watermark លើ PDF',
      summary: 'បោះត្រាអក្សរ ឬឡូហ្គោលើទំព័រ PDF មួយដង ឬច្រើនដង ជាមួយភាពស្រអាប់ និងមុំ។',
      keywords: ['watermark pdf', 'ដាក់ watermark', 'បោះត្រា pdf', 'ដាក់ឡូហ្គោលើ pdf', 'ដាក់អក្សរលើ pdf'],
    },
    'reverse-pdf-pages': {
      name: 'បញ្ច្រាសទំព័រ PDF',
      summary: 'ត្រឡប់លំដាប់ទំព័រ PDF ឱ្យទំព័រចុងក្រោយមកមុន។',
      keywords: ['reverse pdf', 'ត្រឡប់លំដាប់ pdf', 'ទំព័រចុងមកមុន', 'បញ្ច្រាសទំព័រ pdf'],
    },
    'n-up-pdf': {
      name: 'PDF ច្រើនទំព័រក្នុងមួយសន្លឹក',
      summary: 'បោះពុម្ព PDF 2 4 6 ឬ 9 ទំព័រលើសន្លឹកតែមួយ ដើម្បីសន្សំក្រដាស។',
      keywords: ['pdf ច្រើនទំព័រក្នុងមួយសន្លឹក', 'n-up pdf', 'បោះពុម្ពច្រើនទំព័រ', 'សន្សំក្រដាស'],
    },
    'pdf-to-booklet': {
      name: 'PDF ទៅជាសៀវភៅតូច',
      summary: 'តម្រៀបទំព័រ ដើម្បីឱ្យឯកសារបោះពុម្ពពីរមុខបត់ជាសៀវភៅតូច។',
      keywords: ['pdf booklet', 'ធ្វើសៀវភៅតូចពី pdf', 'បោះពុម្ពសៀវភៅ', 'បត់ជាសៀវភៅ'],
    },
    'flatten-pdf': {
      name: 'Flatten PDF',
      summary: 'ប្តូរប្រអប់ទម្រង់ទៅជាខ្លឹមសារទំព័រធម្មតា ដើម្បីកុំឱ្យអ្នកណាកែបាន។',
      keywords: ['flatten pdf', 'ចាក់សោទម្រង់ pdf', 'pdf កែមិនបាន', 'flatten form pdf'],
    },
    'split-pdf-odd-even': {
      name: 'បំបែក PDF ទំព័រសេស និងគូ',
      summary: 'រក្សាទុកទំព័រសេស និងទំព័រគូនៃ PDF ជាពីរឯកសារ។',
      keywords: ['ទំព័រសេស pdf', 'ទំព័រគូ pdf', 'odd even pdf', 'បំបែកសេសគូ'],
    },
    'bates-numbering-pdf': {
      name: 'ដាក់លេខ Bates លើ PDF',
      summary: 'បោះត្រាលេខឯកសារតាមលំដាប់ដូច DOC-000123 លើគ្រប់ទំព័រ។',
      keywords: ['bates numbering', 'លេខ bates pdf', 'ដាក់លេខឯកសារ pdf', 'លេខរៀងឯកសារ'],
    },
    'image-to-pdf': {
      name: 'រូបភាពទៅ PDF',
      summary: 'បម្លែងរូបភាព JPG PNG និង WebP ជា PDF មួយ។',
      keywords: ['រូបភាពទៅ pdf', 'image to pdf', 'រូបទៅ pdf', 'បម្លែងរូបជា pdf', 'photo to pdf'],
    },
    'jpg-to-pdf': {
      name: 'JPG ទៅ PDF',
      summary: 'បម្លែងរូបថត JPG ជា PDF ជាមួយទំហំទំព័រ និងរឹម។',
      keywords: ['jpg to pdf', 'បម្លែង jpg ទៅ pdf', 'រូបថតទៅ pdf', 'jpeg ទៅ pdf'],
    },
    'png-to-pdf': {
      name: 'PNG ទៅ PDF',
      summary: 'បម្លែងរូប PNG ជា PDF ជាមួយទំហំទំព័រ និងរឹម។',
      keywords: ['png to pdf', 'បម្លែង png ទៅ pdf', 'រូប png ទៅ pdf', 'បញ្ចូល png ជា pdf'],
    },
    'pdf-to-jpg': {
      name: 'PDF ទៅ JPG',
      summary: 'រក្សាទុកគ្រប់ទំព័រ PDF ជារូប JPG ក្នុង ZIP។',
      keywords: ['pdf to jpg', 'បម្លែង pdf ទៅ jpg', 'pdf ទៅរូបភាព', 'pdf ទៅ jpeg'],
    },
    'pdf-to-png': {
      name: 'PDF ទៅ PNG',
      summary: 'រក្សាទុកគ្រប់ទំព័រ PDF ជារូប PNG ច្បាស់ក្នុង ZIP។',
      keywords: ['pdf to png', 'បម្លែង pdf ទៅ png', 'pdf ទៅរូបភាព png', 'ទំព័រ pdf ជា png'],
    },
    'pdf-to-webp': {
      name: 'PDF ទៅ WebP',
      summary: 'រក្សាទុកគ្រប់ទំព័រ PDF ជារូប WebP តូចក្នុង ZIP។',
      keywords: ['pdf to webp', 'បម្លែង pdf ទៅ webp', 'pdf ទៅ webp', 'ទំព័រ pdf ជា webp'],
    },
    'unlock-pdf': {
      name: 'ដោះសោ PDF',
      summary: 'ដកពាក្យសម្ងាត់ PDF ឬការកំហិតបោះពុម្ព និងចម្លង។',
      keywords: ['unlock pdf', 'ដកពាក្យសម្ងាត់ pdf', 'ដោះសោ pdf', 'បើក pdf ដែលមានពាក្យសម្ងាត់', 'ដក password pdf'],
    },
    'protect-pdf': {
      name: 'ដាក់ពាក្យសម្ងាត់ PDF',
      summary: 'ចាក់សោ PDF ដោយពាក្យសម្ងាត់ និងការអ៊ិនគ្រីប AES-256។',
      keywords: ['protect pdf', 'ដាក់ password pdf', 'ចាក់សោ pdf', 'អ៊ិនគ្រីប pdf', 'ការពារ pdf'],
    },
    'compress-pdf': {
      name: 'បង្រួម PDF',
      summary: 'បន្ថយទំហំ PDF ដោយខ្ចប់ឡើងវិញ បង្រួមរូបថតខ្លាំងជាងមុន ឬតាមទំហំដែលចង់បាន។',
      keywords: ['compress pdf', 'បង្រួមទំហំ pdf', 'បន្ថយទំហំ pdf', 'កាត់បន្ថយ pdf', 'pdf តូច'],
    },
    'compress-pdf-to-1mb': {
      name: 'បង្រួម PDF ក្រោម 1 MB',
      summary: 'បង្រួម PDF ឱ្យតូចជាង 1 MB សម្រាប់ទម្រង់បែបបទ និងការផ្ទុកឡើង។',
      keywords: ['បង្រួម pdf ក្រោម 1mb', 'compress pdf to 1mb', 'pdf 1mb', 'បន្ថយ pdf ទៅ 1mb'],
    },
    'compress-pdf-to-200kb': {
      name: 'បង្រួម PDF ក្រោម 200 KB',
      summary: 'បង្រួម PDF ឱ្យតូចជាង 200 KB សម្រាប់ការផ្ទុកឡើងដែលមានកំណត់តឹង។',
      keywords: ['បង្រួម pdf ក្រោម 200kb', 'compress pdf to 200kb', 'pdf 200kb', 'បន្ថយ pdf ទៅ 200kb'],
    },
    'pdf-to-text': {
      name: 'PDF ទៅអក្សរ',
      summary: 'ចម្លងអក្សរដែលអាចជ្រើសបានចេញពី PDF តាមទំព័រ។',
      keywords: ['pdf to text', 'ចម្លងអក្សរពី pdf', 'ស្រង់អក្សរ pdf', 'pdf ទៅ txt'],
    },
    'sign-pdf': {
      name: 'ចុះហត្ថលេខា PDF',
      summary: 'គូស ឬផ្ទុកហត្ថលេខារបស់អ្នកឡើង រួចដាក់លើទំព័រ PDF។',
      keywords: ['sign pdf', 'ចុះហត្ថលេខា pdf', 'ហត្ថលេខាអេឡិចត្រូនិក', 'ដាក់ហត្ថលេខាលើ pdf', 'e-sign'],
    },
    'edit-pdf-metadata': {
      name: 'កែ Metadata PDF',
      summary: 'មើល និងប្តូរចំណងជើង អ្នកនិពន្ធ និងប្រធានបទនៃ PDF។',
      keywords: ['pdf metadata', 'កែព័ត៌មាន pdf', 'ប្តូរអ្នកនិពន្ធ pdf', 'កែចំណងជើង pdf'],
    },
    'remove-pdf-metadata': {
      name: 'លុប Metadata PDF',
      summary: 'លុបអ្នកនិពន្ធ កម្មវិធី និងកាលបរិច្ឆេទពី PDF មុនចែករំលែក។',
      keywords: ['លុប metadata pdf', 'remove metadata pdf', 'លុបព័ត៌មានឯកជន pdf', 'សម្អាត pdf'],
    },
    'pdf-page-counter': {
      name: 'រាប់ទំព័រ PDF',
      summary: 'រាប់ទំព័រនៃ PDF និងមើលទំហំទំព័រ។',
      keywords: ['រាប់ទំព័រ pdf', 'pdf មានប៉ុន្មានទំព័រ', 'page count pdf', 'ចំនួនទំព័រ pdf'],
    },
    'pdf-to-word': {
      name: 'PDF ទៅ Word',
      summary: 'បម្លែង PDF ជាឯកសារ Word ដែលអាចកែបាន (អក្សរ និងប្លង់ជាមូលដ្ឋាន)។',
      keywords: ['pdf to word', 'បម្លែង pdf ទៅ word', 'pdf ទៅ docx', 'pdf ទៅ doc', 'កែ pdf ក្នុង word'],
    },
    'word-to-pdf': {
      name: 'Word ទៅ PDF',
      summary: 'បម្លែងឯកសារ Word ជា PDF រួមទាំងចំណងជើង បញ្ជី តារាង និងរូបភាព។',
      keywords: ['word to pdf', 'បម្លែង word ទៅ pdf', 'docx ទៅ pdf', 'doc ទៅ pdf'],
    },
    'document-scanner': {
      name: 'ម៉ាស៊ីនស្កេនឯកសារ',
      summary: 'ស្កេនក្រដាសដោយកាមេរ៉ា តម្រង់ទំព័រ សម្អាត រួចរក្សាទុកជា PDF មួយ។',
      keywords: ['ស្កេនឯកសារ', 'document scanner', 'ស្កេនជា pdf', 'ស្កេនដោយទូរស័ព្ទ', 'scan to pdf'],
    },
    'ocr-pdf': {
      name: 'OCR PDF',
      summary: 'ធ្វើឱ្យ PDF ស្កេនអាចស្វែងរក និងចម្លងបាន។ អាន 17 ភាសានៅលើឧបករណ៍។',
      keywords: ['ocr pdf', 'ស្កេនជាអក្សរ', 'pdf ស្កេនទៅអក្សរ', 'ស្វែងរកក្នុង pdf ស្កេន', 'ocr ភាសាខ្មែរ'],
    },
    'pdf-editor': {
      name: 'កម្មវិធីកែ PDF',
      summary: 'កែពាក្យក្នុង PDF កត់ចំណាំ ចុះហត្ថលេខា លាបខ្មៅផ្នែកឯកជន និងតម្រៀបទំព័រ។',
      keywords: ['កែ pdf', 'pdf editor', 'edit pdf', 'កែអក្សរក្នុង pdf', 'កម្មវិធីកែ pdf ឥតគិតថ្លៃ'],
    },
    'crop-pdf': {
      name: 'ច្រឹប PDF',
      summary: 'កាត់រឹមទំព័រ PDF។',
      keywords: ['crop pdf', 'កាត់រឹម pdf', 'ច្រឹបទំព័រ pdf', 'កាត់ព្រំ pdf'],
    },
    'redact-pdf': {
      name: 'លាបខ្មៅលើ PDF',
      summary: 'លាបខ្មៅអក្សរ និងតំបន់ឯកជនក្នុង PDF ជាអចិន្ត្រៃយ៍។',
      keywords: ['redact pdf', 'លាក់អក្សរក្នុង pdf', 'លាបខ្មៅ pdf', 'លុបព័ត៌មានសំខាន់ pdf'],
    },
    'compare-pdfs': {
      name: 'ប្រៀបធៀប PDF',
      summary: 'រកមើលពាក្យ និងទំព័រដែលខុសគ្នារវាង PDF ពីរកំណែ។',
      keywords: ['compare pdf', 'ប្រៀបធៀប pdf', 'ពិនិត្យភាពខុសគ្នា pdf', 'pdf ពីរកំណែ'],
    },
    // Image
    'image-converter': {
      name: 'បម្លែងរូបភាព',
      summary: 'បម្លែងរវាង JPG PNG WebP AVIF BMP និង ICO។ គ្មានអ្វីត្រូវបានផ្ទុកឡើងទេ។',
      keywords: ['image converter', 'បម្លែងរូបភាព', 'បម្លែងប្រភេទរូប', 'បម្លែងទម្រង់រូបភាព', 'convert image'],
    },
    'heic-to-jpg': {
      name: 'HEIC ទៅ JPG',
      summary: 'បម្លែងរូបថត HEIC ពី iPhone ជា JPG ដែលបើកបានគ្រប់ទីកន្លែង។',
      keywords: ['heic to jpg', 'បម្លែង heic ទៅ jpg', 'រូប iphone ទៅ jpg', 'heic ទៅ jpeg', 'បើករូប heic'],
    },
    'heic-to-png': {
      name: 'HEIC ទៅ PNG',
      summary: 'បម្លែងរូបថត HEIC ពី iPhone ជា PNG គ្មានបាត់បង់គុណភាព។',
      keywords: ['heic to png', 'បម្លែង heic ទៅ png', 'រូប iphone ទៅ png', 'heic ទៅ png online'],
    },
    'png-to-jpg': {
      name: 'PNG ទៅ JPG',
      summary: 'បម្លែង PNG ជា JPG តូចជាង ជាមួយផ្ទៃខាងក្រោយជំនួសភាពថ្លា។',
      keywords: ['png to jpg', 'បម្លែង png ទៅ jpg', 'png ទៅ jpeg', 'បម្លែងរូប png'],
    },
    'jpg-to-png': {
      name: 'JPG ទៅ PNG',
      summary: 'បម្លែងរូបថត JPG ជា PNG គ្មានបាត់បង់គុណភាព។',
      keywords: ['jpg to png', 'បម្លែង jpg ទៅ png', 'jpeg ទៅ png', 'បម្លែងរូប jpg'],
    },
    'webp-to-jpg': {
      name: 'WebP ទៅ JPG',
      summary: 'បម្លែងរូប WebP ជា JPG ដែលដំណើរការគ្រប់កម្មវិធី។',
      keywords: ['webp to jpg', 'បម្លែង webp ទៅ jpg', 'webp ទៅ jpeg', 'បើករូប webp'],
    },
    'webp-to-png': {
      name: 'WebP ទៅ PNG',
      summary: 'បម្លែងរូប WebP ជា PNG ហើយរក្សាភាពថ្លា។',
      keywords: ['webp to png', 'បម្លែង webp ទៅ png', 'webp ទៅ png online', 'រូប webp ទៅ png'],
    },
    'png-to-webp': {
      name: 'PNG ទៅ WebP',
      summary: 'បន្ថយទំហំ PNG ជា WebP ហើយរក្សាភាពថ្លា។',
      keywords: ['png to webp', 'បម្លែង png ទៅ webp', 'png ទៅ webp online', 'បង្រួមរូប png'],
    },
    'jpg-to-webp': {
      name: 'JPG ទៅ WebP',
      summary: 'បម្លែងរូបថត JPG ជា WebP ដែលតូចជាង។',
      keywords: ['jpg to webp', 'បម្លែង jpg ទៅ webp', 'jpeg ទៅ webp', 'jpg ទៅ webp online'],
    },
    'avif-to-jpg': {
      name: 'AVIF ទៅ JPG',
      summary: 'បម្លែងរូប AVIF ជា JPG ដែលបើកបានគ្រប់ទីកន្លែង។',
      keywords: ['avif to jpg', 'បម្លែង avif ទៅ jpg', 'avif ទៅ jpeg', 'បើករូប avif'],
    },
    'avif-to-png': {
      name: 'AVIF ទៅ PNG',
      summary: 'បម្លែងរូប AVIF ជា PNG។',
      keywords: ['avif to png', 'បម្លែង avif ទៅ png', 'avif ទៅ png online', 'រូប avif ទៅ png'],
    },
    'jpg-to-avif': {
      name: 'JPG ទៅ AVIF',
      summary: 'បង្រួមរូបថតជា AVIF ទម្រង់រូបភាពវេបតូចបំផុត។',
      keywords: ['jpg to avif', 'បម្លែង jpg ទៅ avif', 'jpeg ទៅ avif', 'បង្រួមរូបជា avif'],
    },
    'gif-to-png': {
      name: 'GIF ទៅ PNG',
      summary: 'រក្សាទុករូបទីមួយនៃ GIF ជា PNG។',
      keywords: ['gif to png', 'បម្លែង gif ទៅ png', 'gif ទៅ png online', 'យករូបពី gif'],
    },
    'bmp-to-png': {
      name: 'BMP ទៅ PNG',
      summary: 'បម្លែងរូប BMP ចាស់ជា PNG ដែលតូច។',
      keywords: ['bmp to png', 'បម្លែង bmp ទៅ png', 'bmp ទៅ png online', 'រូប bmp'],
    },
    'image-to-bmp': {
      name: 'រូបភាពទៅ BMP',
      summary: 'បម្លែងរូបភាពណាមួយជាឯកសារ BMP 24 ប៊ីត។',
      keywords: ['image to bmp', 'បម្លែងរូបទៅ bmp', 'jpg ទៅ bmp', 'png ទៅ bmp'],
    },
    'image-to-ico': {
      name: 'រូបភាពទៅ ICO',
      summary: 'បង្កើតរូបតំណាង (ICO) សម្រាប់ Windows ឬកម្មវិធីរុករក ពីរូបភាពណាមួយ។',
      keywords: ['image to ico', 'បម្លែងរូបទៅ ico', 'png ទៅ ico', 'បង្កើត icon', 'jpg ទៅ ico'],
    },
    'compress-image': {
      name: 'បង្រួមរូបភាព',
      summary: 'បង្រួមឯកសារ JPG PNG WebP និង AVIF ហើយមើលទំហំមុន និងក្រោយ។',
      keywords: ['compress image', 'បង្រួមរូបភាព', 'បន្ថយទំហំរូប', 'បង្រួមរូបថត', 'ធ្វើឱ្យរូបតូច'],
    },
    'batch-compress-images': {
      name: 'បង្រួមរូបភាពច្រើនក្នុងពេលតែមួយ',
      summary: 'បង្រួមរូបថតច្រើនព្រមគ្នា ហើយទាញយកជា ZIP។',
      keywords: ['បង្រួមរូបច្រើន', 'batch compress image', 'បង្រួមរូបថតច្រើនសន្លឹក', 'compress images zip'],
    },
    'compress-jpg': {
      name: 'បង្រួម JPG',
      summary: 'បង្រួមរូបថត JPG ឱ្យតូចដោយប្រើ MozJPEG ហើយនៅតែច្បាស់។',
      keywords: ['compress jpg', 'បង្រួម jpg', 'បន្ថយទំហំ jpg', 'បង្រួម jpeg', 'jpg តូច'],
    },
    'compress-png': {
      name: 'បង្រួម PNG',
      summary: 'បង្រួម PNG គ្មានបាត់បង់គុណភាព៖ ឯកសារតូចជាង ភីកសែលដូចដើម។',
      keywords: ['compress png', 'បង្រួម png', 'បន្ថយទំហំ png', 'optimize png'],
    },
    'compress-webp': {
      name: 'បង្រួម WebP',
      summary: 'បង្រួមរូប WebP ហើយប្រៀបធៀបទំហំ។',
      keywords: ['compress webp', 'បង្រួម webp', 'បន្ថយទំហំ webp', 'webp តូច'],
    },
    'compress-image-to-100kb': {
      name: 'បង្រួមរូបភាពក្រោម 100 KB',
      summary: 'បង្រួមរូបភាពឱ្យតូចជាង 100 KB ដោយរក្សាគុណភាពល្អបំផុតដែលអាច។',
      keywords: ['បង្រួមរូបក្រោម 100kb', 'compress image to 100kb', 'រូប 100kb', 'បន្ថយរូបទៅ 100kb'],
    },
    'compress-image-to-200kb': {
      name: 'បង្រួមរូបភាពក្រោម 200 KB',
      summary: 'បង្រួមរូបភាពឱ្យតូចជាង 200 KB ដោយរក្សាគុណភាពល្អបំផុតដែលអាច។',
      keywords: ['បង្រួមរូបក្រោម 200kb', 'compress image to 200kb', 'រូប 200kb', 'បន្ថយរូបទៅ 200kb'],
    },
    'resize-image': {
      name: 'ប្តូរទំហំរូបភាព',
      summary: 'ប្តូរទំហំរូបថតតាមភីកសែល ភាគរយ ឬទំហំកំណត់ទុក មួយ ឬច្រើនក្នុងពេលតែមួយ។',
      keywords: ['resize image', 'ប្តូរទំហំរូប', 'កែទំហំរូបភាព', 'បង្រួមទំហំរូបភាព', 'ពង្រីករូបភាព'],
    },
    'batch-resize-images': {
      name: 'ប្តូរទំហំរូបភាពច្រើន',
      summary: 'ប្តូរទំហំរូបថតច្រើនព្រមគ្នាទៅទំហំតែមួយ ហើយទាញយកជា ZIP។',
      keywords: ['ប្តូរទំហំរូបច្រើន', 'batch resize image', 'ប្តូរទំហំរូបជាបាច់', 'resize images zip'],
    },
    'watermark-image': {
      name: 'ដាក់ Watermark លើរូបភាព',
      summary: 'បន្ថែមអក្សរ ឬឡូហ្គោលើរូបថត នៅជ្រុង ឬម្តងហើយម្តងទៀត ជាមួយភាពស្រអាប់។',
      keywords: ['watermark image', 'ដាក់ watermark លើរូប', 'ដាក់ឡូហ្គោលើរូប', 'ដាក់អក្សរលើរូប', 'ដាក់ឈ្មោះលើរូប'],
    },
    'social-image-resizer': {
      name: 'ប្តូរទំហំរូបភាពបណ្តាញសង្គម',
      summary: 'ប្តូរទំហំតាម Instagram, Story, YouTube, X និង LinkedIn ដោយចុចតែម្តង។',
      keywords: [
        'social media image resizer',
        'ទំហំរូប instagram',
        'ទំហំរូប facebook',
        'ទំហំរូប youtube',
        'ទំហំរូប tiktok',
      ],
    },
    'crop-image': {
      name: 'ច្រឹបរូបភាព',
      summary: 'ច្រឹបរូបភាពតាមតំបន់ ឬសមាមាត្រណាមួយ ដូចជា 1:1, 4:5 ឬ 16:9។',
      keywords: ['crop image', 'កាត់រូបភាព', 'ច្រឹបរូប', 'កាត់រូបថត', 'crop photo'],
    },
    'passport-photo-maker': {
      name: 'ធ្វើរូបថតលិខិតឆ្លងដែន',
      summary: 'ច្រឹបរូបថតតាមទំហំលិខិតឆ្លងដែន និងទិដ្ឋាការ ត្រៀមបោះពុម្ព។',
      keywords: ['passport photo', 'រូបថតលិខិតឆ្លងដែន', 'រូបថតទិដ្ឋាការ', 'រូប 4x6', 'រូប 3x4'],
    },
    'rotate-image': {
      name: 'បង្វិលរូបភាព',
      summary: 'បង្វិលរូបភាព 90 ដឺក្រេ ឬតាមមុំណាមួយ។',
      keywords: ['rotate image', 'បង្វិលរូប', 'បង្វិលរូបថត', 'ត្រឡប់រូបភាព'],
    },
    'flip-image': {
      name: 'ត្រឡប់រូបភាព',
      summary: 'ត្រឡប់រូបភាពជាកញ្ចក់ដោយផ្តេក ឬបញ្ឈរ។',
      keywords: ['flip image', 'ត្រឡប់រូបជាកញ្ចក់', 'mirror image', 'ត្រឡប់រូបផ្តេក'],
    },
    'exif-remover': {
      name: 'លុប EXIF',
      summary: 'លុបទីតាំង កាមេរ៉ា និងទិន្នន័យលាក់ផ្សេងទៀតពីរូបថត ដោយមិនរក្សាទុកឡើងវិញ។',
      keywords: ['exif remover', 'លុប exif', 'លុបទីតាំងពីរូប', 'លុប metadata រូបថត', 'លុប gps រូប'],
    },
    'exif-viewer': {
      name: 'មើល EXIF',
      summary: 'មើលកាមេរ៉ា កាលបរិច្ឆេទ ការកំណត់ និងទីតាំង GPS ដែលលាក់ក្នុងរូបថត។',
      keywords: ['exif viewer', 'មើល exif', 'មើលទីតាំងរូបថត', 'មើល metadata រូបថត', 'ព័ត៌មានរូបថត'],
    },
    'svg-to-png': {
      name: 'SVG ទៅ PNG',
      summary: 'បម្លែង SVG ជា PNG តាមទំហំណាក៏បាន ជាមួយភាពថ្លា។',
      keywords: ['svg to png', 'បម្លែង svg ទៅ png', 'svg ទៅ png online', 'svg ជារូប'],
    },
    'svg-to-jpg': {
      name: 'SVG ទៅ JPG',
      summary: 'បម្លែង SVG ជា JPG តាមទំហំណាក៏បាន។',
      keywords: ['svg to jpg', 'បម្លែង svg ទៅ jpg', 'svg ទៅ jpeg', 'svg ជារូបថត'],
    },
    'favicon-generator': {
      name: 'បង្កើត Favicon',
      summary: 'បង្កើតសំណុំ favicon ពេញលេញពីរូបភាពមួយ៖ ICO PNG manifest និង HTML។',
      keywords: ['favicon generator', 'បង្កើត favicon', 'favicon ពីរូបភាព', 'ធ្វើ favicon', 'រូបតំណាងគេហទំព័រ'],
    },
    'remove-background': {
      name: 'លុបផ្ទៃខាងក្រោយរូបភាព',
      summary: 'លុបផ្ទៃខាងក្រោយរូបថតដោយ AI លើឧបករណ៍។ PNG ថ្លា ពណ៌ថ្មី ឬធ្វើព្រិល។',
      keywords: ['remove background', 'លុបផ្ទៃខាងក្រោយ', 'លុប background រូប', 'កាត់ផ្ទៃខាងក្រោយ', 'ដកផ្ទៃក្រោយរូប'],
    },
    'image-to-text': {
      name: 'រូបភាពទៅអក្សរ (OCR)',
      summary: 'ចម្លងអក្សរចេញពីរូបថត និងរូបថតអេក្រង់ក្នុង 17 ភាសា នៅលើឧបករណ៍។',
      keywords: ['image to text', 'ocr', 'ស្រង់អក្សរពីរូប', 'រូបភាពទៅអក្សរ', 'ocr ភាសាខ្មែរ', 'អានអក្សរក្នុងរូប'],
    },
    'image-upscaler': {
      name: 'ពង្រីករូបភាព AI',
      summary: 'ពង្រីករូបភាព 2x ឬ 4x ដោយ AI នៅលើឧបករណ៍។',
      keywords: ['image upscaler', 'ពង្រីករូបភាព', 'ធ្វើឱ្យរូបច្បាស់', 'upscale image', 'ធ្វើរូបឱ្យធំ'],
    },
    // Video & Audio
    'video-converter': {
      name: 'បម្លែងវីដេអូ',
      summary: 'បម្លែងវីដេអូជា MP4 WebM MOV ឬ MKV ក្នុងកម្មវិធីរុករក។ គ្មានអ្វីត្រូវបានផ្ទុកឡើងទេ។',
      keywords: ['video converter', 'បម្លែងវីដេអូ', 'បម្លែងទម្រង់វីដេអូ', 'convert video', 'ប្តូរប្រភេទវីដេអូ'],
    },
    'mov-to-mp4': {
      name: 'MOV ទៅ MP4',
      summary: 'បម្លែងវីដេអូ MOV ពី iPhone និង QuickTime ជា MP4 ដែលចាក់បានគ្រប់ទីកន្លែង។',
      keywords: ['mov to mp4', 'បម្លែង mov ទៅ mp4', 'វីដេអូ iphone ទៅ mp4', 'mov ទៅ mp4 online'],
    },
    'mp4-to-webm': {
      name: 'MP4 ទៅ WebM',
      summary: 'បម្លែង MP4 ជា WebM ទម្រង់វីដេអូតូចសម្រាប់គេហទំព័រ។',
      keywords: ['mp4 to webm', 'បម្លែង mp4 ទៅ webm', 'mp4 ទៅ webm online', 'វីដេអូសម្រាប់គេហទំព័រ'],
    },
    'webm-to-mp4': {
      name: 'WebM ទៅ MP4',
      summary: 'បម្លែងវីដេអូ WebM និងការថតអេក្រង់ជា MP4 សម្រាប់កម្មវិធីចាក់ណាក៏បាន។',
      keywords: ['webm to mp4', 'បម្លែង webm ទៅ mp4', 'webm ទៅ mp4 online', 'ចាក់វីដេអូ webm'],
    },
    'mkv-to-mp4': {
      name: 'MKV ទៅ MP4',
      summary: 'បម្លែងវីដេអូ MKV ជា MP4 ដើម្បីឱ្យទូរស័ព្ទ និងទូរទស្សន៍ចាក់បាន។',
      keywords: ['mkv to mp4', 'បម្លែង mkv ទៅ mp4', 'mkv ទៅ mp4 online', 'ចាក់ mkv លើទូរស័ព្ទ'],
    },
    'mute-video': {
      name: 'បិទសំឡេងវីដេអូ',
      summary: 'ដកសំឡេងចេញពីវីដេអូ ហើយរក្សារូបភាពដដែល។',
      keywords: ['mute video', 'លុបសំឡេងវីដេអូ', 'ដកសំឡេងចេញពីវីដេអូ', 'វីដេអូគ្មានសំឡេង'],
    },
    'extract-audio': {
      name: 'ស្រង់សំឡេងពីវីដេអូ',
      summary: 'រក្សាទុកសំឡេងនៃវីដេអូជា M4A WAV ឬ OGG។',
      keywords: ['extract audio', 'ស្រង់សំឡេងពីវីដេអូ', 'វីដេអូទៅសំឡេង', 'យកសំឡេងពីវីដេអូ', 'video to audio'],
    },
    'mp4-to-wav': {
      name: 'MP4 ទៅ WAV',
      summary: 'រក្សាទុកសំឡេងនៃវីដេអូ MP4 ជាឯកសារ WAV ដែលមិនបង្ហាប់។',
      keywords: ['mp4 to wav', 'បម្លែង mp4 ទៅ wav', 'mp4 ទៅ wav online', 'ស្រង់ wav ពី mp4'],
    },
    'audio-converter': {
      name: 'បម្លែងសំឡេង',
      summary: 'បម្លែងសំឡេងរវាង M4A WAV OGG និង WebM។',
      keywords: ['audio converter', 'បម្លែងសំឡេង', 'បម្លែងទម្រង់សំឡេង', 'convert audio', 'ប្តូរប្រភេទសំឡេង'],
    },
    'm4a-to-wav': {
      name: 'M4A ទៅ WAV',
      summary: 'បម្លែងសំឡេង M4A និង AAC ជា WAV សម្រាប់កែសម្រួល។',
      keywords: ['m4a to wav', 'បម្លែង m4a ទៅ wav', 'aac ទៅ wav', 'm4a ទៅ wav online'],
    },
    'wav-to-m4a': {
      name: 'WAV ទៅ M4A',
      summary: 'បង្រួមការថត WAV ជាឯកសារ M4A តូច។',
      keywords: ['wav to m4a', 'បម្លែង wav ទៅ m4a', 'wav ទៅ m4a online', 'បង្រួម wav'],
    },
    'rotate-video': {
      name: 'បង្វិលវីដេអូ',
      summary: 'បង្វិលវីដេអូ 90 180 ឬ 270 ដឺក្រេ ឬត្រឡប់វា ក្នុងកម្មវិធីរុករក។',
      keywords: ['rotate video', 'បង្វិលវីដេអូ', 'ត្រឡប់វីដេអូ', 'វីដេអូដួលចំហៀង', 'flip video'],
    },
    'crop-video': {
      name: 'ច្រឹបវីដេអូ',
      summary: 'ច្រឹបវីដេអូជាការេ បញ្ឈរ 9:16 16:9 ឬ 4:5 សម្រាប់ប្រកាសបណ្តាញសង្គម។',
      keywords: ['crop video', 'ច្រឹបវីដេអូ', 'ច្រឹបវីដេអូជាការេ', 'វីដេអូបញ្ឈរ 9:16', 'វីដេអូការេ'],
    },
    'resize-video': {
      name: 'ប្តូរទំហំវីដេអូ',
      summary: 'បន្ថយវីដេអូទៅ 1080p 720p ឬ 480p ដើម្បីឱ្យឯកសារតូចជាងមុន។',
      keywords: ['resize video', 'ប្តូរទំហំវីដេអូ', 'កែទំហំវីដេអូ', 'បន្ថយ resolution វីដេអូ', 'វីដេអូ 720p'],
    },
    'change-video-speed': {
      name: 'ប្តូរល្បឿនវីដេអូ',
      summary: 'ធ្វើឱ្យវីដេអូលឿនឡើង ឬយឺតចុះ ពីពាក់កណ្តាលល្បឿនដល់ 4x។',
      keywords: ['video speed', 'ប្តូរល្បឿនវីដេអូ', 'ធ្វើវីដេអូឱ្យលឿន', 'slow motion', 'វីដេអូយឺត'],
    },
    'normalize-audio': {
      name: 'ធ្វើឱ្យសំឡេងស្មើ',
      summary: 'ធ្វើឱ្យកម្រិតសំឡេង ឬវីដេអូស្មើគ្នា ដើម្បីឱ្យចំណុចខ្ពស់បំផុតនៅក្រោមកម្រិតពេញបន្តិច។',
      keywords: ['normalize audio', 'ធ្វើឱ្យសំឡេងស្មើ', 'ឱ្យសំឡេងស្មើគ្នា', 'កែកម្រិតសំឡេង', 'audio normalizer'],
    },
    'change-audio-volume': {
      name: 'ប្តូរកម្រិតសំឡេង',
      summary: 'ធ្វើឱ្យសំឡេង ឬវីដេអូខ្លាំងឡើង ឬស្ងាត់ចុះ ពីស្ងាត់ដល់ 300%។',
      keywords: ['change volume', 'ប្តូរកម្រិតសំឡេង', 'ពង្រឹងសំឡេង', 'បង្កើនសំឡេង', 'audio volume booster'],
    },
    'stereo-to-mono': {
      name: 'ស្តេរ៉េអូទៅម៉ូណូ',
      summary: 'លាយសំឡេងស្តេរ៉េអូជាឆានែលតែមួយ។',
      keywords: ['stereo to mono', 'បម្លែងស្តេរ៉េអូទៅម៉ូណូ', 'ស្តេរ៉េអូជាម៉ូណូ', 'mono audio'],
    },
    'compress-video': {
      name: 'បង្រួមវីដេអូ',
      summary: 'បង្រួមវីដេអូឱ្យតូចខ្លាំងដោយជ្រើសគុណភាព ក្នុងកម្មវិធីរុករក។',
      keywords: ['compress video', 'បង្រួមវីដេអូ', 'បន្ថយទំហំវីដេអូ', 'កាត់បន្ថយទំហំវីដេអូ', 'វីដេអូតូច'],
    },
    'compress-video-to-size': {
      name: 'បង្រួមវីដេអូតាមទំហំ',
      summary: 'ជ្រើសទំហំឯកសារ ដូចជា 25 MB ហើយយើងបង្រួមវីដេអូឱ្យតូចជាងនោះ។',
      keywords: ['compress video to size', 'បង្រួមវីដេអូតាមទំហំ', 'កំណត់ទំហំវីដេអូ', 'បង្រួមវីដេអូ mb'],
    },
    'compress-video-to-10mb': {
      name: 'បង្រួមវីដេអូក្រោម 10 MB',
      summary: 'បង្រួមវីដេអូក្រោម 10 MB ដើម្បីផ្ញើក្នុងការជជែក និងវេទិកា។',
      keywords: ['បង្រួមវីដេអូក្រោម 10mb', 'compress video to 10mb', 'វីដេអូ 10mb', 'បន្ថយវីដេអូទៅ 10mb'],
    },
    'compress-video-to-25mb': {
      name: 'បង្រួមវីដេអូក្រោម 25 MB',
      summary: 'បង្រួមវីដេអូក្រោម 25 MB ដើម្បីឱ្យចូលក្នុងអ៊ីមែល។',
      keywords: ['បង្រួមវីដេអូក្រោម 25mb', 'compress video to 25mb', 'វីដេអូ 25mb', 'បន្ថយវីដេអូទៅ 25mb'],
    },
    'trim-video': {
      name: 'កាត់វីដេអូ',
      summary: 'កាត់ដើម និងចុងនៃវីដេអូ ដោយមិនបាត់បង់គុណភាពប្រសិនបើអាច។',
      keywords: ['trim video', 'កាត់វីដេអូ', 'កាត់ចុងវីដេអូ', 'កាត់ផ្នែកវីដេអូ', 'video cutter'],
    },
    'video-to-gif': {
      name: 'វីដេអូទៅ GIF',
      summary: 'បម្លែងឈុតវីដេអូជា GIF មានចលនា។ ជ្រើសចំណុចចាប់ផ្តើម ប្រវែង ល្បឿន និងទំហំ។',
      keywords: ['video to gif', 'វីដេអូទៅ gif', 'ធ្វើ gif ពីវីដេអូ', 'បង្កើត gif', 'gif maker'],
    },
    'mp4-to-gif': {
      name: 'MP4 ទៅ GIF',
      summary: 'បម្លែងវីដេអូ MP4 ជា GIF មានចលនា ក្នុងកម្មវិធីរុករក។',
      keywords: ['mp4 to gif', 'បម្លែង mp4 ទៅ gif', 'mp4 ទៅ gif online', 'ធ្វើ gif ពី mp4'],
    },
    'mov-to-gif': {
      name: 'MOV ទៅ GIF',
      summary: 'បម្លែងឈុតវីដេអូ MOV ពី iPhone ជា GIF មានចលនា។',
      keywords: ['mov to gif', 'បម្លែង mov ទៅ gif', 'mov ទៅ gif online', 'វីដេអូ iphone ទៅ gif'],
    },
    'webm-to-gif': {
      name: 'WebM ទៅ GIF',
      summary: 'បម្លែងវីដេអូ WebM ឬការថតអេក្រង់ជា GIF មានចលនា។',
      keywords: ['webm to gif', 'បម្លែង webm ទៅ gif', 'webm ទៅ gif online', 'ថតអេក្រង់ទៅ gif'],
    },
    'video-to-images': {
      name: 'វីដេអូទៅរូបភាព',
      summary: 'រក្សាទុករូបពីវីដេអូជា PNG JPG ឬ WebP៖ មួយរូប ច្រើនរូប ឬមួយរូបរៀងរាល់ពីរបីវិនាទី។',
      keywords: ['video to images', 'ស្រង់រូបពីវីដេអូ', 'វីដេអូទៅរូបថត', 'ថតរូបពីវីដេអូ', 'video to jpg'],
    },
    'audio-trimmer': {
      name: 'កាត់សំឡេង',
      summary: 'កាត់សំឡេងលើរលកសំឡេង និងបន្ថែម Fade in និង out។ គ្មានអ្វីត្រូវបានផ្ទុកឡើងទេ។',
      keywords: ['audio trimmer', 'កាត់សំឡេង', 'កាត់ចម្រៀង', 'កាត់ mp3', 'audio cutter'],
    },
    'audio-fade': {
      name: 'សំឡេង Fade In និង Out',
      summary: 'ធ្វើឱ្យសំឡេងឡើងបន្តិចម្តងៗនៅដើម និងស្រាលបន្តិចម្តងៗនៅចុង ដោយមានរលកសំឡេងជួយណែនាំ។',
      keywords: ['audio fade', 'fade in fade out', 'fade in សំឡេង', 'fade out សំឡេង', 'សំឡេងស្រាលបន្តិចម្តងៗ'],
    },
    'speech-to-text': {
      name: 'សំឡេងទៅអក្សរ',
      summary: 'បម្លែងមេរៀន សារសំឡេង និងវីដេអូជាអក្សរ ជាមួយពេលវេលា។ ដំណើរការលើឧបករណ៍។',
      keywords: ['speech to text', 'សំឡេងទៅអក្សរ', 'បម្លែងសំឡេងជាអក្សរ', 'ថតសំឡេងទៅអក្សរ', 'transcribe audio'],
    },
    'voice-recorder': {
      name: 'ថតសំឡេង',
      summary: 'ថតសំឡេងរបស់អ្នកដោយមីក្រូហ្វូន ហើយទាញយក។ គ្មានអ្វីត្រូវបានផ្ទុកឡើងទេ។',
      keywords: ['voice recorder', 'ថតសំឡេង', 'កម្មវិធីថតសំឡេង', 'ថតសំឡេងលើកុំព្យូទ័រ', 'record audio'],
    },
    'screen-recorder': {
      name: 'ថតអេក្រង់',
      summary: 'ថតអេក្រង់ ផ្ទាំងវីនដូ ឬផ្ទាំងរុករក ជាមួយសំឡេងប្រសិនបើចង់បាន។',
      keywords: ['screen recorder', 'ថតអេក្រង់', 'ថតអេក្រង់កុំព្យូទ័រ', 'screen record', 'កម្មវិធីថតអេក្រង់'],
    },
    'webcam-recorder': {
      name: 'ថតវីដេអូដោយកាមេរ៉ា',
      summary: 'ថតវីដេអូដោយកាមេរ៉ា និងមីក្រូហ្វូនរបស់អ្នក ហើយទាញយក។',
      keywords: ['webcam recorder', 'ថតវីដេអូដោយកាមេរ៉ា', 'ថតវីដេអូ webcam', 'ថតខ្លួនឯង', 'camera recorder'],
    },
    // Convert & Archive
    'zip-files': {
      name: 'បង្ហាប់ជា ZIP',
      summary: 'ដាក់ឯកសារ និងថតទៅក្នុង ZIP ក្នុងកម្មវិធីរុករក។',
      keywords: ['zip files', 'បង្ហាប់ឯកសារ', 'ធ្វើ zip', 'បង្កើត zip', 'create zip'],
    },
    'unzip-files': {
      name: 'ពន្លា ZIP',
      summary: 'បើក ZIP មើលខ្លឹមសារ ហើយរក្សាទុកតែឯកសារដែលចង់បាន។',
      keywords: ['unzip files', 'ពន្លា zip', 'បើកឯកសារ zip', 'unzip online', 'extract zip'],
    },
    'gzip-compress': {
      name: 'បង្ហាប់ Gzip',
      summary: 'បង្ហាប់ឯកសារណាមួយជា .gz ដោយ gzip ដែលមានស្រាប់ក្នុងកម្មវិធីរុករក។',
      keywords: ['gzip compress', 'បង្ហាប់ gzip', 'ធ្វើ gz', 'បង្កើត .gz', 'gzip online'],
    },
    'gunzip-file': {
      name: 'ពន្លា Gzip (.gz)',
      summary: 'ពន្លាឯកសារ .gz ក្នុងកម្មវិធីរុករក។',
      keywords: ['gunzip', 'ពន្លា gz', 'បើកឯកសារ gz', 'ពន្លា .gz', 'gz extractor'],
    },
    // Writing
    'word-counter': {
      name: 'រាប់ពាក្យ',
      summary: 'រាប់ពាក្យ តួអក្សរ ប្រយោគ និងរយៈពេលអាន នៅពេលអ្នកវាយ។',
      keywords: ['word counter', 'រាប់ពាក្យ', 'រាប់ពាក្យអក្សរ', 'រាប់ចំនួនពាក្យ', 'word count'],
    },
    'character-counter': {
      name: 'រាប់តួអក្សរ',
      summary: 'រាប់តួអក្សរមានដកឃ្លា និងគ្មានដកឃ្លា ហើយពិនិត្យកំណត់ចំនួនតួអក្សររបស់វេទិកា។',
      keywords: ['character counter', 'រាប់តួអក្សរ', 'រាប់អក្សរ', 'ចំនួនតួអក្សរ', 'character count'],
    },
    'readability-score': {
      name: 'ពិន្ទុភាពងាយអាន',
      summary: 'ពិន្ទុ Flesch កម្រិតថ្នាក់ និងការណែនាំអំពីប្រយោគអកម្មសម្រាប់អត្ថបទរបស់អ្នក។',
      keywords: ['readability score', 'ពិន្ទុភាពងាយអាន', 'flesch reading ease', 'ពិនិត្យភាពងាយអាន', 'កម្រិតអានអត្ថបទ'],
    },
    'keyword-density-checker': {
      name: 'ពិនិត្យដង់ស៊ីតេពាក្យគន្លឹះ',
      summary: 'មើលពាក្យ និងឃ្លាដែលម្តងហើយម្តងទៀតច្រើនជាងគេក្នុងអត្ថបទ និងចំនួនដង។',
      keywords: ['keyword density', 'ដង់ស៊ីតេពាក្យគន្លឹះ', 'ពាក្យដដែលៗ', 'រាប់ពាក្យដែលប្រើញឹកញាប់', 'word frequency'],
    },
    'reading-time-calculator': {
      name: 'គណនាពេលអាន',
      summary: 'ពេលដែលអត្ថបទរបស់អ្នកត្រូវការសម្រាប់អានក្នុងចិត្ត និងអានឮៗ។',
      keywords: ['reading time', 'គណនាពេលអាន', 'ពេលអានអត្ថបទ', 'អានប៉ុន្មាននាទី', 'reading time calculator'],
    },
    'case-converter': {
      name: 'បម្លែងអក្សរធំតូច',
      summary: 'UPPER lower Title Sentence camelCase snake_case និងច្រើនទៀតក្នុងកន្លែងតែមួយ។',
      keywords: ['case converter', 'បម្លែងអក្សរធំតូច', 'ប្តូរអក្សរធំ', 'ប្តូរអក្សរតូច', 'text case'],
    },
    'uppercase-converter': {
      name: 'បម្លែងជាអក្សរធំ',
      summary: 'ប្តូរអត្ថបទណាមួយជាអក្សរធំទាំងអស់។',
      keywords: ['uppercase converter', 'ប្តូរជាអក្សរធំ', 'អក្សរធំទាំងអស់', 'uppercase online'],
    },
    'lowercase-converter': {
      name: 'បម្លែងជាអក្សរតូច',
      summary: 'ប្តូរអត្ថបទណាមួយជាអក្សរតូចទាំងអស់។',
      keywords: ['lowercase converter', 'ប្តូរជាអក្សរតូច', 'អក្សរតូចទាំងអស់', 'lowercase online'],
    },
    'title-case-converter': {
      name: 'បម្លែង Title Case',
      summary: 'ដាក់អក្សរធំក្នុងចំណងជើងតាមការណែនាំរបស់សៀវភៅរចនាប័ទ្ម។',
      keywords: ['title case converter', 'title case', 'អក្សរធំដើមពាក្យ', 'capitalize headline'],
    },
    'sentence-case-converter': {
      name: 'បម្លែង Sentence Case',
      summary: 'កែអត្ថបទឱ្យមានតែពាក្យដំបូងនៃប្រយោគនីមួយៗជាអក្សរធំ។',
      keywords: ['sentence case converter', 'sentence case', 'អក្សរធំដើមប្រយោគ', 'កែអក្សរធំ'],
    },
    'camel-case-converter': {
      name: 'បម្លែង camelCase',
      summary: 'បម្លែងពាក្យ ឬឈ្មោះអថេរជា camelCase។',
      keywords: ['camel case converter', 'camelcase', 'បម្លែងជា camelcase', 'camel case online'],
    },
    'snake-case-converter': {
      name: 'បម្លែង snake_case',
      summary: 'បម្លែងពាក្យ ឬឈ្មោះអថេរជា snake_case ឬ CONSTANT_CASE។',
      keywords: ['snake case converter', 'snake_case', 'បម្លែងជា snake_case', 'constant case'],
    },
    'kebab-case-converter': {
      name: 'បម្លែង kebab-case',
      summary: 'បម្លែងពាក្យ ឬឈ្មោះអថេរជា kebab-case។',
      keywords: ['kebab case converter', 'kebab-case', 'បម្លែងជា kebab-case', 'dash case'],
    },
    'text-diff-checker': {
      name: 'ប្រៀបធៀបអត្ថបទ',
      summary: 'ប្រៀបធៀបអត្ថបទពីរក្បែរគ្នា ហើយមើលគ្រប់បន្ទាត់ដែលបានបន្ថែម និងដកចេញ។',
      keywords: ['text diff', 'ប្រៀបធៀបអត្ថបទ', 'ពិនិត្យភាពខុសគ្នា', 'diff checker', 'compare text'],
    },
    'lorem-ipsum-generator': {
      name: 'បង្កើត Lorem Ipsum',
      summary: 'បង្កើតកថាខណ្ឌ ប្រយោគ ពាក្យ ឬបញ្ជីគំរូ ដោយចុចតែម្តង។',
      keywords: ['lorem ipsum', 'lorem ipsum generator', 'បង្កើតអត្ថបទគំរូ', 'អត្ថបទបណ្តោះអាសន្ន', 'dummy text'],
    },
    'markdown-editor': {
      name: 'កម្មវិធីកែ Markdown',
      summary: 'សរសេរ markdown ជាមួយការមើលជាមុនផ្ទាល់ ហើយចម្លង ឬទាញយក HTML ស្អាត។',
      keywords: ['markdown editor', 'កែ markdown', 'សរសេរ markdown', 'markdown online', 'markdown preview'],
    },
    'markdown-to-html': {
      name: 'Markdown ទៅ HTML',
      summary: 'បម្លែង markdown ជា HTML ស្អាត និងសុវត្ថិភាព ដែលអាចបិទភ្ជាប់បានគ្រប់ទីកន្លែង។',
      keywords: ['markdown to html', 'បម្លែង markdown ទៅ html', 'md ទៅ html', 'markdown converter'],
    },
    'markdown-toc-generator': {
      name: 'តារាងមាតិកា Markdown',
      summary: 'បង្កើតតារាងមាតិកាមានតំណពីចំណងជើង markdown របស់អ្នក។',
      keywords: [
        'markdown toc',
        'តារាងមាតិកា markdown',
        'toc generator',
        'បង្កើតតារាងមាតិកា',
        'table of contents',
      ],
    },
    'citation-generator': {
      name: 'បង្កើតឯកសារយោង',
      summary: 'យោងសៀវភៅ គេហទំព័រ អត្ថបទ ឬវីដេអូ ជា APA MLA Chicago ឬ Harvard។',
      keywords: ['citation generator', 'បង្កើតឯកសារយោង', 'ធ្វើឯកសារយោង', 'ដកស្រង់ឯកសារ', 'ឯកសារយោង apa'],
    },
    'apa-citation-generator': {
      name: 'បង្កើតឯកសារយោង APA',
      summary: 'បង្កើតឯកសារយោង APA ជំនាន់ទី 7 និងការយោងក្នុងអត្ថបទ។',
      keywords: ['apa citation', 'apa generator', 'ឯកសារយោង apa', 'apa 7', 'apa reference'],
    },
    'mla-citation-generator': {
      name: 'បង្កើតឯកសារយោង MLA',
      summary: 'បង្កើតបញ្ជីស្នាដៃដកស្រង់ MLA ជំនាន់ទី 9 និងការយោងក្នុងអត្ថបទ។',
      keywords: ['mla citation', 'mla generator', 'ឯកសារយោង mla', 'mla 9', 'works cited'],
    },
    'chicago-citation-generator': {
      name: 'បង្កើតឯកសារយោង Chicago',
      summary: 'បង្កើតបញ្ជីឯកសារយោង និងកំណត់ចំណាំ Chicago ជំនាន់ទី 17។',
      keywords: [
        'chicago citation',
        'chicago generator',
        'ឯកសារយោង chicago',
        'chicago style',
        'footnote chicago',
      ],
    },
    'harvard-referencing-generator': {
      name: 'បង្កើតឯកសារយោង Harvard',
      summary: 'បង្កើតឯកសារយោងរចនាប័ទ្ម Harvard និងការយោងក្នុងអត្ថបទ។',
      keywords: [
        'harvard referencing',
        'harvard generator',
        'ឯកសារយោង harvard',
        'harvard style',
        'harvard citation',
      ],
    },
    'bibliography-manager': {
      name: 'គ្រប់គ្រងបញ្ជីឯកសារយោង',
      summary: 'រក្សាទុកឯកសារយោងលើឧបករណ៍ តម្រៀប ហើយនាំចេញ BibTeX ឬ RIS។',
      keywords: ['bibliography manager', 'គ្រប់គ្រងឯកសារយោង', 'បញ្ជីឯកសារយោង', 'bibtex', 'ris export'],
    },
    'remove-duplicate-lines': {
      name: 'លុបបន្ទាត់ជាន់គ្នា',
      summary: 'លុបបន្ទាត់ដែលជាន់គ្នាពីបញ្ជី ហើយរក្សាមួយដំបូងនៃនីមួយៗ។',
      keywords: ['remove duplicate lines', 'លុបបន្ទាត់ជាន់គ្នា', 'លុបអក្សរជាន់គ្នា', 'លុបបន្ទាត់ដដែល', 'dedupe lines'],
    },
    'sort-lines': {
      name: 'តម្រៀបបន្ទាត់',
      summary: 'តម្រៀបបន្ទាត់ពី A ដល់ Z តាមលេខ ឬប្រវែង ឡើង ឬចុះ។',
      keywords: ['sort lines', 'តម្រៀបបន្ទាត់', 'តម្រៀបតាមអក្ខរក្រម', 'sort text', 'តម្រៀបបញ្ជី'],
    },
    'shuffle-lines': {
      name: 'លាយបន្ទាត់',
      summary: 'ដាក់បន្ទាត់ក្នុងបញ្ជីតាមលំដាប់ចៃដន្យ។',
      keywords: ['shuffle lines', 'លាយបន្ទាត់', 'លាយបញ្ជី', 'random order lines', 'ចៃដន្យបន្ទាត់'],
    },
    'reverse-lines': {
      name: 'បញ្ច្រាសបន្ទាត់',
      summary: 'បញ្ច្រាសបញ្ជី ដើម្បីឱ្យបន្ទាត់ចុងក្រោយមកមុន។',
      keywords: ['reverse lines', 'ត្រឡប់បន្ទាត់', 'ត្រឡប់បញ្ជី', 'បញ្ច្រាសបន្ទាត់', 'reverse list'],
    },
    'remove-empty-lines': {
      name: 'លុបបន្ទាត់ទទេ',
      summary: 'លុបបន្ទាត់ទទេពីអត្ថបទណាមួយ។',
      keywords: ['remove empty lines', 'លុបបន្ទាត់ទទេ', 'លុបបន្ទាត់ទំនេរ', 'remove blank lines', 'លុបបន្ទាត់ចន្លោះ'],
    },
    'add-line-numbers': {
      name: 'ដាក់លេខបន្ទាត់',
      summary: 'ដាក់លេខនៅមុខគ្រប់បន្ទាត់នៃអត្ថបទ។',
      keywords: ['add line numbers', 'ដាក់លេខបន្ទាត់', 'លេខបន្ទាត់', 'number lines', 'បន្ថែមលេខបន្ទាត់'],
    },
    'find-and-replace': {
      name: 'ស្វែងរក និងជំនួស',
      summary: 'ជំនួសអត្ថបទជាបាច់ ជាមួយ regular expression ប្រសិនបើចង់បាន។',
      keywords: ['find and replace', 'ស្វែងរក និងជំនួស', 'ជំនួសអក្សរ', 'replace text', 'regex replace'],
    },
    'text-cleaner': {
      name: 'សម្អាតអត្ថបទ',
      summary: 'លុបដកឃ្លា និងបន្ទាត់ទទេលើស ដក HTML ចេញ និងកែសញ្ញាសម្រង់កោង។',
      keywords: ['text cleaner', 'សម្អាតអត្ថបទ', 'លុបដកឃ្លាលើស', 'clean text', 'លុប html ពីអត្ថបទ'],
    },
    'email-extractor': {
      name: 'ស្រង់អ៊ីមែល',
      summary: 'ស្រង់អាសយដ្ឋានអ៊ីមែលទាំងអស់ចេញពីអត្ថបទណាមួយ។',
      keywords: ['email extractor', 'ស្រង់អ៊ីមែល', 'ស្វែងរកអ៊ីមែលក្នុងអត្ថបទ', 'extract email', 'អាសយដ្ឋានអ៊ីមែល'],
    },
    'url-extractor': {
      name: 'ស្រង់តំណ URL',
      summary: 'ស្រង់តំណទាំងអស់ចេញពីអត្ថបទណាមួយ។',
      keywords: ['url extractor', 'ស្រង់តំណ', 'ស្រង់ url', 'extract links', 'ស្វែងរកតំណក្នុងអត្ថបទ'],
    },
    'number-extractor': {
      name: 'ស្រង់លេខ',
      summary: 'ស្រង់លេខទាំងអស់ចេញពីអត្ថបទណាមួយ។',
      keywords: ['number extractor', 'ស្រង់លេខ', 'ស្វែងរកលេខក្នុងអត្ថបទ', 'extract numbers', 'យកលេខចេញពីអត្ថបទ'],
    },
    'hashtag-extractor': {
      name: 'ស្រង់ Hashtag',
      summary: 'ស្រង់ hashtag ទាំងអស់ចេញពីអត្ថបទណាមួយ។',
      keywords: ['hashtag extractor', 'ស្រង់ hashtag', 'extract hashtags', 'ស្វែងរក hashtag'],
    },
    'phone-number-extractor': {
      name: 'ស្រង់លេខទូរស័ព្ទ',
      summary: 'ស្រង់លេខទូរស័ព្ទទាំងអស់ចេញពីអត្ថបទណាមួយ។',
      keywords: ['phone number extractor', 'ស្រង់លេខទូរស័ព្ទ', 'extract phone numbers', 'ស្វែងរកលេខទូរស័ព្ទ'],
    },
    'fancy-text-generator': {
      name: 'អក្សរស្អាត Fancy Text',
      summary: 'ប្តូររចនាប័ទ្មអត្ថបទជាអក្សរដិត អក្សរសរសេរ អក្សរពពុះ និងពុម្ពអក្សរ Unicode ផ្សេងទៀតសម្រាប់ bio។',
      keywords: ['fancy text generator', 'អក្សរស្អាត', 'ពុម្ពអក្សរ unicode', 'អក្សរពិសេស', 'stylish text'],
    },
    'bold-text-generator': {
      name: 'អក្សរដិត',
      summary: 'បង្កើតអក្សរដិតដែលអាចបិទភ្ជាប់ក្នុង bio ឬប្រកាសណាក៏បាន។',
      keywords: ['bold text generator', 'អក្សរដិត', 'bold text', 'អក្សរដិត facebook', 'bold unicode'],
    },
    'upside-down-text': {
      name: 'អក្សរក្រឡាប់',
      summary: 'ត្រឡប់អត្ថបទក្រឡាប់ដោយតួអក្សរ Unicode។',
      keywords: ['upside down text', 'អក្សរក្រឡាប់', 'flip text', 'ត្រឡប់អក្សរ', 'អក្សរបញ្ច្រាស'],
    },
    'strikethrough-text-generator': {
      name: 'អក្សរមានបន្ទាត់ឆ្លងកាត់',
      summary: 'គូសបន្ទាត់ឆ្លងកាត់អត្ថបទ ដែលដំណើរការគ្រប់ទីកន្លែង។',
      keywords: [
        'strikethrough text',
        'អក្សរមានបន្ទាត់ឆ្លងកាត់',
        'strikethrough generator',
        'គូសបន្ទាត់ឆ្លងអក្សរ',
        'cross out text',
      ],
    },
    'slug-generator': {
      name: 'បង្កើត Slug',
      summary: 'ប្តូរចំណងជើងជា slug URL ស្អាត។',
      keywords: ['slug generator', 'បង្កើត slug', 'slug url', 'ធ្វើ slug', 'url slug'],
    },
    'number-to-words': {
      name: 'លេខទៅជាអក្សរ',
      summary: 'សរសេរលេខណាមួយជាពាក្យអង់គ្លេស រួមទាំងលេខរៀង។',
      keywords: [
        'number to words',
        'លេខទៅជាអក្សរ',
        'បម្លែងលេខជាពាក្យ',
        'លេខជាអក្សរអង់គ្លេស',
        'write number in words',
      ],
    },
    'amount-in-words': {
      name: 'ចំនួនទឹកប្រាក់ជាអក្សរ',
      summary: 'សរសេរចំនួនទឹកប្រាក់ជាពាក្យ សម្រាប់ឆែក និងវិក្កយបត្រ។',
      keywords: [
        'amount in words',
        'ចំនួនទឹកប្រាក់ជាអក្សរ',
        'សរសេរលុយជាអក្សរ',
        'ឆែកទឹកប្រាក់ជាអក្សរ',
        'check amount words',
      ],
    },
    'text-summarizer': {
      name: 'សង្ខេបអត្ថបទ',
      summary: 'ជ្រើសប្រយោគសំខាន់ៗនៃអត្ថបទវែង ដោយគ្មានអ៊ីនធឺណិត និងគ្មាន AI។',
      keywords: ['text summarizer', 'សង្ខេបអត្ថបទ', 'សង្ខេបអត្ថបទវែង', 'summarize text', 'កាត់អត្ថបទឱ្យខ្លី'],
    },
    'spell-checker': {
      name: 'ពិនិត្យអក្ខរាវិរុទ្ធ និងវេយ្យាករណ៍',
      summary: 'រកកំហុសអក្ខរាវិរុទ្ធ និងវេយ្យាករណ៍សាមញ្ញ ដោយមិនផ្ញើអត្ថបទទៅណា។',
      keywords: ['spell checker', 'ពិនិត្យអក្ខរាវិរុទ្ធ', 'ពិនិត្យវេយ្យាករណ៍', 'grammar checker', 'ពិនិត្យអក្ខរាវិរុទ្ធអង់គ្លេស'],
    },
    'text-to-handwriting': {
      name: 'អត្ថបទទៅជាអក្សរសរសេរដៃ',
      summary: 'ប្តូរអត្ថបទវាយទៅជាទំព័រសៀវភៅកត់ត្រាសរសេរដៃ ហើយរក្សាទុកជា PDF។',
      keywords: [
        'text to handwriting',
        'អត្ថបទទៅអក្សរសរសេរដៃ',
        'ធ្វើអក្សរសរសេរដៃ',
        'handwriting generator',
        'assignment handwriting',
      ],
    },
    // LaTeX
    'latex-editor': {
      name: 'កម្មវិធីកែ LaTeX',
      summary: 'សរសេរ LaTeX និងចងក្រងជា PDF ពិតប្រាកដក្នុងកម្មវិធីរុករក ដោយមិនផ្ទុកឡើង។',
      keywords: ['latex editor', 'កែ latex', 'latex online', 'latex compiler', 'សរសេរ latex'],
    },
    'latex-equation-editor': {
      name: 'កម្មវិធីកែ LaTeX និងសមីការ',
      summary: 'សរសេរសមីការជាមួយការមើលជាមុនផ្ទាល់ ហើយនាំចេញជា PNG ឬ SVG។',
      keywords: ['latex equation editor', 'កែសមីការ', 'សរសេរសមីការ', 'equation editor', 'latex ទៅរូបភាព'],
    },
    // Study
    'gpa-calculator': {
      name: 'គណនា GPA',
      summary: 'គណនា GPA ឆមាសរបស់អ្នកជាមួយក្រេឌីត តាមមាត្រដ្ឋាន 4.0 5.0 ឬ UK។',
      keywords: ['gpa calculator', 'គណនា gpa', 'គណនាពិន្ទុមធ្យមភាគ', 'គណនាពិន្ទុ gpa', 'gpa ឆមាស'],
    },
    'grade-calculator': {
      name: 'គណនាពិន្ទុ',
      summary: 'រកពិន្ទុវគ្គសិក្សាពីកិច្ចការ ការធ្វើតេស្ត និងប្រឡងដែលមានទម្ងន់ផ្សេងគ្នា។',
      keywords: ['grade calculator', 'គណនាពិន្ទុ', 'គណនាពិន្ទុមុខវិជ្ជា', 'គណនាពិន្ទុមធ្យម', 'course grade'],
    },
    'final-grade-calculator': {
      name: 'គណនាពិន្ទុប្រឡងចុងក្រោយ',
      summary: 'មើលថាត្រូវការពិន្ទុប៉ុន្មានក្នុងការប្រឡងចុងក្រោយ ដើម្បីដល់ពិន្ទុគោលដៅ។',
      keywords: [
        'final grade calculator',
        'គណនាពិន្ទុប្រឡងចុងក្រោយ',
        'ត្រូវការពិន្ទុប៉ុន្មាន',
        'final exam grade',
        'ពិន្ទុគោលដៅ',
      ],
    },
    'cumulative-gpa-calculator': {
      name: 'គណនា GPA បូកសរុប',
      summary: 'បញ្ចូល GPA មុន ជាមួយឆមាសនេះ ដើម្បីបានជា GPA បូកសរុបថ្មី។',
      keywords: ['cumulative gpa', 'គណនា gpa បូកសរុប', 'cgpa calculator', 'gpa សរុប', 'new gpa'],
    },
    'weighted-gpa-calculator': {
      name: 'គណនា GPA មានទម្ងន់',
      summary: 'រាប់ថ្នាក់ honors និង AP តាមមាត្រដ្ឋាន 5.0។',
      keywords: ['weighted gpa', 'គណនា gpa មានទម្ងន់', 'gpa 5.0', 'ap honors gpa', 'weighted gpa calculator'],
    },
    'percentage-to-gpa-converter': {
      name: 'ភាគរយទៅ GPA',
      summary: 'ប្តូរពិន្ទុភាគរយទៅជាពិន្ទុអក្សរ និងពិន្ទុ 4.0។',
      keywords: ['percentage to gpa', 'ភាគរយទៅ gpa', 'បម្លែងភាគរយជា gpa', 'percent to gpa', 'ពិន្ទុភាគរយ'],
    },
    'cgpa-to-percentage-calculator': {
      name: 'CGPA ទៅភាគរយ',
      summary: 'បម្លែង CGPA មាត្រដ្ឋាន 10 ទៅភាគរយ និងបញ្ច្រាសវិញ។',
      keywords: ['cgpa to percentage', 'cgpa ទៅភាគរយ', 'បម្លែង cgpa', 'cgpa calculator', 'percentage to cgpa'],
    },
    flashcards: {
      name: 'កាតរៀន',
      summary: 'បង្កើតកាតមួយឈុត ហើយរៀនដោយការពិនិត្យឡើងវិញតាមចន្លោះ។ កាតរបស់អ្នកនៅលើឧបករណ៍។',
      keywords: ['flashcards', 'កាតរៀន', 'flashcard online', 'កាតទន្ទេញ', 'spaced repetition'],
    },
    'words-to-pages-calculator': {
      name: 'ពាក្យទៅជាទំព័រ',
      summary: 'ចំនួនពាក្យមួយចំនួនពេញប៉ុន្មានទំព័រ តាមពុម្ពអក្សរ និងគម្លាតបន្ទាត់។',
      keywords: ['words to pages', 'ពាក្យទៅជាទំព័រ', 'គណនាចំនួនទំព័រ', 'words to pages calculator', 'essay pages'],
    },
    'typing-speed-test': {
      name: 'តេស្តល្បឿនវាយអក្សរ',
      summary: 'វាស់ល្បឿនវាយអក្សររបស់អ្នកជាពាក្យក្នុងមួយនាទី និងភាពត្រឹមត្រូវ។',
      keywords: ['typing speed test', 'តេស្តល្បឿនវាយអក្សរ', 'typing test', 'វាស់ល្បឿនវាយ', 'wpm test'],
    },
    'resume-builder': {
      name: 'បង្កើត CV និងប្រវត្តិរូប',
      summary: 'បង្កើត CV ពីគំរូជាមួយការមើលជាមុនផ្ទាល់ ហើយរក្សាទុកជា PDF។',
      keywords: ['resume builder', 'បង្កើត cv', 'ធ្វើ cv', 'cv maker', 'resume maker'],
    },
    'class-timetable-maker': {
      name: 'បង្កើតកាលវិភាគថ្នាក់',
      summary: 'រៀបចំកាលវិភាគប្រចាំសប្តាហ៍ ហើយនាំចេញជារូបភាព ឬ PDF។',
      keywords: ['timetable maker', 'បង្កើតកាលវិភាគ', 'ធ្វើកាលវិភាគរៀន', 'class schedule', 'កាលវិភាគសិក្សា'],
    },
    'assignment-tracker': {
      name: 'តាមដានកិច្ចការ និងថ្ងៃផុតកំណត់',
      summary: 'តាមដានកិច្ចការ និងថ្ងៃផុតកំណត់នៅលើឧបករណ៍របស់អ្នកផ្ទាល់។',
      keywords: ['assignment tracker', 'តាមដានកិច្ចការ', 'deadline tracker', 'បញ្ជីកិច្ចការ', 'homework planner'],
    },
    'cover-letter-builder': {
      name: 'បង្កើតលិខិតស្នើសុំការងារ',
      summary: 'បំពេញគំរូ ហើយរក្សាទុកលិខិតស្នើសុំការងារជា PDF។',
      keywords: [
        'cover letter builder',
        'បង្កើតលិខិតស្នើសុំការងារ',
        'cover letter',
        'ធ្វើលិខិតដាក់ពាក្យ',
        'cover letter maker',
      ],
    },
    'chemical-equation-balancer': {
      name: 'ធ្វើឱ្យសមីការគីមីស្មើ',
      summary: 'ធ្វើឱ្យសមីការគីមីស្មើ និងគណនាម៉ាស់ម៉ូល។',
      keywords: [
        'chemical equation balancer',
        'ធ្វើឱ្យសមីការគីមីស្មើ',
        'balance equation',
        'molar mass',
        'គណនាម៉ាស់ម៉ូល',
      ],
    },
    'periodic-table': {
      name: 'តារាងខួប',
      summary: 'តារាងខួបអន្តរកម្ម ជាមួយព័ត៌មានដែលសិស្សតែងស្វែងរក។',
      keywords: ['periodic table', 'តារាងខួប', 'តារាងខួបធាតុគីមី', 'ធាតុគីមី', 'periodic table online'],
    },
    // Calculators
    'unit-converter': {
      name: 'បម្លែងខ្នាត',
      summary: 'បម្លែងប្រវែង ទម្ងន់ សីតុណ្ហភាព ផ្ទៃក្រឡា មាឌ ល្បឿន ទិន្នន័យ និងច្រើនទៀត។',
      keywords: ['unit converter', 'បម្លែងខ្នាត', 'បម្លែងឯកតា', 'convert units', 'បម្លែងខ្នាតវាស់'],
    },
    'length-converter': {
      name: 'បម្លែងប្រវែង',
      summary: 'បម្លែងរវាងម៉ែត្រ ហ្វីត អ៊ីង ម៉ាយល៍ គីឡូម៉ែត្រ និងច្រើនទៀត។',
      keywords: ['length converter', 'បម្លែងប្រវែង', 'ម៉ែត្រទៅហ្វីត', 'គីឡូម៉ែត្រទៅម៉ាយល៍', 'cm to inch'],
    },
    'weight-converter': {
      name: 'បម្លែងទម្ងន់',
      summary: 'បម្លែងរវាងគីឡូក្រាម ផោន អោន ស្តូន និងតោន។',
      keywords: ['weight converter', 'បម្លែងទម្ងន់', 'គីឡូទៅផោន', 'kg to lbs', 'បម្លែងគីឡូក្រាម'],
    },
    'temperature-converter': {
      name: 'បម្លែងសីតុណ្ហភាព',
      summary: 'បម្លែងរវាងសេលស៊ីស ហ្វារិនហៃ កេលវីន និងរ៉ាំងគីន។',
      keywords: [
        'temperature converter',
        'បម្លែងសីតុណ្ហភាព',
        'celsius to fahrenheit',
        'សេលស៊ីសទៅហ្វារិនហៃ',
        'ដឺក្រេទៅហ្វារិនហៃ',
      ],
    },
    'area-converter': {
      name: 'បម្លែងផ្ទៃក្រឡា',
      summary: 'បម្លែងរវាងម៉ែត្រការេ អាក ហិកតា និងហ្វីតការេ។',
      keywords: ['area converter', 'បម្លែងផ្ទៃក្រឡា', 'ម៉ែត្រការេទៅហិកតា', 'បម្លែងហិកតា', 'sqm to sqft'],
    },
    'volume-converter': {
      name: 'បម្លែងមាឌ',
      summary: 'បម្លែងរវាងលីត្រ ហ្គាឡុង កែវ មីលីលីត្រ និងច្រើនទៀត។',
      keywords: ['volume converter', 'បម្លែងមាឌ', 'លីត្រទៅហ្គាឡុង', 'បម្លែងលីត្រ', 'ml to oz'],
    },
    'speed-converter': {
      name: 'បម្លែងល្បឿន',
      summary: 'បម្លែងរវាង km/h mph m/s ណត់ និង Mach។',
      keywords: ['speed converter', 'បម្លែងល្បឿន', 'kmh to mph', 'គីឡូម៉ែត្រក្នុងម៉ោងទៅម៉ាយល៍', 'បម្លែងម៉ាយល៍ក្នុងម៉ោង'],
    },
    'data-size-converter': {
      name: 'បម្លែងទំហំទិន្នន័យ',
      summary: 'បម្លែង bit byte KB MB GB TB និង KiB MiB GiB ប្រព័ន្ធគោលពីរ។',
      keywords: ['data size converter', 'បម្លែងទំហំទិន្នន័យ', 'mb to gb', 'kb to mb', 'បម្លែង byte'],
    },
    'pressure-converter': {
      name: 'បម្លែងសម្ពាធ',
      summary: 'បម្លែងរវាងប៉ាស្កាល់ បារ psi អាត់ម៉ូស្ហ្វែរ និង mmHg។',
      keywords: ['pressure converter', 'បម្លែងសម្ពាធ', 'psi to bar', 'បម្លែង psi', 'បម្លែងបារ'],
    },
    'energy-converter': {
      name: 'បម្លែងថាមពល',
      summary: 'បម្លែងរវាងជូល កាឡូរី kWh និង BTU។',
      keywords: ['energy converter', 'បម្លែងថាមពល', 'កាឡូរីទៅជូល', 'kwh to joules', 'បម្លែងកាឡូរី'],
    },
    'time-converter': {
      name: 'បម្លែងខ្នាតពេលវេលា',
      summary: 'បម្លែងរវាងវិនាទី នាទី ម៉ោង ថ្ងៃ សប្តាហ៍ និងឆ្នាំ។',
      keywords: ['time converter', 'បម្លែងខ្នាតពេលវេលា', 'បម្លែងម៉ោងទៅនាទី', 'ម៉ោងទៅវិនាទី', 'បម្លែងថ្ងៃទៅម៉ោង'],
    },
    'angle-converter': {
      name: 'បម្លែងមុំ',
      summary: 'បម្លែងរវាងដឺក្រេ រ៉ាដ្យង់ ក្រាដ្យង់ និងវិល។',
      keywords: ['angle converter', 'បម្លែងមុំ', 'ដឺក្រេទៅរ៉ាដ្យង់', 'degrees to radians', 'បម្លែងរ៉ាដ្យង់'],
    },
    'power-converter': {
      name: 'បម្លែងវ៉ាត់ និងកម្លាំងសេះ',
      summary: 'បម្លែងរវាងវ៉ាត់ គីឡូវ៉ាត់ និងកម្លាំងសេះ។',
      keywords: ['power converter', 'បម្លែងកម្លាំង', 'វ៉ាត់ទៅសេះ', 'kw to hp', 'បម្លែងគីឡូវ៉ាត់'],
    },
    'scientific-calculator': {
      name: 'ម៉ាស៊ីនគិតលេខវិទ្យាសាស្ត្រ',
      summary: 'ត្រីកោណមាត្រ លោការីត ស្វ័យគុណ និងអង្គចងចាំ ក្នុងម៉ាស៊ីនគិតលេខដែលអាចវាយបាន។',
      keywords: [
        'scientific calculator',
        'ម៉ាស៊ីនគិតលេខវិទ្យាសាស្ត្រ',
        'ម៉ាស៊ីនគិតលេខ sin cos',
        'calculator online',
        'គិតលេខ',
      ],
    },
    'graphing-calculator': {
      name: 'ម៉ាស៊ីនគូសក្រាហ្វ',
      summary: 'គូសក្រាហ្វអនុគមន៍ បន្ថែមគ្រាប់រំកិល និងអានតម្លៃពីក្រាហ្វ។',
      keywords: ['graphing calculator', 'ម៉ាស៊ីនគូសក្រាហ្វ', 'គូសក្រាហ្វអនុគមន៍', 'graph function', 'desmos'],
    },
    'percentage-calculator': {
      name: 'គណនាភាគរយ',
      summary: 'X% នៃ Y តើជាភាគរយប៉ុន្មាន ការផ្លាស់ប្តូរភាគរយ និងច្រើនទៀតក្នុងទំព័រតែមួយ។',
      keywords: ['percentage calculator', 'គណនាភាគរយ', 'គិតភាគរយ', 'percent calculator', 'គិត %'],
    },
    'percentage-change-calculator': {
      name: 'គណនាការផ្លាស់ប្តូរភាគរយ',
      summary: 'រកភាគរយកើនឡើង ឬថយចុះពីលេខមួយទៅលេខមួយទៀត។',
      keywords: [
        'percentage change',
        'គណនាការផ្លាស់ប្តូរភាគរយ',
        'ភាគរយកើនឡើង',
        'ភាគរយថយចុះ',
        'percent change calculator',
      ],
    },
    'percentage-increase-calculator': {
      name: 'គណនាភាគរយកើនឡើង',
      summary: 'បូកភាគរយទៅលើលេខមួយ។',
      keywords: [
        'percentage increase',
        'គណនាភាគរយកើនឡើង',
        'បូកភាគរយ',
        'add percentage',
        'increase by percent',
      ],
    },
    'percentage-decrease-calculator': {
      name: 'គណនាភាគរយថយចុះ',
      summary: 'ដកភាគរយចេញពីលេខមួយ។',
      keywords: [
        'percentage decrease',
        'គណនាភាគរយថយចុះ',
        'ដកភាគរយ',
        'subtract percentage',
        'decrease by percent',
      ],
    },
    'percentage-difference-calculator': {
      name: 'គណនាភាគរយខុសគ្នា',
      summary: 'រកថាលេខពីរឆ្ងាយពីគ្នាប៉ុន្មានជាភាគរយ។',
      keywords: ['percentage difference', 'គណនាភាគរយខុសគ្នា', 'ភាគរយខុសគ្នា', 'percent difference calculator'],
    },
    'age-calculator': {
      name: 'គណនាអាយុ',
      summary: 'អាយុពិតប្រាកដរបស់អ្នកជាឆ្នាំ ខែ និងថ្ងៃ និងថ្ងៃកំណើតបន្ទាប់។',
      keywords: ['age calculator', 'គណនាអាយុ', 'គិតអាយុ', 'អាយុប៉ុន្មាន', 'ថ្ងៃកំណើតបន្ទាប់'],
    },
    'date-difference-calculator': {
      name: 'គណនាចន្លោះថ្ងៃ',
      summary: 'ថ្ងៃ សប្តាហ៍ ខែ និងឆ្នាំរវាងកាលបរិច្ឆេទពីរ។',
      keywords: ['date difference', 'គណនាចន្លោះថ្ងៃ', 'ចន្លោះកាលបរិច្ឆេទ', 'days between dates', 'រាប់ថ្ងៃ'],
    },
    'add-days-to-date': {
      name: 'បូកថ្ងៃទៅកាលបរិច្ឆេទ',
      summary: 'បូក ឬដកថ្ងៃ សប្តាហ៍ ខែ ឬឆ្នាំពីកាលបរិច្ឆេទមួយ។',
      keywords: ['add days to date', 'បូកថ្ងៃ', 'ដកថ្ងៃ', 'date calculator', 'គណនាកាលបរិច្ឆេទ'],
    },
    'working-days-calculator': {
      name: 'គណនាថ្ងៃធ្វើការ',
      summary: 'រាប់ថ្ងៃធ្វើការរវាងកាលបរិច្ឆេទ ឬបូកថ្ងៃធ្វើការ ជាមួយថ្ងៃបុណ្យ។',
      keywords: [
        'working days calculator',
        'គណនាថ្ងៃធ្វើការ',
        'business days',
        'រាប់ថ្ងៃធ្វើការ',
        'ថ្ងៃធ្វើការប៉ុន្មាន',
      ],
    },
    'week-number-calculator': {
      name: 'គណនាលេខសប្តាហ៍',
      summary: 'រកលេខសប្តាហ៍ ISO និងថ្ងៃទីប៉ុន្មានក្នុងឆ្នាំ សម្រាប់កាលបរិច្ឆេទណាមួយ។',
      keywords: ['week number', 'គណនាលេខសប្តាហ៍', 'សប្តាហ៍ទីប៉ុន្មាន', 'iso week', 'week number calculator'],
    },
    'bmi-calculator': {
      name: 'គណនា BMI',
      summary: 'គណនាសន្ទស្សន៍ម៉ាសរាងកាយ និងជួរទម្ងន់សុខភាពល្អតាមកម្ពស់។',
      keywords: ['bmi calculator', 'គណនា bmi', 'គណនាទម្ងន់ល្អ', 'សន្ទស្សន៍ម៉ាសរាងកាយ', 'bmi'],
    },
    'loan-calculator': {
      name: 'គណនាប្រាក់កម្ចី',
      summary: 'ការបង់រាល់ខែ ការប្រាក់សរុប និងតារាងសងពេញលេញ។',
      keywords: ['loan calculator', 'គណនាប្រាក់កម្ចី', 'គណនាការប្រាក់កម្ចី', 'loan payment', 'គណនាការសងប្រាក់កម្ចី'],
    },
    'emi-calculator': {
      name: 'គណនា EMI',
      summary: 'គណនាការបង់រាល់ខែសម្រាប់កម្ចី ហើយមើលការបែងចែកការប្រាក់។',
      keywords: ['emi calculator', 'គណនា emi', 'emi កម្ចី', 'loan emi', 'គណនាការបង់រាល់ខែ'],
    },
    'mortgage-calculator': {
      name: 'គណនាកម្ចីទិញផ្ទះ',
      summary: 'ការបង់កម្ចីទិញផ្ទះរាល់ខែ ជាមួយពន្ធអចលនទ្រព្យ ធានារ៉ាប់រង និងថ្លៃសេវា។',
      keywords: ['mortgage calculator', 'គណនាកម្ចីទិញផ្ទះ', 'កម្ចីផ្ទះ', 'home loan calculator', 'mortgage payment'],
    },
    'compound-interest-calculator': {
      name: 'គណនាការប្រាក់ផ្សំ',
      summary: 'មើលថាប្រាក់សន្សំរីកធំយ៉ាងណាជាមួយការប្រាក់ និងការដាក់ប្រាក់ទៀងទាត់។',
      keywords: ['compound interest', 'គណនាការប្រាក់ផ្សំ', 'ការប្រាក់ផ្សំ', 'savings calculator', 'គណនាប្រាក់សន្សំ'],
    },
    'discount-calculator': {
      name: 'គណនាបញ្ចុះតម្លៃ',
      summary: 'តម្លៃក្រោយបញ្ចុះតម្លៃ ជាមួយពន្ធប្រសិនបើត្រូវការ។',
      keywords: ['discount calculator', 'គណនាបញ្ចុះតម្លៃ', 'គិតបញ្ចុះតម្លៃ', 'sale price calculator', 'គិតតម្លៃបញ្ចុះ'],
    },
    'tip-calculator': {
      name: 'គណនាប្រាក់ទីប',
      summary: 'គណនាប្រាក់ទីប និងចែកវិក្កយបត្រជាមួយមិត្តភក្តិ។',
      keywords: ['tip calculator', 'គណនាប្រាក់ទីប', 'ចែកវិក្កយបត្រ', 'split bill', 'គិតលុយទីប'],
    },
    'salary-converter': {
      name: 'បម្លែងប្រាក់ខែ និងប្រាក់ម៉ោង',
      summary: 'បម្លែងប្រាក់ម៉ោងទៅប្រាក់ខែប្រចាំឆ្នាំ និងបញ្ច្រាស ជាមួយការប៉ាន់ស្មានប្រាក់ទទួលបាន។',
      keywords: ['salary converter', 'បម្លែងប្រាក់ខែ', 'ប្រាក់ខែជាម៉ោង', 'hourly to salary', 'គណនាប្រាក់ខែ'],
    },
    'profit-margin-calculator': {
      name: 'គណនាប្រាក់ចំណេញ',
      summary: 'ប្រាក់ចំណេញ margin និង markup ពីតម្លៃដើម និងតម្លៃលក់។',
      keywords: ['profit margin calculator', 'គណនាប្រាក់ចំណេញ', 'គិតចំណេញ', 'markup calculator', 'margin'],
    },
    'break-even-calculator': {
      name: 'គណនាចំណុចស្មើទុន',
      summary: 'ត្រូវលក់ប៉ុន្មានឯកតា ដើម្បីគ្របដណ្តប់តម្លៃដើម។',
      keywords: ['break even calculator', 'គណនាចំណុចស្មើទុន', 'break even point', 'ចំណុចស្មើទុន', 'គិតចំណុចស្មើ'],
    },
    'roi-calculator': {
      name: 'គណនា ROI',
      summary: 'ផលចំណេញពីការវិនិយោគជាភាគរយ។',
      keywords: ['roi calculator', 'គណនា roi', 'return on investment', 'ផលចំណេញវិនិយោគ', 'គិត roi'],
    },
    'fraction-calculator': {
      name: 'គណនាប្រភាគ',
      summary: 'បូក ដក គុណ និងចែកប្រភាគ និងចំនួនចម្រុះ។',
      keywords: ['fraction calculator', 'គណនាប្រភាគ', 'គិតប្រភាគ', 'បូកប្រភាគ', 'ប្រភាគ online'],
    },
    'quadratic-equation-solver': {
      name: 'ដោះស្រាយសមីការដឺក្រេទីពីរ',
      summary: 'ដោះស្រាយ ax² + bx + c = 0 ជាជំហានៗ ជាមួយឫសកុំផ្លិច។',
      keywords: [
        'quadratic equation solver',
        'សមីការដឺក្រេទីពីរ',
        'ដោះស្រាយសមីការ',
        'quadratic formula',
        'គណនាសមីការ',
      ],
    },
    'linear-equation-solver': {
      name: 'ដោះស្រាយប្រព័ន្ធសមីការ',
      summary: 'ដោះស្រាយប្រព័ន្ធសមីការលីនេអ៊ែរដែលមានអញ្ញាតពី 2 ដល់ 6។',
      keywords: [
        'linear system solver',
        'ដោះស្រាយប្រព័ន្ធសមីការ',
        'សមីការលីនេអ៊ែរ',
        'system of equations',
        'ដោះស្រាយសមីការពីរអញ្ញាត',
      ],
    },
    'matrix-calculator': {
      name: 'គណនាម៉ាទ្រីស',
      summary: 'បូក គុណ ត្រង់ស្ព័រ រកម៉ាទ្រីសច្រាស និងឌីទែរមីណង់នៃម៉ាទ្រីស។',
      keywords: ['matrix calculator', 'គណនាម៉ាទ្រីស', 'ម៉ាទ្រីស', 'matrix multiplication', 'determinant'],
    },
    'permutation-combination-calculator': {
      name: 'គណនាចម្លាស់ និងបន្សំ',
      summary: 'nPr nCr និងហ្វាក់តូរីយែល ពិតប្រាកដគ្រប់ទំហំ។',
      keywords: ['permutation combination', 'គណនាចម្លាស់', 'គណនាបន្សំ', 'npr ncr', 'factorial calculator'],
    },
    'prime-factorization-calculator': {
      name: 'បំបែកជាកត្តាបឋម',
      summary: 'បំបែកលេខជាកត្តាបឋម និងពិនិត្យថាវាជាចំនួនបឋមឬទេ។',
      keywords: ['prime factorization', 'បំបែកជាកត្តាបឋម', 'កត្តាបឋម', 'prime number checker', 'ចំនួនបឋម'],
    },
    'statistics-calculator': {
      name: 'គណនាស្ថិតិ',
      summary: 'មធ្យម មេដ្យាន ម៉ូត ឃ័រទីល និងគម្លាតស្តង់ដារ សម្រាប់សំណុំទិន្នន័យណាមួយ។',
      keywords: ['statistics calculator', 'គណនាស្ថិតិ', 'គណនាមធ្យម', 'mean median mode', 'ស្ថិតិ'],
    },
    'standard-deviation-calculator': {
      name: 'គណនាគម្លាតស្តង់ដារ',
      summary: 'គម្លាតស្តង់ដារ និងវ៉ារ្យង់នៃគំរូ និងនៃចំនួនសរុបទាំងមូល ជាមួយជំហានគណនា។',
      keywords: [
        'standard deviation calculator',
        'គណនាគម្លាតស្តង់ដារ',
        'គម្លាតស្តង់ដារ',
        'variance calculator',
        'std dev',
      ],
    },
    'number-base-converter': {
      name: 'បម្លែងប្រព័ន្ធលេខ',
      summary: 'បម្លែងរវាងគោលពីរ គោលប្រាំបី គោលដប់ គោលដប់ប្រាំមួយ និងគោលណាមួយដល់ 36។',
      keywords: [
        'number base converter',
        'បម្លែងប្រព័ន្ធលេខ',
        'binary to decimal',
        'hex to decimal',
        'បម្លែងគោលលេខ',
      ],
    },
    'currency-converter': {
      name: 'បម្លែងរូបិយប័ណ្ណ',
      summary: 'បម្លែងប្រាក់តាមអត្រាប្តូរប្រាក់ប្រចាំថ្ងៃ ដែលរក្សាទុកសម្រាប់ប្រើពេលគ្មានអ៊ីនធឺណិត។',
      keywords: ['currency converter', 'បម្លែងរូបិយប័ណ្ណ', 'អត្រាប្តូរប្រាក់', 'usd to khr', 'ដុល្លារទៅរៀល'],
    },
    // Dev & Data
    'json-formatter': {
      name: 'ធ្វើទ្រង់ទ្រាយ JSON',
      summary: 'ធ្វើទ្រង់ទ្រាយ JSON ឱ្យអានបាន ជាមួយបន្ទាត់ និងជួរឈរនៃកំហុសណាមួយ។',
      keywords: [
        'json formatter',
        'ធ្វើទ្រង់ទ្រាយ json',
        'json beautifier',
        'json pretty print',
        'ធ្វើឱ្យ json ស្អាត',
      ],
    },
    'json-validator': {
      name: 'ផ្ទៀងផ្ទាត់ JSON',
      summary: 'ពិនិត្យ JSON ហើយមើលថាខូចត្រង់ណា ជាពាក្យសាមញ្ញ។',
      keywords: ['json validator', 'ផ្ទៀងផ្ទាត់ json', 'ពិនិត្យ json', 'json checker', 'json lint'],
    },
    'json-minifier': {
      name: 'បង្រួម JSON',
      summary: 'លុបចន្លោះពី JSON ដើម្បីឱ្យតូចបំផុត។',
      keywords: ['json minifier', 'បង្រួម json', 'json minify', 'ធ្វើឱ្យ json តូច', 'compress json'],
    },
    'json-to-csv': {
      name: 'JSON ទៅ CSV',
      summary: 'បម្លែងបញ្ជី JSON ជាឯកសារ CSV ដែលបើកក្នុង Excel ឬ Sheets បាន។',
      keywords: ['json to csv', 'បម្លែង json ទៅ csv', 'json ទៅ excel', 'json ទៅ csv online', 'json to excel'],
    },
    'csv-to-json': {
      name: 'CSV ទៅ JSON',
      summary: 'បម្លែងជួរដេក CSV ជាអារេ JSON ជាមួយការស្គាល់សញ្ញាបំបែកដោយស្វ័យប្រវត្តិ។',
      keywords: ['csv to json', 'បម្លែង csv ទៅ json', 'csv ទៅ json online', 'excel ទៅ json'],
    },
    'json-to-yaml': {
      name: 'JSON ទៅ YAML',
      summary: 'បម្លែង JSON ជា YAML ស្អាតដោយចុចតែម្តង។',
      keywords: ['json to yaml', 'បម្លែង json ទៅ yaml', 'json ទៅ yaml online', 'json yaml converter'],
    },
    'yaml-to-json': {
      name: 'YAML ទៅ JSON',
      summary: 'បម្លែង YAML (និង YAML ច្រើនឯកសារ) ជា JSON មានទ្រង់ទ្រាយ។',
      keywords: ['yaml to json', 'បម្លែង yaml ទៅ json', 'yaml ទៅ json online', 'yaml json converter'],
    },
    'json-to-typescript': {
      name: 'JSON ទៅ TypeScript',
      summary: 'បង្កើតប្រភេទ TypeScript ពីគំរូ JSON។',
      keywords: [
        'json to typescript',
        'បម្លែង json ទៅ typescript',
        'json ទៅ ts',
        'json to ts interface',
        'typescript types',
      ],
    },
    'json-sort-keys': {
      name: 'តម្រៀបគន្លឹះ JSON',
      summary: 'តម្រៀបគ្រប់គន្លឹះក្នុងឯកសារ JSON តាមអក្ខរក្រម។',
      keywords: ['json sort keys', 'តម្រៀបគន្លឹះ json', 'sort json', 'តម្រៀប json', 'json key sorter'],
    },
    'base64-encode': {
      name: 'អ៊ិនកូដ Base64',
      summary: 'អ៊ិនកូដអត្ថបទ ឬឯកសារណាមួយជា Base64 បែបស្តង់ដារ ឬសុវត្ថិភាព URL។',
      keywords: ['base64 encode', 'អ៊ិនកូដ base64', 'បម្លែងទៅ base64', 'base64 online', 'image to base64'],
    },
    'base64-decode': {
      name: 'ឌិកូដ Base64',
      summary: 'ឌិកូដ Base64 ត្រឡប់ជាអត្ថបទ ឬទាញយកជាឯកសារ។',
      keywords: ['base64 decode', 'ឌិកូដ base64', 'base64 to text', 'base64 to image', 'base64 to file'],
    },
    'url-encode': {
      name: 'អ៊ិនកូដ URL',
      summary: 'អ៊ិនកូដអត្ថបទបែប percent ដើម្បីឱ្យប្រើក្នុងតំណបានដោយសុវត្ថិភាព។',
      keywords: ['url encode', 'អ៊ិនកូដ url', 'percent encode', 'urlencode', 'encode link'],
    },
    'url-decode': {
      name: 'ឌិកូដ URL',
      summary: 'ឌិកូដ %20 និងអត្ថបទអ៊ិនកូដបែប percent ផ្សេងទៀត។',
      keywords: ['url decode', 'ឌិកូដ url', 'percent decode', 'urldecode', 'decode link'],
    },
    'html-entities-encoder': {
      name: 'អ៊ិនកូដ HTML Entity',
      summary: 'ប្តូរ < > & និងសញ្ញាសម្រង់ ដើម្បីឱ្យអត្ថបទសុវត្ថិភាពក្នុង HTML។',
      keywords: ['html entity encoder', 'អ៊ិនកូដ html entity', 'html escape', 'escape html', 'html encode'],
    },
    'html-entities-decoder': {
      name: 'ឌិកូដ HTML Entity',
      summary: 'ប្តូរ &amp; &lt; &#39; និង entity ផ្សេងទៀតត្រឡប់ជាអត្ថបទ។',
      keywords: ['html entity decoder', 'ឌិកូដ html entity', 'html unescape', 'unescape html', 'html decode'],
    },
    'jwt-decoder': {
      name: 'ឌិកូដ JWT',
      summary: 'អាន header និង payload នៃ JSON Web Token ដោយមិនផ្ញើវាទៅណា។',
      keywords: ['jwt decoder', 'ឌិកូដ jwt', 'jwt online', 'អាន jwt', 'decode jwt'],
    },
    'hash-generator': {
      name: 'បង្កើតហាស',
      summary: 'ហាស MD5 SHA-1 SHA-256 SHA-512 SHA-3 និង BLAKE3 នៃអត្ថបទណាមួយ។',
      keywords: ['hash generator', 'បង្កើតហាស', 'sha256 online', 'md5 online', 'hash online'],
    },
    'md5-hash-generator': {
      name: 'បង្កើតហាស MD5',
      summary: 'យកហាស MD5 នៃអត្ថបទ ឬឯកសារ។',
      keywords: ['md5 hash generator', 'md5 online', 'បង្កើត md5', 'md5 checksum', 'ហាស md5'],
    },
    'sha256-hash-generator': {
      name: 'បង្កើតហាស SHA-256',
      summary: 'យកហាស SHA-256 នៃអត្ថបទ ឬឯកសារ។',
      keywords: ['sha256 hash generator', 'sha256 online', 'បង្កើត sha256', 'sha-256', 'ហាស sha256'],
    },
    'hmac-generator': {
      name: 'បង្កើត HMAC',
      summary: 'ចុះហត្ថលេខាសារដោយគន្លឹះសម្ងាត់ តាមរយៈ HMAC-SHA256 និងផ្សេងទៀត។',
      keywords: ['hmac generator', 'បង្កើត hmac', 'hmac sha256', 'hmac online', 'ចុះហត្ថលេខា hmac'],
    },
    'file-checksum': {
      name: 'ពិនិត្យ Checksum ឯកសារ',
      summary: 'គណនា និងផ្ទៀងផ្ទាត់ហាសនៃឯកសារណាមួយ សូម្បីតែឯកសារធំច្រើនហ្គីហ្គាបៃ។',
      keywords: ['file checksum', 'ពិនិត្យ checksum', 'file hash', 'ផ្ទៀងផ្ទាត់ឯកសារ', 'sha256 checksum'],
    },
    'uuid-generator': {
      name: 'បង្កើត UUID',
      summary: 'បង្កើត UUID v4 និង v7 មួយ ឬរាប់ពាន់ក្នុងពេលតែមួយ។',
      keywords: ['uuid generator', 'បង្កើត uuid', 'uuid v4', 'guid generator', 'uuid online'],
    },
    'nanoid-generator': {
      name: 'បង្កើត NanoID',
      summary: 'បង្កើតលេខសម្គាល់ចៃដន្យខ្លី សុវត្ថិភាព URL ជាមួយប្រវែង និងអក្ខរក្រមដែលអ្នកកំណត់។',
      keywords: ['nanoid generator', 'បង្កើត nanoid', 'nanoid online', 'random id generator', 'short id'],
    },
    'ulid-generator': {
      name: 'បង្កើត ULID',
      summary: 'បង្កើត ULID ដែលអាចតម្រៀបបាន និងអានពេលវេលាក្នុងវា។',
      keywords: ['ulid generator', 'បង្កើត ulid', 'ulid online', 'sortable id', 'ulid decoder'],
    },
    'unix-timestamp-converter': {
      name: 'បម្លែង Unix Timestamp',
      summary: 'បម្លែងពេលវេលា Unix ទៅកាលបរិច្ឆេទ និងបញ្ច្រាស តាមល្វែងម៉ោងណាមួយ។',
      keywords: [
        'unix timestamp converter',
        'បម្លែង timestamp',
        'epoch converter',
        'timestamp to date',
        'unix time',
      ],
    },
    'regex-tester': {
      name: 'សាកល្បង Regex',
      summary: 'សាកល្បង regular expression ផ្ទាល់ ជាមួយក្រុម ការពន្យល់ និងការជំនួស។',
      keywords: ['regex tester', 'សាកល្បង regex', 'regex online', 'regular expression tester', 'regex101'],
    },
    'cron-expression-explainer': {
      name: 'ពន្យល់ Cron Expression',
      summary: 'ពន្យល់កាលវិភាគ cron ជាពាក្យ និងរាយពេលដំណើរការបន្ទាប់។',
      keywords: ['cron expression', 'ពន្យល់ cron', 'cron explainer', 'cron schedule', 'crontab'],
    },
    'api-tester': {
      name: 'សាកល្បង API',
      summary: 'ផ្ញើសំណើ HTTP ហើយអានការឆ្លើយតប៖ params headers body auth និង cURL។',
      keywords: ['api tester', 'សាកល្បង api', 'http client', 'postman online', 'rest api tester'],
    },
    'xml-formatter': {
      name: 'ធ្វើទ្រង់ទ្រាយ XML',
      summary: 'ធ្វើទ្រង់ទ្រាយ និងផ្ទៀងផ្ទាត់ XML។',
      keywords: ['xml formatter', 'ធ្វើទ្រង់ទ្រាយ xml', 'xml beautifier', 'xml validator', 'xml online'],
    },
    'sql-formatter': {
      name: 'ធ្វើទ្រង់ទ្រាយ SQL',
      summary: 'ធ្វើទ្រង់ទ្រាយ និងបង្រួមសំណួរ SQL។',
      keywords: ['sql formatter', 'ធ្វើទ្រង់ទ្រាយ sql', 'sql beautifier', 'format sql online', 'sql minify'],
    },
    'code-beautifier': {
      name: 'ធ្វើទ្រង់ទ្រាយ HTML CSS JS',
      summary: 'ធ្វើទ្រង់ទ្រាយ និងបង្រួម HTML CSS និង JavaScript។',
      keywords: ['code beautifier', 'ធ្វើទ្រង់ទ្រាយកូដ', 'html beautifier', 'css minify', 'js beautifier'],
    },
    'csv-viewer': {
      name: 'មើល និងកែ CSV',
      summary: 'បើក តម្រៀប ត្រង និងកែឯកសារ CSV។',
      keywords: ['csv viewer', 'មើល csv', 'កែ csv', 'csv editor', 'បើកឯកសារ csv'],
    },
    'csv-charts': {
      name: 'ក្រាហ្វពី CSV',
      summary: 'បង្កើតក្រាហ្វរហ័សពីឯកសារ CSV។',
      keywords: ['csv charts', 'ក្រាហ្វពី csv', 'csv to chart', 'ធ្វើក្រាហ្វពី csv', 'excel chart'],
    },
    'mock-data-generator': {
      name: 'បង្កើតទិន្នន័យសាកល្បង',
      summary: 'បង្កើតឈ្មោះ អាសយដ្ឋាន និងជួរដេកក្លែងក្លាយជា JSON ឬ CSV។',
      keywords: [
        'mock data generator',
        'បង្កើតទិន្នន័យសាកល្បង',
        'fake data',
        'dummy data',
        'random data generator',
      ],
    },
    'http-status-codes': {
      name: 'កូដស្ថានភាព HTTP',
      summary: 'បញ្ជីកូដស្ថានភាព HTTP ទាំងអស់ ដែលអាចស្វែងរកបាន។',
      keywords: ['http status codes', 'កូដស្ថានភាព http', '404 error', 'http error codes', 'status code list'],
    },
    'curl-to-code': {
      name: 'បម្លែង cURL ទៅកូដ',
      summary: 'បម្លែងពាក្យបញ្ជា cURL ទៅ fetch axios ឬ Python។',
      keywords: ['curl to code', 'បម្លែង curl', 'curl to python', 'curl to fetch', 'curl converter'],
    },
    // Color & Design
    'color-picker': {
      name: 'ជ្រើស និងបម្លែងពណ៌',
      summary: 'ជ្រើសពណ៌ ហើយទទួលបាន HEX RGB HSL OKLCH និងច្រើនទៀត។',
      keywords: ['color picker', 'ជ្រើសពណ៌', 'បម្លែងពណ៌', 'កូដពណ៌', 'color converter'],
    },
    'hex-to-rgb': {
      name: 'HEX ទៅ RGB',
      summary: 'បម្លែងកូដពណ៌ HEX ទៅ RGB។',
      keywords: ['hex to rgb', 'បម្លែង hex ទៅ rgb', 'កូដពណ៌ hex', 'hex rgb converter'],
    },
    'rgb-to-hex': {
      name: 'RGB ទៅ HEX',
      summary: 'បម្លែងតម្លៃ RGB ទៅកូដពណ៌ HEX។',
      keywords: ['rgb to hex', 'បម្លែង rgb ទៅ hex', 'កូដពណ៌ rgb', 'rgb hex converter'],
    },
    'hex-to-hsl': {
      name: 'HEX ទៅ HSL',
      summary: 'បម្លែងកូដពណ៌ HEX ទៅ HSL។',
      keywords: ['hex to hsl', 'បម្លែង hex ទៅ hsl', 'កូដពណ៌ hsl', 'hex hsl converter'],
    },
    'oklch-converter': {
      name: 'បម្លែងពណ៌ OKLCH',
      summary: 'បម្លែងពណ៌ណាមួយទៅ OKLCH OKLAB និង LCH។',
      keywords: ['oklch converter', 'បម្លែង oklch', 'oklab', 'lch color', 'css oklch'],
    },
    'palette-generator': {
      name: 'បង្កើតក្រុមពណ៌',
      summary: 'បង្កើតក្រុមពណ៌ដែលត្រូវគ្នាពីពណ៌មួយ។',
      keywords: ['color palette generator', 'បង្កើតក្រុមពណ៌', 'palette generator', 'ពណ៌ត្រូវគ្នា', 'color scheme'],
    },
    'color-palette-from-image': {
      name: 'ក្រុមពណ៌ពីរូបភាព',
      summary: 'ស្រង់ពណ៌ចម្បងពីរូបថតណាមួយ។',
      keywords: ['color palette from image', 'ក្រុមពណ៌ពីរូបភាព', 'ស្រង់ពណ៌ពីរូប', 'image color picker', 'ជ្រើសពណ៌ពីរូប'],
    },
    'gradient-generator': {
      name: 'បង្កើត CSS Gradient',
      summary: 'រចនា gradient បែបលីនេអ៊ែរ រង្វង់ និងកោណ ហើយចម្លង CSS។',
      keywords: ['gradient generator', 'បង្កើត gradient', 'css gradient', 'gradient online', 'ពណ៌ gradient'],
    },
    'contrast-checker': {
      name: 'ពិនិត្យកម្រិតពណ៌ផ្ទុយ',
      summary: 'ពិនិត្យពណ៌អក្សរ និងផ្ទៃខាងក្រោយតាម WCAG AA និង AAA។',
      keywords: ['contrast checker', 'ពិនិត្យកម្រិតពណ៌ផ្ទុយ', 'wcag contrast', 'color contrast', 'ពិនិត្យពណ៌អក្សរ'],
    },
    'color-shades-generator': {
      name: 'បង្កើតកម្រិតពណ៌',
      summary: 'បង្កើតមាត្រដ្ឋានកម្រិតពណ៌ 50 ដល់ 950 ពីពណ៌ណាមួយ។',
      keywords: ['color shades generator', 'បង្កើតកម្រិតពណ៌', 'shades of color', 'tailwind shades', 'ពណ៌ចាស់ខ្ចី'],
    },
    'random-color-generator': {
      name: 'បង្កើតពណ៌ចៃដន្យ',
      summary: 'បង្កើតពណ៌ចៃដន្យដែលស្រស់ស្អាត។',
      keywords: ['random color generator', 'បង្កើតពណ៌ចៃដន្យ', 'ពណ៌ចៃដន្យ', 'random color', 'ជ្រើសពណ៌ចៃដន្យ'],
    },
    'box-shadow-generator': {
      name: 'បង្កើត CSS Box Shadow',
      summary: 'បង្កើតស្រមោលប្រអប់ច្រើនស្រទាប់ រលោង ហើយចម្លង CSS។',
      keywords: ['box shadow generator', 'css box shadow', 'បង្កើតស្រមោល', 'shadow css', 'box-shadow online'],
    },
    'glassmorphism-generator': {
      name: 'បង្កើត Glassmorphism CSS',
      summary: 'បង្កើតឥទ្ធិពលកញ្ចក់ព្រិលដោយធ្វើឱ្យផ្ទៃខាងក្រោយព្រិល។',
      keywords: [
        'glassmorphism generator',
        'glassmorphism css',
        'frosted glass css',
        'glass effect',
        'backdrop blur',
      ],
    },
    'px-to-rem': {
      name: 'បម្លែង PX ទៅ REM',
      summary: 'បម្លែងភីកសែលទៅ rem និង rem ទៅភីកសែល។',
      keywords: ['px to rem', 'បម្លែង px ទៅ rem', 'px rem converter', 'rem to px', 'css rem'],
    },
    'type-scale-calculator': {
      name: 'គណនាមាត្រដ្ឋានអក្សរ',
      summary: 'បង្កើតមាត្រដ្ឋានទំហំអក្សរពីទំហំគោល និងសមាមាត្រ។',
      keywords: [
        'type scale calculator',
        'គណនាមាត្រដ្ឋានអក្សរ',
        'modular scale',
        'font size scale',
        'ទំហំអក្សរ css',
      ],
    },
    // QR & Generators
    'qr-code-generator': {
      name: 'បង្កើតកូដ QR',
      summary: 'បង្កើតកូដ QR សម្រាប់តំណ អត្ថបទ Wi-Fi ទំនាក់ទំនង និងច្រើនទៀត។ ទាញយកជា SVG។',
      keywords: ['qr code generator', 'បង្កើត qr code', 'ធ្វើ qr code', 'qr code ឥតគិតថ្លៃ', 'qr code online'],
    },
    'url-qr-code': {
      name: 'បង្កើត QR Code តំណ URL',
      summary: 'ប្តូរអាសយដ្ឋានគេហទំព័រណាមួយជាកូដ QR។',
      keywords: ['url qr code', 'qr code តំណ', 'qr code link', 'បង្កើត qr code url', 'link to qr'],
    },
    'wifi-qr-code': {
      name: 'បង្កើត QR Code Wi-Fi',
      summary: 'ឱ្យភ្ញៀវភ្ជាប់ Wi-Fi របស់អ្នកដោយស្កេនកូដ QR។',
      keywords: ['wifi qr code', 'qr code wifi', 'បង្កើត qr wifi', 'wifi qr generator', 'ចែករំលែក wifi'],
    },
    'vcard-qr-code': {
      name: 'បង្កើត QR Code vCard',
      summary: 'ចែករំលែកព័ត៌មានទំនាក់ទំនងរបស់អ្នកដោយកូដ QR។',
      keywords: ['vcard qr code', 'qr code ទំនាក់ទំនង', 'business card qr', 'contact qr code', 'qr នាមប័ណ្ណ'],
    },
    'email-qr-code': {
      name: 'បង្កើត QR Code អ៊ីមែល',
      summary: 'បង្កើតកូដ QR ដែលបើកអ៊ីមែលត្រៀមផ្ញើ។',
      keywords: ['email qr code', 'qr code អ៊ីមែល', 'qr email generator', 'បង្កើត qr email', 'mailto qr'],
    },
    'sms-qr-code': {
      name: 'បង្កើត QR Code SMS',
      summary: 'បង្កើតកូដ QR ដែលបើកសារអត្ថបទ។',
      keywords: ['sms qr code', 'qr code សារ', 'sms qr generator', 'បង្កើត qr sms', 'text message qr'],
    },
    'qr-code-scanner': {
      name: 'ស្កេនកូដ QR',
      summary: 'ស្កេនកូដ QR ដោយកាមេរ៉ា ឬពីរូបភាព។',
      keywords: ['qr code scanner', 'ស្កេន qr code', 'ស្កេន qr', 'អាន qr code', 'qr reader'],
    },
    'invoice-generator': {
      name: 'បង្កើតវិក្កយបត្រ',
      summary: 'បង្កើតវិក្កយបត្រលម្អិតជាមួយពន្ធ និងការបញ្ចុះតម្លៃ រក្សាទុកតែលើឧបករណ៍របស់អ្នក។',
      keywords: ['invoice generator', 'បង្កើតវិក្កយបត្រ', 'ធ្វើវិក្កយបត្រ', 'invoice maker', 'វិក្កយបត្រ pdf'],
    },
    'receipt-generator': {
      name: 'បង្កើតបង្កាន់ដៃ',
      summary: 'បង្កើតបង្កាន់ដៃសាមញ្ញ។',
      keywords: ['receipt generator', 'បង្កើតបង្កាន់ដៃ', 'ធ្វើបង្កាន់ដៃ', 'receipt maker', 'បង្កាន់ដៃ pdf'],
    },
    'wheel-spinner': {
      name: 'កង់ចៃដន្យ',
      summary: 'បង្វិលកង់ឈ្មោះ ឬជម្រើស ហើយទទួលបានអ្នកឈ្នះចៃដន្យដោយយុត្តិធម៌។',
      keywords: ['wheel spinner', 'កង់ចៃដន្យ', 'បង្វិលកង់', 'random wheel', 'wheel of names'],
    },
    'random-name-picker': {
      name: 'ជ្រើសឈ្មោះចៃដន្យ',
      summary: 'ជ្រើសឈ្មោះមួយ ឬច្រើនដោយចៃដន្យពីបញ្ជី។',
      keywords: ['random name picker', 'ជ្រើសឈ្មោះចៃដន្យ', 'ចាប់ឈ្មោះ', 'random picker', 'ចាប់ឆ្នោតឈ្មោះ'],
    },
    'random-number-generator': {
      name: 'បង្កើតលេខចៃដន្យ',
      summary: 'លេខចៃដន្យក្នុងចន្លោះណាមួយ មានឬគ្មានលេខដដែល។',
      keywords: ['random number generator', 'បង្កើតលេខចៃដន្យ', 'លេខចៃដន្យ', 'random number', 'ចាប់លេខ'],
    },
    'dice-roller': {
      name: 'ក្រឡុកគ្រាប់ឡុកឡាក់',
      summary: 'ក្រឡុក d6 d20 ឬគ្រាប់ណាមួយដូចជា 3d8+2។',
      keywords: ['dice roller', 'ក្រឡុកគ្រាប់ឡុកឡាក់', 'roll dice', 'ឡុកឡាក់', 'd20 roller'],
    },
    'coin-flip': {
      name: 'បោះកាក់',
      summary: 'បោះកាក់យុត្តិធម៌មួយដង ឬច្រើនដង។',
      keywords: ['coin flip', 'បោះកាក់', 'flip a coin', 'ក្បាលឬកន្ទុយ', 'coin toss'],
    },
    'team-generator': {
      name: 'បែងចែកក្រុមចៃដន្យ',
      summary: 'បែងចែកបញ្ជីឈ្មោះជាក្រុមចៃដន្យដោយយុត្តិធម៌។',
      keywords: ['team generator', 'បែងចែកក្រុម', 'ចែកក្រុមចៃដន្យ', 'random team', 'team picker'],
    },
    'utm-link-builder': {
      name: 'បង្កើតតំណ UTM',
      summary: 'បន្ថែមប៉ារ៉ាម៉ែត្រតាមដាន UTM ទៅតំណណាមួយ។',
      keywords: ['utm builder', 'បង្កើតតំណ utm', 'utm link', 'utm generator', 'campaign url builder'],
    },
    'tracking-link-cleaner': {
      name: 'សម្អាតតំណតាមដាន',
      summary: 'លុបការតាមដាន utm_ fbclid និង gclid ពីតំណ។',
      keywords: ['tracking link cleaner', 'សម្អាតតំណ', 'លុប utm', 'លុប fbclid', 'clean url'],
    },
    'calendar-event-generator': {
      name: 'បង្កើតព្រឹត្តិការណ៍ប្រតិទិន (ICS)',
      summary: 'បង្កើតឯកសារ .ics ដែលបន្ថែមព្រឹត្តិការណ៍ទៅប្រតិទិនណាមួយ។',
      keywords: ['ics generator', 'បង្កើតព្រឹត្តិការណ៍ប្រតិទិន', 'ics file', 'calendar event', 'add to calendar'],
    },
    'barcode-generator': {
      name: 'បង្កើតបាកូដ',
      summary: 'បង្កើតបាកូដ Code 128 EAN និង UPC។',
      keywords: ['barcode generator', 'បង្កើតបាកូដ', 'ធ្វើបាកូដ', 'barcode online', 'ean barcode'],
    },
    'signature-maker': {
      name: 'បង្កើតហត្ថលេខា',
      summary: 'គូស ឬវាយហត្ថលេខា ហើយទាញយកជា PNG ថ្លា។',
      keywords: ['signature maker', 'បង្កើតហត្ថលេខា', 'ធ្វើហត្ថលេខា', 'signature generator', 'ហត្ថលេខាអេឡិចត្រូនិក'],
    },
    // Privacy & Security
    'password-generator': {
      name: 'បង្កើតពាក្យសម្ងាត់',
      summary: 'បង្កើតពាក្យសម្ងាត់ចៃដន្យរឹងមាំដោយឧបករណ៍បង្កើតចៃដន្យសុវត្ថិភាពរបស់កម្មវិធីរុករក។',
      keywords: [
        'password generator',
        'បង្កើតពាក្យសម្ងាត់',
        'ពាក្យសម្ងាត់រឹងមាំ',
        'random password',
        'strong password',
      ],
    },
    'password-strength-checker': {
      name: 'ពិនិត្យភាពរឹងមាំពាក្យសម្ងាត់',
      summary: 'ដឹងថាពាក្យសម្ងាត់មួយអាចទប់ទល់បានយូរប៉ុណ្ណា ដោយមិនផ្ញើវាទៅណា។',
      keywords: [
        'password strength checker',
        'ពិនិត្យពាក្យសម្ងាត់',
        'password checker',
        'ពាក្យសម្ងាត់រឹងមាំទេ',
        'password strength',
      ],
    },
    'passphrase-generator': {
      name: 'បង្កើតឃ្លាសម្ងាត់',
      summary: 'បង្កើតឃ្លាសម្ងាត់ងាយចងចាំពីពាក្យចៃដន្យ។',
      keywords: ['passphrase generator', 'បង្កើតឃ្លាសម្ងាត់', 'passphrase', 'random words password', 'ឃ្លាសម្ងាត់'],
    },
    'api-key-generator': {
      name: 'បង្កើត API Key និងសម្ងាត់',
      summary: 'បង្កើត token ចៃដន្យជា hex Base64 ឬអក្សរលេខ។',
      keywords: ['api key generator', 'បង្កើត api key', 'secret generator', 'random token', 'token generator'],
    },
    'text-encryptor': {
      name: 'អ៊ិនគ្រីប និងឌិគ្រីបអត្ថបទ',
      summary: 'អ៊ិនគ្រីបសារដោយពាក្យសម្ងាត់ជាមួយ AES-256។ គ្មានអ្វីត្រូវបានផ្ញើតាមអ៊ីនធឺណិតទេ។',
      keywords: ['text encrypt', 'អ៊ិនគ្រីបអត្ថបទ', 'aes encrypt', 'text decrypt', 'encrypt message'],
    },
    'file-encryptor': {
      name: 'អ៊ិនគ្រីប និងឌិគ្រីបឯកសារ',
      summary: 'ចាក់សោឯកសារណាមួយដោយពាក្យសម្ងាត់ជាមួយ AES-256 ក្នុងកម្មវិធីរុករក។',
      keywords: ['file encrypt', 'អ៊ិនគ្រីបឯកសារ', 'ចាក់សោឯកសារ', 'encrypt file online', 'file decrypt'],
    },
    'metadata-cleaner': {
      name: 'សម្អាត Metadata',
      summary: 'លុប metadata ដែលលាក់ពីរូបភាព PDF និងឯកសារ Office។',
      keywords: ['metadata cleaner', 'សម្អាត metadata', 'លុប metadata', 'metadata remover', 'លុបព័ត៌មានលាក់'],
    },
    'browser-privacy-check': {
      name: 'ពិនិត្យឯកជនភាពកម្មវិធីរុករក',
      summary: 'មើលអ្វីដែលកម្មវិធីរុករករបស់អ្នកបង្ហាញអំពីអ្នក។',
      keywords: ['browser privacy check', 'ពិនិត្យឯកជនភាព', 'browser fingerprint', 'my ip', 'privacy test'],
    },
    'network-proof-badge': {
      name: 'ភស្តុតាងបណ្តាញ',
      summary: 'ភស្តុតាងផ្ទាល់ថាគ្មានអ្វីត្រូវបានផ្ទុកឡើងពេលអ្នកប្រើឧបករណ៍។',
      keywords: ['network proof', 'ភស្តុតាងបណ្តាញ', 'no upload proof', 'ពិនិត្យការផ្ទុកឡើង', 'network monitor'],
    },
    // Time & Focus
    'pomodoro-timer': {
      name: 'នាឡិកា Pomodoro',
      summary: 'វដ្តផ្តោតអារម្មណ៍ និងសម្រាក ជាមួយសំឡេងនៅចុងវដ្តនីមួយៗ ក្នុងកម្មវិធីរុករក។',
      keywords: ['pomodoro timer', 'នាឡិកា pomodoro', 'pomodoro online', 'focus timer', 'study timer'],
    },
    'countdown-timer': {
      name: 'រាប់ថយក្រោយ',
      summary: 'រាប់ថយក្រោយទៅកាលបរិច្ឆេទមួយ ហើយចែករំលែកតំណជាមួយឈ្មោះព្រឹត្តិការណ៍។',
      keywords: ['countdown timer', 'រាប់ថយក្រោយ', 'countdown online', 'រាប់ថ្ងៃថយក្រោយ', 'event countdown'],
    },
    'online-timer': {
      name: 'នាឡិកាកំណត់ម៉ោង',
      summary: 'កំណត់ម៉ោងជានាទី ឬម៉ោង ជាមួយការផ្អាក និងសំឡេងរោទ៍។',
      keywords: ['online timer', 'នាឡិកាកំណត់ម៉ោង', 'timer online', 'កំណត់ម៉ោង', 'alarm timer'],
    },
    'world-clock': {
      name: 'នាឡិកាពិភពលោក',
      summary: 'មើលម៉ោងក្នុងទីក្រុងណាមួយក្នុងពេលតែមួយ ក្បែរគ្នា។',
      keywords: ['world clock', 'នាឡិកាពិភពលោក', 'ម៉ោងពិភពលោក', 'current time worldwide', 'ម៉ោងទីក្រុង'],
    },
    'time-zone-converter': {
      name: 'បម្លែងល្វែងម៉ោង',
      summary: 'បម្លែងម៉ោងពីល្វែងមួយទៅល្វែងមួយ ដោយគិតពីម៉ោងរដូវក្តៅ។',
      keywords: ['time zone converter', 'បម្លែងល្វែងម៉ោង', 'បម្លែងម៉ោង', 'timezone converter', 'ម៉ោងកម្ពុជា'],
    },
    'meeting-planner': {
      name: 'រៀបចំពេលប្រជុំ',
      summary: 'រកម៉ោងដែលសមស្របសម្រាប់មនុស្សគ្រប់គ្នាឆ្លងល្វែងម៉ោង។',
      keywords: ['meeting planner', 'រៀបចំពេលប្រជុំ', 'meeting time finder', 'world meeting planner', 'ម៉ោងប្រជុំ'],
    },
    stopwatch: {
      name: 'នាឡិកាបញ្ឈប់',
      summary: 'នាឡិកាបញ្ឈប់ជាមួយជុំ ដែលបន្តរាប់ក្នុងផ្ទៃខាងក្រោយ។',
      keywords: ['stopwatch', 'នាឡិកាបញ្ឈប់', 'stopwatch online', 'នាឡិកាចាប់ពេល', 'ចាប់ម៉ោង'],
    },
    'scratchpad-notes': {
      name: 'កំណត់ចំណាំរហ័ស',
      summary: 'កត់ចំណាំរហ័សដែលរក្សាទុកដោយស្វ័យប្រវត្តិពេលអ្នកវាយ ជាមួយ markdown។ វាមិនចាកចេញពីឧបករណ៍របស់អ្នកទេ។',
      keywords: ['scratchpad', 'កំណត់ចំណាំ', 'notes online', 'កត់ចំណាំ', 'online notepad'],
    },
    'todo-kanban-board': {
      name: 'បញ្ជីការងារ និង Kanban',
      summary: 'ផ្លាស់ទីកិច្ចការឆ្លងជួរឈរលើក្ដារដែលរក្សាទុកក្នុងឧបករណ៍របស់អ្នក។',
      keywords: ['kanban board', 'បញ្ជីការងារ', 'todo list', 'kanban online', 'task board'],
    },
    'ambient-sounds': {
      name: 'សំឡេងជួយផ្តោតអារម្មណ៍',
      summary: 'សំឡេងភ្លៀង white noise និង binaural beats ជួយឱ្យផ្តោតអារម្មណ៍។',
      keywords: ['ambient sounds', 'សំឡេងភ្លៀង', 'សំឡេងផ្តោតអារម្មណ៍', 'white noise', 'focus music'],
    },
  },
}
