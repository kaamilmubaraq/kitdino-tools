import type { RegistryTranslation } from './types'

export const my: RegistryTranslation = {
  categories: {
    pdf: {
      name: 'PDF',
      blurb: 'PDF ပေါင်းစပ်၊ ခွဲထုတ်၊ ချုံ့ပြီး လက်မှတ်ထိုးပါ',
    },
    image: {
      name: 'ပုံ',
      blurb: 'ဓာတ်ပုံများကို ပြောင်း၊ ချုံ့၊ အရွယ်ညှိပြီး သန့်ရှင်းအောင်လုပ်ပါ',
    },
    media: {
      name: 'ဗီဒီယိုနှင့် အသံ',
      blurb: 'ဗီဒီယိုနှင့် အသံကို ဖြတ်၊ ပြောင်းပြီး ချုံ့ပါ',
    },
    convert: {
      name: 'ပြောင်းလဲခြင်းနှင့် ဖိုင်ချုံ့',
      blurb: 'ဖိုင်ဖော်မတ်ပြောင်းပြီး ZIP ပြုလုပ်ကာ ထုတ်ယူပါ',
    },
    writing: {
      name: 'စာရေးခြင်း',
      blurb: 'စာသားကို ရေတွက်၊ နှိုင်းယှဉ်၊ ပုံစံချပြီး ကိုးကားပါ',
    },
    latex: {
      name: 'LaTeX',
      blurb: 'LaTeX ကို ဘရောက်ဇာထဲမှာပင် ရေး၊ ကွန်ပိုင်းလုပ်၊ ကြိုကြည့်ပါ',
    },
    study: {
      name: 'ပညာရေး',
      blurb: 'အမှတ်များ၊ ဖလက်ရှ်ကတ်များနှင့် လေ့လာရေးအထောက်အကူများ',
    },
    calc: {
      name: 'ဂဏန်းတွက်စက်များ',
      blurb: 'သင်္ချာ၊ ယူနစ်၊ ရာခိုင်နှုန်းနှင့် ရက်စွဲများ',
    },
    dev: {
      name: 'Dev နှင့် ဒေတာ',
      blurb: 'JSON၊ encoder၊ hash နှင့် အခြားများ',
    },
    color: {
      name: 'အရောင်နှင့် ဒီဇိုင်း',
      blurb: 'အရောင်များကို ရွေး၊ ပြောင်းပြီး စစ်ပါ',
    },
    generate: {
      name: 'QR နှင့် ဖန်တီးကိရိယာများ',
      blurb: 'QR ကုဒ်၊ ငွေတောင်းခံလွှာနှင့် ကျပန်းရွေးကိရိယာများ',
    },
    privacy: {
      name: 'ကိုယ်ရေးကိုယ်တာနှင့် လုံခြုံရေး',
      blurb: 'စကားဝှက်များနှင့် ကိုယ်ပိုင်ဖိုင်များ',
    },
    time: {
      name: 'အချိန်နှင့် အာရုံစူးစိုက်မှု',
      blurb: 'အချိန်မှတ်နာရီ၊ အချိန်ဇုန်နှင့် မှတ်စုများ',
    },
  },
  tools: {
    // PDF
    'merge-pdf': {
      name: 'PDF ပေါင်းစပ်',
      summary: 'PDF များကို နှစ်သက်ရာအစီအစဉ်ဖြင့် ဖိုင်တစ်ခုတည်း ပေါင်းပါ။',
      keywords: ['pdf ပေါင်း', 'merge pdf', 'pdf ဖိုင်ပေါင်း', 'pdf ပေါင်းစပ်', 'combine pdf'],
    },
    'split-pdf': {
      name: 'PDF ခွဲထုတ်',
      summary: 'စာမျက်နှာအပိုင်းအခြား၊ N မျက်နှာစီ သို့မဟုတ် တစ်မျက်နှာလျှင် ဖိုင်တစ်ခုစီ ခွဲပါ။',
      keywords: ['pdf ခွဲ', 'split pdf', 'pdf ဖြတ်', 'pdf ခွဲထုတ်'],
    },
    'organize-pdf': {
      name: 'PDF စာမျက်နှာ စီစဉ်',
      summary: 'စာမျက်နှာများကို ဇယားပေါ်တွင် အစီအစဉ်ပြောင်း၊ လှည့်၊ ဖျက်၊ ပွားပါ။',
      keywords: ['pdf စီစဉ်', 'organize pdf', 'pdf စာမျက်နှာ စီ', 'pdf စာမျက်နှာ ပွား'],
    },
    'reorder-pdf-pages': {
      name: 'PDF စာမျက်နှာ အစီအစဉ်ပြောင်း',
      summary: 'PDF စာမျက်နှာများကို ဆွဲယူ၍ အစီအစဉ်သစ်ပြောင်းပါ။',
      keywords: ['pdf စာမျက်နှာ ရွှေ့', 'reorder pdf', 'pdf စာမျက်နှာ အစီအစဉ်'],
    },
    'rotate-pdf': {
      name: 'PDF လှည့်',
      summary: 'PDF စာမျက်နှာအားလုံး သို့မဟုတ် တချို့ကို 90၊ 180 သို့မဟုတ် 270 ဒီဂရီ လှည့်ပါ။',
      keywords: ['pdf လှည့်', 'rotate pdf', 'pdf စာမျက်နှာ လှည့်'],
    },
    'delete-pdf-pages': {
      name: 'PDF စာမျက်နှာ ဖျက်',
      summary: 'မလိုသော စာမျက်နှာများကို PDF ထဲမှ ဖယ်ရှားပါ။',
      keywords: ['pdf စာမျက်နှာ ဖျက်', 'delete pdf pages', 'pdf စာမျက်နှာ ဖယ်', 'remove pdf pages'],
    },
    'extract-pdf-pages': {
      name: 'PDF စာမျက်နှာ ထုတ်ယူ',
      summary: 'ရွေးထားသော စာမျက်နှာများကိုသာ PDF အသစ်အဖြစ် သိမ်းပါ။',
      keywords: ['pdf စာမျက်နှာ ထုတ်', 'extract pdf pages', 'pdf စာမျက်နှာ ရွေး'],
    },
    'add-page-numbers-to-pdf': {
      name: 'PDF စာမျက်နှာနံပါတ်ထည့်',
      summary: 'PDF စာမျက်နှာများကို 3 / 10၊ i, ii, iii သို့မဟုတ် A, B, C ဖြင့် နှစ်သက်ရာနေရာတွင် နံပါတ်ရေးပါ။',
      keywords: ['pdf စာမျက်နှာနံပါတ်', 'page number pdf', 'pdf နံပါတ်ထည့်', 'add page numbers pdf'],
    },
    'watermark-pdf': {
      name: 'PDF Watermark ထည့်',
      summary: 'PDF စာမျက်နှာများပေါ် စာသား သို့မဟုတ် လိုဂိုကို တစ်ခါ သို့မဟုတ် ထပ်ခါထပ်ခါ ရိုက်နှိပ်ပါ။ ထင်ရှားမှုနှင့် ထောင့်ညှိနိုင်သည်။',
      keywords: ['pdf ဝါတာမတ်', 'watermark pdf', 'pdf လိုဂိုထည့်', 'pdf စာသားထည့်', 'pdf တံဆိပ်'],
    },
    'reverse-pdf-pages': {
      name: 'PDF စာမျက်နှာ ပြောင်းပြန်',
      summary: 'PDF စာမျက်နှာအစီအစဉ်ကို ပြောင်းပြန်လှန်၍ နောက်ဆုံးစာမျက်နှာကို ရှေ့ဆုံးထားပါ။',
      keywords: ['pdf ပြောင်းပြန်', 'reverse pdf', 'pdf နောက်ပြန်', 'pdf စာမျက်နှာ ပြောင်းပြန်'],
    },
    'n-up-pdf': {
      name: 'PDF စာမျက်နှာ အများအပြား တစ်ရွက်',
      summary: 'စက္ကူချွေတာရန် PDF စာမျက်နှာ 2၊ 4၊ 6 သို့မဟုတ် 9 ခုကို စာရွက်တစ်ရွက်တည်း ပုံနှိပ်ပါ။',
      keywords: ['pdf n-up', 'pdf တစ်ရွက်လျှင် စာမျက်နှာများစွာ', 'pdf 2 up', 'pdf 4 up', 'pdf handout'],
    },
    'pdf-to-booklet': {
      name: 'PDF စာအုပ်ငယ်ပြုလုပ်',
      summary: 'နှစ်ဖက်ပုံနှိပ်ထားသော စာရွက်များကို ခေါက်လျှင် စာအုပ်ငယ်ဖြစ်စေရန် စာမျက်နှာများကို စီပါ။',
      keywords: ['pdf booklet', 'pdf စာအုပ်ငယ်', 'booklet ပုံနှိပ်', 'pdf imposition'],
    },
    'flatten-pdf': {
      name: 'PDF Flatten',
      summary: 'ဖောင်အကွက်များကို သာမန်စာမျက်နှာအကြောင်းအရာ ပြောင်းလိုက်ခြင်းဖြင့် ဘယ်သူမှ ပြင်၍မရတော့ပါ။',
      keywords: ['flatten pdf', 'pdf ဖောင် လော့ခ်ချ', 'pdf ပြင်မရအောင်လုပ်', 'pdf form flatten'],
    },
    'split-pdf-odd-even': {
      name: 'PDF မ/စုံ စာမျက်နှာခွဲ',
      summary: 'PDF ၏ မ (odd) စာမျက်နှာများနှင့် စုံ (even) စာမျက်နှာများကို ဖိုင်နှစ်ခုအဖြစ် သိမ်းပါ။',
      keywords: ['pdf odd even', 'pdf မ စာမျက်နှာ', 'pdf စုံ စာမျက်နှာ', 'pdf duplex'],
    },
    'bates-numbering-pdf': {
      name: 'PDF Bates နံပါတ်',
      summary: 'စာမျက်နှာတိုင်းတွင် DOC-000123 ကဲ့သို့ အစဉ်လိုက် စာရွက်စာတမ်းနံပါတ် ရိုက်နှိပ်ပါ။',
      keywords: ['bates numbering', 'bates stamp', 'pdf စာရွက်စာတမ်းနံပါတ်', 'pdf ဥပဒေနံပါတ်'],
    },
    'image-to-pdf': {
      name: 'ပုံမှ PDF',
      summary: 'JPG၊ PNG နှင့် WebP ပုံများကို PDF တစ်ခုတည်း ပြောင်းပါ။',
      keywords: ['ပုံ pdf ပြောင်း', 'image to pdf', 'ဓာတ်ပုံ pdf', 'ပုံကို pdf လုပ်'],
    },
    'jpg-to-pdf': {
      name: 'JPG မှ PDF',
      summary: 'JPG ဓာတ်ပုံများကို စာမျက်နှာအရွယ်အစားနှင့် အနားသတ်ညှိ၍ PDF ပြောင်းပါ။',
      keywords: ['jpg to pdf', 'jpg pdf ပြောင်း', 'jpeg to pdf', 'ဓာတ်ပုံ pdf ပြောင်း'],
    },
    'png-to-pdf': {
      name: 'PNG မှ PDF',
      summary: 'PNG ပုံများကို စာမျက်နှာအရွယ်အစားနှင့် အနားသတ်ညှိ၍ PDF ပြောင်းပါ။',
      keywords: ['png to pdf', 'png pdf ပြောင်း', 'screenshot pdf ပြောင်း'],
    },
    'pdf-to-jpg': {
      name: 'PDF မှ JPG',
      summary: 'PDF စာမျက်နှာတစ်ခုစီကို JPG ပုံအဖြစ် ZIP ဖြင့် သိမ်းပါ။',
      keywords: ['pdf to jpg', 'pdf jpg ပြောင်း', 'pdf ပုံပြောင်း', 'pdf to jpeg'],
    },
    'pdf-to-png': {
      name: 'PDF မှ PNG',
      summary: 'PDF စာမျက်နှာတစ်ခုစီကို ပြတ်သားသော PNG ပုံအဖြစ် ZIP ဖြင့် သိမ်းပါ။',
      keywords: ['pdf to png', 'pdf png ပြောင်း', 'pdf ပုံပြောင်း'],
    },
    'pdf-to-webp': {
      name: 'PDF မှ WebP',
      summary: 'PDF စာမျက်နှာတစ်ခုစီကို ဖိုင်အရွယ်သေးသော WebP ပုံအဖြစ် ZIP ဖြင့် သိမ်းပါ။',
      keywords: ['pdf to webp', 'pdf webp ပြောင်း', 'pdf ပုံပြောင်း'],
    },
    'unlock-pdf': {
      name: 'PDF လော့ခ်ဖွင့်',
      summary: 'PDF စကားဝှက် သို့မဟုတ် ပုံနှိပ်ခြင်း၊ ကူးယူခြင်း ကန့်သတ်ချက်များကို ဖယ်ရှားပါ။',
      keywords: ['pdf လော့ခ်ဖွင့်', 'unlock pdf', 'pdf စကားဝှက်ဖယ်', 'remove pdf password'],
    },
    'protect-pdf': {
      name: 'PDF စကားဝှက်ထည့်',
      summary: 'AES-256 ကုဒ်ဝှက်ခြင်းဖြင့် PDF ကို စကားဝှက်ခံ၍ လော့ခ်ချပါ။',
      keywords: ['pdf စကားဝှက်ခံ', 'protect pdf', 'pdf လော့ခ်ချ', 'pdf encrypt', 'pdf password'],
    },
    'compress-pdf': {
      name: 'PDF ချုံ့',
      summary: 'PDF ကို သေးအောင်လုပ်ပါ။ အရည်အသွေးမလျှော့ဘဲ၊ ဓာတ်ပုံပိုချုံ့၍ သို့မဟုတ် သတ်မှတ်အရွယ်အထိ ချုံ့နိုင်သည်။',
      keywords: ['pdf ချုံ့', 'compress pdf', 'pdf အရွယ်လျှော့', 'pdf သေးအောင်လုပ်', 'reduce pdf size'],
    },
    'compress-pdf-to-1mb': {
      name: 'PDF ကို 1 MB သို့ ချုံ့',
      summary: 'ဖောင်များနှင့် အပ်လုဒ်လုပ်ရန် PDF ကို 1 MB အောက်ရောက်သည်အထိ ချုံ့ပါ။',
      keywords: ['pdf 1mb အောက်', 'compress pdf to 1mb', 'pdf 1 mb ချုံ့', 'reduce pdf 1mb'],
    },
    'compress-pdf-to-200kb': {
      name: 'PDF ကို 200 KB သို့ ချုံ့',
      summary: 'တင်းကျပ်သော အပ်လုဒ်ကန့်သတ်ချက်အတွက် PDF ကို 200 KB အောက်ရောက်သည်အထိ ချုံ့ပါ။',
      keywords: ['pdf 200kb အောက်', 'compress pdf to 200kb', 'pdf 200 kb ချုံ့', 'reduce pdf 200kb'],
    },
    'pdf-to-text': {
      name: 'PDF မှ စာသား',
      summary: 'PDF ထဲရှိ ရွေးကူးနိုင်သော စာသားကို စာမျက်နှာအလိုက် ကူးယူပါ။',
      keywords: ['pdf to text', 'pdf စာသားထုတ်', 'pdf to txt', 'pdf စာသားကူး'],
    },
    'sign-pdf': {
      name: 'PDF လက်မှတ်ထိုး',
      summary: 'လက်မှတ်ကို ရေးဆွဲ သို့မဟုတ် အပ်လုဒ်လုပ်၍ PDF စာမျက်နှာပေါ် ထားပါ။',
      keywords: ['pdf လက်မှတ်ထိုး', 'sign pdf', 'pdf လက်မှတ်', 'esign pdf', 'pdf ကို လက်မှတ်ထည့်'],
    },
    'edit-pdf-metadata': {
      name: 'PDF မက်တာဒေတာ ပြင်',
      summary: 'PDF ၏ ခေါင်းစဉ်၊ ရေးသူနှင့် အကြောင်းအရာကို ကြည့်၍ ပြောင်းပါ။',
      keywords: ['pdf metadata', 'pdf ရေးသူ ပြင်', 'pdf ခေါင်းစဉ်ပြင်', 'pdf properties'],
    },
    'remove-pdf-metadata': {
      name: 'PDF မက်တာဒေတာ ဖယ်',
      summary: 'မျှဝေမီ PDF ထဲမှ ရေးသူ၊ ဆော့ဖ်ဝဲနှင့် ရက်စွဲများကို ရှင်းလင်းပါ။',
      keywords: ['pdf metadata ဖယ်', 'remove pdf metadata', 'pdf ကိုယ်ရေးအချက်အလက်ဖျက်', 'clean pdf metadata'],
    },
    'pdf-page-counter': {
      name: 'PDF စာမျက်နှာ ရေတွက်',
      summary: 'PDF ၏ စာမျက်နှာအရေအတွက်နှင့် စာမျက်နှာအရွယ်အစားကို ကြည့်ပါ။',
      keywords: ['pdf စာမျက်နှာ ဘယ်နှစ်မျက်နှာ', 'pdf page count', 'pdf စာမျက်နှာ အရေအတွက်', 'pdf info'],
    },
    'pdf-to-word': {
      name: 'PDF မှ Word',
      summary: 'PDF ကို ပြင်ဆင်နိုင်သော Word စာရွက်စာတမ်း (စာသားနှင့် အခြေခံပုံစံ) ပြောင်းပါ။',
      keywords: ['pdf to word', 'pdf word ပြောင်း', 'pdf to docx', 'pdf ကို word ပြောင်း'],
    },
    'word-to-pdf': {
      name: 'Word မှ PDF',
      summary: 'Word စာရွက်စာတမ်းကို ခေါင်းစဉ်၊ စာရင်း၊ ဇယားနှင့် ပုံများပါ PDF ပြောင်းပါ။',
      keywords: ['word to pdf', 'word pdf ပြောင်း', 'docx to pdf', 'doc to pdf', 'word ကို pdf လုပ်'],
    },
    'document-scanner': {
      name: 'စာရွက်စာတမ်း စကင်န်',
      summary: 'ကင်မရာဖြင့် စာရွက်ကို စကင်န်ဖတ်ပါ။ စာမျက်နှာများကို ဖြောင့်ပြီး သန့်ရှင်းအောင်လုပ်ကာ PDF တစ်ခုတည်း သိမ်းပါ။',
      keywords: ['စာရွက် စကင်န်', 'scan document', 'scan to pdf', 'ဖုန်းဖြင့် စကင်န်', 'ပြေစာ စကင်န်'],
    },
    'ocr-pdf': {
      name: 'PDF OCR',
      summary: 'စကင်န်ဖတ်ထားသော PDF ကို ရှာဖွေ၍ ကူးယူနိုင်စေပါ။ သင့်စက်ပေါ်တွင် ဘာသာစကား 17 မျိုး ဖတ်နိုင်သည်။',
      keywords: ['pdf ocr', 'ocr', 'စကင်န် pdf စာသားထုတ်', 'searchable pdf', 'ပုံမှ စာသား', 'scan to text'],
    },
    'pdf-editor': {
      name: 'PDF တည်းဖြတ်',
      summary: 'PDF ထဲက စာသားများကို တည်းဖြတ်ပါ၊ အမှတ်အသား၊ လက်မှတ်ထိုး၊ ကိုယ်ရေးအချက်အလက် ပိတ်ကွယ်ပြီး စာမျက်နှာများ အစီအစဉ်ပြောင်းပါ။',
      keywords: ['pdf တည်းဖြတ်', 'edit pdf', 'pdf စာပြင်', 'pdf စာသားထည့်', 'pdf ပြင်', 'redact pdf'],
    },
    'crop-pdf': {
      name: 'PDF အနားဖြတ်',
      summary: 'PDF စာမျက်နှာများ၏ အနားသတ်များကို ဖြတ်တောက်ပါ။',
      keywords: ['crop pdf', 'pdf အနားသတ်ဖြတ်', 'pdf အရွယ်ညှိ'],
    },
    'redact-pdf': {
      name: 'PDF ပိတ်ကွယ်',
      summary: 'PDF ထဲရှိ ကိုယ်ရေးကိုယ်တာ စာသားနှင့် နေရာများကို အပြီးအပိုင် အမည်းချပါ။',
      keywords: ['redact pdf', 'pdf စာသားဖုံး', 'pdf အမည်းချ', 'pdf ကိုယ်ရေးအချက်ဖျောက်'],
    },
    'compare-pdfs': {
      name: 'PDF နှိုင်းယှဉ်',
      summary: 'PDF နှစ်မျိုးကြား စာလုံးနှင့် စာမျက်နှာ ပြောင်းလဲမှုများကို ရှာဖွေပါ။',
      keywords: ['compare pdf', 'pdf နှိုင်းယှဉ်', 'pdf ကွာခြားချက်', 'pdf diff'],
    },
    // Image
    'image-converter': {
      name: 'ပုံဖိုင်ပြောင်း',
      summary: 'JPG၊ PNG၊ WebP၊ AVIF၊ BMP နှင့် ICO အချင်းချင်း ပြောင်းပါ။ ဘာမှ အပ်လုဒ်မလုပ်ပါ။',
      keywords: ['ပုံပြောင်း', 'image converter', 'ဓာတ်ပုံ ဖော်မတ်ပြောင်း', 'convert image', 'jpg png webp'],
    },
    'heic-to-jpg': {
      name: 'HEIC မှ JPG',
      summary: 'iPhone HEIC ဓာတ်ပုံများကို ဘယ်နေရာမှာမဆို ဖွင့်နိုင်သော JPG ပြောင်းပါ။',
      keywords: ['heic to jpg', 'heic jpg ပြောင်း', 'iphone ဓာတ်ပုံ', 'heic to jpeg', 'heif'],
    },
    'heic-to-png': {
      name: 'HEIC မှ PNG',
      summary: 'iPhone HEIC ဓာတ်ပုံများကို အရည်အသွေးမလျှော့ဘဲ PNG ပြောင်းပါ။',
      keywords: ['heic to png', 'heic png ပြောင်း', 'heif to png', 'iphone ဓာတ်ပုံ'],
    },
    'png-to-jpg': {
      name: 'PNG မှ JPG',
      summary: 'PNG ကို ပိုသေးသော JPG ပြောင်းပါ။ ပွင့်လင်းမြင်သာနေရာများအတွက် နောက်ခံအရောင် ထည့်နိုင်သည်။',
      keywords: ['png to jpg', 'png jpg ပြောင်း', 'png to jpeg', 'png ကို jpg လုပ်'],
    },
    'jpg-to-png': {
      name: 'JPG မှ PNG',
      summary: 'JPG ဓာတ်ပုံများကို အရည်အသွေးမလျှော့ဘဲ PNG ပြောင်းပါ။',
      keywords: ['jpg to png', 'jpg png ပြောင်း', 'jpeg to png', 'jpg ကို png လုပ်'],
    },
    'webp-to-jpg': {
      name: 'WebP မှ JPG',
      summary: 'WebP ပုံများကို အက်ပ်တိုင်းတွင် သုံးနိုင်သော JPG ပြောင်းပါ။',
      keywords: ['webp to jpg', 'webp jpg ပြောင်း', 'webp to jpeg', 'webp ကို jpg လုပ်'],
    },
    'webp-to-png': {
      name: 'WebP မှ PNG',
      summary: 'WebP ပုံများကို ပွင့်လင်းမြင်သာမှု မပျက်ဘဲ PNG ပြောင်းပါ။',
      keywords: ['webp to png', 'webp png ပြောင်း', 'webp ကို png လုပ်'],
    },
    'png-to-webp': {
      name: 'PNG မှ WebP',
      summary: 'PNG ဖိုင်များကို ပွင့်လင်းမြင်သာမှုမပျက်ဘဲ WebP ဖြင့် များစွာ သေးအောင်လုပ်ပါ။',
      keywords: ['png to webp', 'png webp ပြောင်း', 'png ချုံ့', 'png ကို webp လုပ်'],
    },
    'jpg-to-webp': {
      name: 'JPG မှ WebP',
      summary: 'JPG ဓာတ်ပုံများကို ပိုသေးသော WebP ဖိုင် ပြောင်းပါ။',
      keywords: ['jpg to webp', 'jpg webp ပြောင်း', 'jpeg to webp', 'jpg ကို webp လုပ်'],
    },
    'avif-to-jpg': {
      name: 'AVIF မှ JPG',
      summary: 'AVIF ပုံများကို နေရာတိုင်းတွင် ဖွင့်နိုင်သော JPG ပြောင်းပါ။',
      keywords: ['avif to jpg', 'avif jpg ပြောင်း', 'avif to jpeg', 'avif ကို jpg လုပ်'],
    },
    'avif-to-png': {
      name: 'AVIF မှ PNG',
      summary: 'AVIF ပုံများကို PNG ပြောင်းပါ။',
      keywords: ['avif to png', 'avif png ပြောင်း', 'avif ကို png လုပ်'],
    },
    'jpg-to-avif': {
      name: 'JPG မှ AVIF',
      summary: 'ဝက်ဘ်ပုံဖော်မတ်အသေးဆုံး AVIF ဖြင့် ဓာတ်ပုံများကို ချုံ့ပါ။',
      keywords: ['jpg to avif', 'png to avif', 'avif ပြောင်း', 'convert to avif'],
    },
    'gif-to-png': {
      name: 'GIF မှ PNG',
      summary: 'GIF ၏ ပထမဆုံးဖရိမ်ကို PNG အဖြစ် သိမ်းပါ။',
      keywords: ['gif to png', 'gif png ပြောင်း', 'gif to jpg', 'gif ဖရိမ်'],
    },
    'bmp-to-png': {
      name: 'BMP မှ PNG',
      summary: 'ဟောင်းသော BMP ပုံများကို ဖိုင်သေးသော PNG ပြောင်းပါ။',
      keywords: ['bmp to png', 'bmp png ပြောင်း', 'bmp to jpg', 'bitmap'],
    },
    'image-to-bmp': {
      name: 'ပုံမှ BMP',
      summary: 'မည်သည့်ပုံမဆို 24-bit BMP ဖိုင်အဖြစ် ပြောင်းပါ။',
      keywords: ['png to bmp', 'jpg to bmp', 'bmp ပြောင်း', 'ပုံ bmp ပြောင်း'],
    },
    'image-to-ico': {
      name: 'ပုံမှ ICO',
      summary: 'မည်သည့်ပုံမှမဆို Windows သို့မဟုတ် ဘရောက်ဇာ အိုင်ကွန် (ICO) ပြုလုပ်ပါ။',
      keywords: ['png to ico', 'jpg to ico', 'ico ပြောင်း', 'icon ပြုလုပ်', 'အိုင်ကွန်ပြောင်း'],
    },
    'compress-image': {
      name: 'ပုံချုံ့',
      summary: 'JPG၊ PNG၊ WebP နှင့် AVIF ဖိုင်များကို ချုံ့ပြီး မချုံ့မီ၊ ချုံ့ပြီးအရွယ်ကို ကြည့်ပါ။',
      keywords: ['ပုံချုံ့', 'compress image', 'ဓာတ်ပုံ ချုံ့', 'image compressor', 'ပုံအရွယ်လျှော့'],
    },
    'batch-compress-images': {
      name: 'ပုံများ တပြိုင်နက်ချုံ့',
      summary: 'ဓာတ်ပုံများစွာကို တစ်ပြိုင်နက် ချုံ့ပြီး ZIP အဖြစ် အတူ ဒေါင်းလုဒ်လုပ်ပါ။',
      keywords: ['ပုံအများကြီး ချုံ့', 'bulk image compressor', 'compress multiple images', 'ဓာတ်ပုံ အစုလိုက်ချုံ့'],
    },
    'compress-jpg': {
      name: 'JPG ချုံ့',
      summary: 'MozJPEG ဖြင့် JPG ဓာတ်ပုံများကို ပြတ်သားမှုမပျက်ဘဲ ပိုသေးအောင်လုပ်ပါ။',
      keywords: ['jpg ချုံ့', 'compress jpg', 'compress jpeg', 'jpg အရွယ်လျှော့'],
    },
    'compress-png': {
      name: 'PNG ချုံ့',
      summary: 'အရည်အသွေးမလျှော့သော PNG အကောင်းဆုံးပြုလုပ်ခြင်း။ ဖိုင်ပိုသေးပြီး ပစ်ဆယ်လ်အတူတူပင်။',
      keywords: ['png ချုံ့', 'compress png', 'png အရွယ်လျှော့', 'optimize png'],
    },
    'compress-webp': {
      name: 'WebP ချုံ့',
      summary: 'WebP ပုံများကို ချုံ့ပြီး အရွယ်အစားကို နှိုင်းယှဉ်ပါ။',
      keywords: ['webp ချုံ့', 'compress webp', 'webp အရွယ်လျှော့'],
    },
    'compress-image-to-100kb': {
      name: 'ပုံကို 100 KB သို့ ချုံ့',
      summary: 'ပုံကို 100 KB အောက်ရောက်အောင် ဆန့်သမျှ အကောင်းဆုံးအရည်အသွေးဖြင့် ချုံ့ပါ။',
      keywords: ['ပုံ 100kb အောက်', 'compress image to 100kb', 'ပုံ 100 kb ချုံ့', 'reduce image 100kb'],
    },
    'compress-image-to-200kb': {
      name: 'ပုံကို 200 KB သို့ ချုံ့',
      summary: 'ပုံကို 200 KB အောက်ရောက်အောင် ဆန့်သမျှ အကောင်းဆုံးအရည်အသွေးဖြင့် ချုံ့ပါ။',
      keywords: ['ပုံ 200kb အောက်', 'compress image to 200kb', 'ပုံ 200 kb ချုံ့', 'reduce image 200kb'],
    },
    'resize-image': {
      name: 'ပုံအရွယ်ညှိ',
      summary: 'ဓာတ်ပုံများကို ပစ်ဆယ်လ်၊ ရာခိုင်နှုန်း သို့မဟုတ် ကြိုတင်သတ်မှတ်ချက်ဖြင့် တစ်ပုံ သို့မဟုတ် အများအပြား အရွယ်ညှိပါ။',
      keywords: ['ပုံအရွယ်ညှိ', 'resize image', 'ပုံအရွယ်ပြောင်း', 'image resizer', 'ဓာတ်ပုံ အရွယ်အစား'],
    },
    'batch-resize-images': {
      name: 'ပုံများ တပြိုင်နက်အရွယ်ညှိ',
      summary: 'ဓာတ်ပုံများစွာကို တစ်ပြိုင်နက် အရွယ်အစားတူညှိပြီး ZIP အဖြစ် ဒေါင်းလုဒ်လုပ်ပါ။',
      keywords: ['ပုံအများကြီး အရွယ်ညှိ', 'bulk resize', 'resize multiple images', 'batch image resizer'],
    },
    'watermark-image': {
      name: 'ပုံ Watermark ထည့်',
      summary: 'ဓာတ်ပုံများတွင် စာသား သို့မဟုတ် လိုဂိုကို ထောင့်တွင် သို့မဟုတ် ထပ်ခါထပ်ခါ ထင်ရှားမှုညှိ၍ ထည့်ပါ။',
      keywords: ['ဓာတ်ပုံ ဝါတာမတ်ထည့်', 'watermark image', 'ပုံ လိုဂိုထည့်', 'ပုံ စာသားထည့်', 'add watermark'],
    },
    'social-image-resizer': {
      name: 'လူမှုကွန်ရက်ပုံ အရွယ်ညှိ',
      summary: 'Instagram၊ Story၊ YouTube၊ X နှင့် LinkedIn အရွယ်အစားများသို့ တစ်ချက်နှိပ်ဖြင့် ညှိပါ။',
      keywords: [
        'instagram ပုံအရွယ်',
        'youtube thumbnail အရွယ်',
        'story size',
        'og image size',
        'social media image resizer',
      ],
    },
    'crop-image': {
      name: 'ပုံဖြတ်',
      summary: 'ပုံကို နှစ်သက်ရာနေရာ သို့မဟုတ် 1:1၊ 4:5၊ 16:9 ကဲ့သို့ အချိုးဖြင့် ဖြတ်ပါ။',
      keywords: ['ပုံဖြတ်', 'crop image', 'ဓာတ်ပုံဖြတ်', 'image cropper', 'crop photo'],
    },
    'passport-photo-maker': {
      name: 'ပတ်စ်ပို့ပုံ ပြုလုပ်',
      summary: 'ဓာတ်ပုံကို ပတ်စ်ပို့နှင့် ဗီဇာအရွယ်အစားအတိုင်း ဖြတ်ပြီး ပုံနှိပ်ရန် အဆင်သင့်ပြုလုပ်ပါ။',
      keywords: ['ပတ်စ်ပို့ပုံ', 'passport photo', 'ပတ်စ်ပို့ဓာတ်ပုံ အရွယ်', 'ဗီဇာပုံ', 'id photo'],
    },
    'rotate-image': {
      name: 'ပုံလှည့်',
      summary: 'ပုံကို 90 ဒီဂရီ သို့မဟုတ် နှစ်သက်ရာထောင့်ဖြင့် လှည့်ပါ။',
      keywords: ['ပုံလှည့်', 'rotate image', 'ဓာတ်ပုံလှည့်', 'rotate photo'],
    },
    'flip-image': {
      name: 'ပုံလှန်',
      summary: 'ပုံကို ဘယ်ညာ သို့မဟုတ် အပေါ်အောက် မှန်ပြောင်းပါ။',
      keywords: ['ပုံလှန်', 'flip image', 'ပုံ မှန်လှန်', 'mirror image', 'flip photo'],
    },
    'exif-remover': {
      name: 'EXIF ဖယ်ရှား',
      summary: 'ဓာတ်ပုံများမှ တည်နေရာ၊ ကင်မရာနှင့် အခြားဖုံးကွယ်ထားသော အချက်အလက်များကို ပြန်မသိမ်းဘဲ ဖယ်ရှားပါ။',
      keywords: ['exif ဖယ်', 'remove exif', 'ဓာတ်ပုံ metadata ဖျက်', 'gps ဖယ်', 'remove metadata'],
    },
    'exif-viewer': {
      name: 'EXIF ကြည့်',
      summary: 'ဓာတ်ပုံထဲ ဖုံးကွယ်ထားသော ကင်မရာ၊ ရက်စွဲ၊ ဆက်တင်များနှင့် GPS တည်နေရာကို ကြည့်ပါ။',
      keywords: ['exif ကြည့်', 'exif viewer', 'ဓာတ်ပုံ metadata', 'ဓာတ်ပုံ တည်နေရာ', 'exif data'],
    },
    'svg-to-png': {
      name: 'SVG မှ PNG',
      summary: 'SVG ကို နှစ်သက်ရာအရွယ်ဖြင့် ပွင့်လင်းမြင်သာမှုပါ PNG ပြောင်းပါ။',
      keywords: ['svg to png', 'svg png ပြောင်း', 'svg ပြောင်း', 'svg to image'],
    },
    'svg-to-jpg': {
      name: 'SVG မှ JPG',
      summary: 'SVG ကို နှစ်သက်ရာအရွယ်ဖြင့် JPG ပြောင်းပါ။',
      keywords: ['svg to jpg', 'svg jpg ပြောင်း', 'svg to jpeg'],
    },
    'favicon-generator': {
      name: 'Favicon ပြုလုပ်',
      summary: 'ပုံတစ်ပုံမှ ICO၊ PNG၊ manifest နှင့် HTML ပါ favicon အစုံအလင် ပြုလုပ်ပါ။',
      keywords: ['favicon ပြုလုပ်', 'favicon generator', 'png to favicon', 'favicon.ico', 'apple touch icon'],
    },
    'remove-background': {
      name: 'နောက်ခံဖယ်',
      summary: 'သင့်စက်ပေါ်ရှိ AI ဖြင့် ဓာတ်ပုံနောက်ခံကို ဖယ်ပါ။ ပွင့်လင်းမြင်သာသော PNG၊ အရောင်အသစ် သို့မဟုတ် မှုန်ဝါးနောက်ခံ ရနိုင်သည်။',
      keywords: [
        'နောက်ခံဖယ်',
        'remove background',
        'remove bg',
        'နောက်ခံ ဖျက်',
        'background remover',
        'ဓာတ်ပုံ နောက်ခံ ပြောင်း',
      ],
    },
    'image-to-text': {
      name: 'ပုံမှ စာသား (OCR)',
      summary: 'ဓာတ်ပုံနှင့် စကရင်ရှော့များထဲက စာသားကို သင့်စက်ပေါ်တွင် ဘာသာစကား 17 မျိုးဖြင့် ကူးယူပါ။',
      keywords: ['ပုံမှ စာသား', 'image to text', 'ocr', 'ဓာတ်ပုံမှ စာသားထုတ်', 'မြန်မာ ocr', 'screenshot to text'],
    },
    'image-upscaler': {
      name: 'AI ပုံချဲ့',
      summary: 'AI ဖြင့် ပုံများကို 2 ဆ သို့မဟုတ် 4 ဆ ချဲ့ပါ။ သင့်စက်ပေါ်တွင် လုပ်ဆောင်သည်။',
      keywords: ['ပုံကြည်လင်အောင်လုပ်', 'image upscaler', 'ai upscale', 'ဓာတ်ပုံ ချဲ့', 'enhance photo'],
    },
    // Video & Audio
    'video-converter': {
      name: 'ဗီဒီယိုပြောင်း',
      summary: 'ဗီဒီယိုကို ဘရောက်ဇာထဲမှာပင် MP4၊ WebM၊ MOV သို့မဟုတ် MKV ပြောင်းပါ။ ဘာမှ အပ်လုဒ်မလုပ်ပါ။',
      keywords: ['ဗီဒီယိုပြောင်း', 'video converter', 'ဗီဒီယို ဖော်မတ်ပြောင်း', 'convert video', 'mp4 webm mov'],
    },
    'mov-to-mp4': {
      name: 'MOV မှ MP4',
      summary: 'iPhone နှင့် QuickTime MOV ဗီဒီယိုများကို နေရာတိုင်းတွင် ဖွင့်နိုင်သော MP4 ပြောင်းပါ။',
      keywords: ['mov to mp4', 'mov mp4 ပြောင်း', 'iphone ဗီဒီယို mp4', 'quicktime to mp4'],
    },
    'mp4-to-webm': {
      name: 'MP4 မှ WebM',
      summary: 'MP4 ကို ဝက်ဘ်ဆိုက်များအတွက် ဖိုင်သေးသော ဗီဒီယိုဖော်မတ် WebM ပြောင်းပါ။',
      keywords: ['mp4 to webm', 'mp4 webm ပြောင်း', 'webm converter'],
    },
    'webm-to-mp4': {
      name: 'WebM မှ MP4',
      summary: 'WebM ဗီဒီယိုနှင့် ဖန်သားပြင်ရိုက်ကူးမှုများကို မည်သည့်ပလေယာတွင်မဆို ဖွင့်နိုင်သော MP4 ပြောင်းပါ။',
      keywords: ['webm to mp4', 'webm mp4 ပြောင်း', 'webm converter'],
    },
    'mkv-to-mp4': {
      name: 'MKV မှ MP4',
      summary: 'MKV ဗီဒီယိုများကို ဖုန်းနှင့် တီဗီတွင် ဖွင့်နိုင်ရန် MP4 ပြောင်းပါ။',
      keywords: ['mkv to mp4', 'mkv mp4 ပြောင်း', 'matroska to mp4'],
    },
    'mute-video': {
      name: 'ဗီဒီယို အသံပိတ်',
      summary: 'ဗီဒီယိုထဲမှ အသံကို ဖယ်ပြီး ပုံကို မပြောင်းလဲဘဲ ထားပါ။',
      keywords: ['ဗီဒီယို အသံဖယ်', 'mute video', 'remove audio from video', 'ဗီဒီယို အသံပိတ်'],
    },
    'extract-audio': {
      name: 'ဗီဒီယိုမှ အသံထုတ်',
      summary: 'ဗီဒီယိုအသံကို M4A၊ WAV သို့မဟုတ် OGG အဖြစ် သိမ်းပါ။',
      keywords: ['ဗီဒီယိုမှ အသံထုတ်', 'extract audio', 'video to audio', 'mp4 to mp3', 'ဗီဒီယို အသံပြောင်း'],
    },
    'mp4-to-wav': {
      name: 'MP4 မှ WAV',
      summary: 'MP4 ဗီဒီယိုအသံကို မချုံ့ထားသော WAV ဖိုင်အဖြစ် သိမ်းပါ။',
      keywords: ['mp4 to wav', 'mp4 wav ပြောင်း', 'video to wav', 'mov to wav'],
    },
    'audio-converter': {
      name: 'အသံဖိုင်ပြောင်း',
      summary: 'အသံကို M4A၊ WAV၊ OGG နှင့် WebM အသံဖော်မတ်များအချင်းချင်း ပြောင်းပါ။',
      keywords: ['အသံဖိုင်ပြောင်း', 'audio converter', 'convert audio', 'wav converter', 'အသံ ဖော်မတ်ပြောင်း'],
    },
    'm4a-to-wav': {
      name: 'M4A မှ WAV',
      summary: 'M4A နှင့် AAC အသံကို တည်းဖြတ်ရန် WAV ပြောင်းပါ။',
      keywords: ['m4a to wav', 'm4a wav ပြောင်း', 'aac to wav'],
    },
    'wav-to-m4a': {
      name: 'WAV မှ M4A',
      summary: 'WAV အသံသွင်းချက်များကို ဖိုင်သေးသော M4A ဖြစ်အောင် ချုံ့ပါ။',
      keywords: ['wav to m4a', 'wav m4a ပြောင်း', 'wav ချုံ့', 'wav to aac'],
    },
    'rotate-video': {
      name: 'ဗီဒီယိုလှည့်',
      summary: 'ဗီဒီယိုကို ဘရောက်ဇာထဲမှာပင် 90၊ 180 သို့မဟုတ် 270 ဒီဂရီ လှည့်ပါ၊ လှန်ပါ။',
      keywords: ['ဗီဒီယိုလှည့်', 'rotate video', 'ဗီဒီယို ဘေးစောင်းပြင်', 'flip video', 'rotate mp4'],
    },
    'crop-video': {
      name: 'ဗီဒီယိုဘောင်ဖြတ်',
      summary: 'လူမှုကွန်ရက်ပို့စ်များအတွက် ဗီဒီယိုကို ထောင့်မှန်စတုရန်း၊ ဒေါင်လိုက် 9:16၊ 16:9 သို့မဟုတ် 4:5 ဖြတ်ပါ။',
      keywords: ['ဗီဒီယိုဘောင်ဖြတ်', 'crop video', 'video cropper', 'ဗီဒီယို 9:16', 'instagram ဗီဒီယို'],
    },
    'resize-video': {
      name: 'ဗီဒီယိုအရွယ်ညှိ',
      summary: 'ဖိုင်သေးစေရန် ဗီဒီယိုကို 1080p၊ 720p သို့မဟုတ် 480p သို့ လျှော့ပါ။',
      keywords: ['ဗီဒီယိုအရွယ်ညှိ', 'resize video', 'video resolution ပြောင်း', '720p', '1080p'],
    },
    'change-video-speed': {
      name: 'ဗီဒီယိုအမြန်နှုန်းပြောင်း',
      summary: 'ဗီဒီယိုကို တစ်ဝက်နှုန်းမှ 4 ဆအထိ မြန်စေ၊ နှေးစေပါ။',
      keywords: ['ဗီဒီယို မြန်စေ', 'video speed', 'ဗီဒီယို နှေးစေ', 'slow motion', 'speed up video'],
    },
    'normalize-audio': {
      name: 'အသံ ညီမျှစေ',
      summary: 'အသံ သို့မဟုတ် ဗီဒီယိုအသံထွက်ကို ညီမျှစေပြီး အမြင့်ဆုံးအဆင့်ကို အပြည့်အဝအောက်သို့ ညှိပါ။',
      keywords: ['audio normalize', 'အသံ ညီမျှစေ', 'အသံ ကျယ်စေ', 'loudness'],
    },
    'change-audio-volume': {
      name: 'အသံအတိုးအကျယ်ပြောင်း',
      summary: 'အသံ သို့မဟုတ် ဗီဒီယိုကို တိတ်ဆိတ်မှ 300% အထိ ကျယ်စေ၊ ငယ်စေပါ။',
      keywords: ['အသံ ကျယ်စေ', 'volume booster', 'ဗီဒီယို အသံတိုး', 'အသံ လျှော့', 'audio volume'],
    },
    'stereo-to-mono': {
      name: 'Stereo မှ Mono',
      summary: 'စတီရီယိုအသံကို ချန်နယ်တစ်ခုတည်း ပေါင်းပါ။',
      keywords: ['stereo to mono', 'mono ပြောင်း', 'အသံ ချန်နယ်ပေါင်း', 'mono audio'],
    },
    'compress-video': {
      name: 'ဗီဒီယိုချုံ့',
      summary: 'အရည်အသွေးကြိုတင်သတ်မှတ်ချက်ဖြင့် ဗီဒီယိုကို ဘရောက်ဇာထဲမှာပင် များစွာ သေးအောင်လုပ်ပါ။',
      keywords: ['ဗီဒီယိုချုံ့', 'compress video', 'video compressor', 'ဗီဒီယို အရွယ်လျှော့', 'ဗီဒီယို သေးအောင်လုပ်'],
    },
    'compress-video-to-size': {
      name: 'ဗီဒီယိုကို သတ်မှတ်အရွယ်သို့ ချုံ့',
      summary: '25 MB ကဲ့သို့ ဖိုင်အရွယ်ရွေးပါ။ ဗီဒီယိုကို အဲဒီအောက်ရောက်အောင် ချုံ့ပေးမည်။',
      keywords: ['ဗီဒီယို mb ချုံ့', 'video to exact size', 'compress video to size', 'target size video'],
    },
    'compress-video-to-10mb': {
      name: 'ဗီဒီယိုကို 10 MB သို့ ချုံ့',
      summary: 'ချက်တင်နှင့် ဖိုရမ်များတွင် ပို့နိုင်ရန် ဗီဒီယိုကို 10 MB အောက်ရောက်အောင် ချုံ့ပါ။',
      keywords: ['ဗီဒီယို 10mb အောက်', 'compress video to 10mb', 'discord ဗီဒီယို', 'ဗီဒီယို 10 mb ချုံ့'],
    },
    'compress-video-to-25mb': {
      name: 'ဗီဒီယိုကို 25 MB သို့ ချုံ့',
      summary: 'အီးမေးလ်ဖြင့် ပို့နိုင်ရန် ဗီဒီယိုကို 25 MB အောက်ရောက်အောင် ချုံ့ပါ။',
      keywords: ['ဗီဒီယို 25mb အောက်', 'compress video to 25mb', 'gmail ဗီဒီယို', 'ဗီဒီယို 25 mb ချုံ့'],
    },
    'trim-video': {
      name: 'ဗီဒီယိုဖြတ်တောက်',
      summary: 'ဗီဒီယိုအစနှင့်အဆုံးကို ဖြတ်ပါ။ ဖြစ်နိုင်လျှင် အရည်အသွေး မကျပါ။',
      keywords: ['ဗီဒီယိုဖြတ်', 'video cutter', 'trim video', 'cut video', 'ဗီဒီယို အပိုင်းဖြတ်'],
    },
    'video-to-gif': {
      name: 'ဗီဒီယိုမှ GIF',
      summary: 'ဗီဒီယိုအပိုင်းတစ်ခုကို လှုပ်ရှားနေသော GIF ပြောင်းပါ။ အစ၊ အရှည်၊ အမြန်နှုန်းနှင့် အရွယ်အစား ရွေးနိုင်သည်။',
      keywords: ['ဗီဒီယိုမှ gif', 'video to gif', 'gif ပြုလုပ်', 'gif maker', 'make gif'],
    },
    'mp4-to-gif': {
      name: 'MP4 မှ GIF',
      summary: 'MP4 ဗီဒီယိုကို ဘရောက်ဇာထဲမှာပင် လှုပ်ရှားနေသော GIF ပြောင်းပါ။',
      keywords: ['mp4 to gif', 'mp4 gif ပြောင်း', 'mp4 gif maker'],
    },
    'mov-to-gif': {
      name: 'MOV မှ GIF',
      summary: 'iPhone MOV ဗီဒီယိုအပိုင်းကို လှုပ်ရှားနေသော GIF ပြောင်းပါ။',
      keywords: ['mov to gif', 'mov gif ပြောင်း', 'iphone ဗီဒီယို gif'],
    },
    'webm-to-gif': {
      name: 'WebM မှ GIF',
      summary: 'WebM ဗီဒီယို သို့မဟုတ် ဖန်သားပြင်ရိုက်ကူးမှုကို လှုပ်ရှားနေသော GIF ပြောင်းပါ။',
      keywords: ['webm to gif', 'webm gif ပြောင်း', 'convert webm to gif'],
    },
    'video-to-images': {
      name: 'ဗီဒီယိုမှ ပုံများ',
      summary: 'ဗီဒီယိုမှ ဖရိမ်များကို PNG၊ JPG သို့မဟုတ် WebP အဖြစ် သိမ်းပါ။ တစ်ပုံ၊ အများအပြား သို့မဟုတ် စက္ကန့်အနည်းငယ်စီ တစ်ပုံ။',
      keywords: ['ဗီဒီယိုမှ ပုံထုတ်', 'video to images', 'extract frames', 'video to jpg', 'video to png'],
    },
    'audio-trimmer': {
      name: 'အသံဖြတ်တောက်',
      summary: 'အသံလှိုင်းပေါ်တွင် အသံကို ဖြတ်ပြီး Fade In၊ Fade Out ထည့်ပါ။ ဘာမှ အပ်လုဒ်မလုပ်ပါ။',
      keywords: ['အသံဖြတ်', 'audio cutter', 'mp3 cutter', 'ဖုန်းမြည်သံ ပြုလုပ်', 'trim audio'],
    },
    'audio-fade': {
      name: 'အသံ Fade In၊ Fade Out',
      summary: 'အစတွင် အသံကို ဖြည်းဖြည်းချင်းတက်စေပြီး အဆုံးတွင် ဖြည်းဖြည်းချင်းကျစေပါ။ အသံလှိုင်းကို ကြည့်၍ ညှိနိုင်သည်။',
      keywords: ['အသံ fade', 'audio fade', 'fade out audio', 'fade in music', 'အသံ ဖြည်းဖြည်းကျ'],
    },
    'speech-to-text': {
      name: 'အသံမှ စာသား',
      summary: 'သင်ခန်းစာ၊ အသံမှတ်စုနှင့် ဗီဒီယိုများကို အချိန်ပါသော စာသားပြောင်းပါ။ သင့်စက်ပေါ်တွင် လုပ်ဆောင်သည်။',
      keywords: [
        'အသံမှ စာသား',
        'speech to text',
        'audio to text',
        'မြန်မာ အသံမှ စာသား',
        'transcribe audio',
        'စာတန်းထိုး',
      ],
    },
    'voice-recorder': {
      name: 'အသံသွင်း',
      summary: 'မိုက်ခရိုဖုန်းဖြင့် သင့်အသံကို သွင်းပြီး ဒေါင်းလုဒ်လုပ်ပါ။ ဘာမှ အပ်လုဒ်မလုပ်ပါ။',
      keywords: ['အသံသွင်း', 'voice recorder', 'audio recorder', 'record audio', 'အသံ ဖမ်း'],
    },
    'screen-recorder': {
      name: 'ဖန်သားပြင်ရိုက်ကူး',
      summary: 'ဖန်သားပြင်၊ ဝင်းဒိုး သို့မဟုတ် တက်ဘ်ကို ရိုက်ကူးပါ။ လိုလျှင် အသံပါ ထည့်နိုင်သည်။',
      keywords: ['ဖန်သားပြင် ရိုက်ကူး', 'screen recorder', 'record screen', 'screen record', 'ဖန်သားပြင် ဗီဒီယို'],
    },
    'webcam-recorder': {
      name: 'ဝက်ဘ်ကမ် ရိုက်ကူး',
      summary: 'ကင်မရာနှင့် မိုက်ခရိုဖုန်းဖြင့် ဗီဒီယိုရိုက်ပြီး ဒေါင်းလုဒ်လုပ်ပါ။',
      keywords: ['ဝက်ဘ်ကမ် ရိုက်ကူး', 'webcam recorder', 'camera recorder', 'record webcam', 'ဗီဒီယို ရိုက်'],
    },
    // Convert & Archive
    'zip-files': {
      name: 'ZIP ပြုလုပ်',
      summary: 'ဖိုင်များနှင့် ဖိုလ်ဒါများကို ဘရောက်ဇာထဲမှာပင် ZIP ထဲ ထည့်ပါ။',
      keywords: ['zip ပြုလုပ်', 'zip files', 'create zip', 'ဖိုင်ချုံ့', 'zip folder'],
    },
    'unzip-files': {
      name: 'ZIP ဖြေ',
      summary: 'ZIP ကိုဖွင့်ပြီး ထဲမှာရှိသည်များကို ကြည့်ကာ လိုသောဖိုင်များကိုသာ သိမ်းပါ။',
      keywords: ['zip ဖြေ', 'unzip', 'extract zip', 'zip ဖွင့်', 'unzip online'],
    },
    'gzip-compress': {
      name: 'Gzip ချုံ့',
      summary: 'မည်သည့်ဖိုင်ကိုမဆို ဘရောက်ဇာ၏ gzip ဖြင့် .gz အဖြစ် ချုံ့ပါ။',
      keywords: ['gzip ချုံ့', 'gzip online', 'gz compress', 'create gz'],
    },
    'gunzip-file': {
      name: 'Gunzip (.gz ဖွင့်)',
      summary: '.gz ဖိုင်များကို ဘရောက်ဇာထဲမှာပင် ဖြေပါ။',
      keywords: ['gz ဖွင့်', 'gunzip', 'ungzip', 'open gz', 'gz extractor'],
    },
    // Writing
    'word-counter': {
      name: 'စကားလုံးရေတွက်',
      summary: 'ရိုက်နေစဉ် စကားလုံး၊ စာလုံး၊ စာကြောင်းနှင့် ဖတ်ချိန်ကို ရေတွက်ပါ။',
      keywords: ['စကားလုံးရေတွက်', 'word counter', 'word count', 'စာလုံးရေ', 'ဖတ်ချိန်'],
    },
    'character-counter': {
      name: 'စာလုံးရေတွက်',
      summary: 'နေရာလွတ်ပါ၊ မပါ စာလုံးရေကို ရေတွက်ပြီး ပလက်ဖောင်းကန့်သတ်ချက်ကို စစ်ပါ။',
      keywords: ['စာလုံးရေတွက်', 'character counter', 'character count', 'facebook စာလုံးကန့်သတ်', 'sms ရှည်လျား'],
    },
    'readability-score': {
      name: 'ဖတ်ရလွယ်ကူမှု အမှတ်',
      summary: 'သင့်စာသား၏ Flesch ဖတ်ရလွယ်မှု၊ အတန်းအဆင့်နှင့် passive voice အရိပ်အမြွက်များ။',
      keywords: ['readability score', 'flesch', 'flesch kincaid', 'grade level', 'ဖတ်ရလွယ်မှု'],
    },
    'keyword-density-checker': {
      name: 'Keyword Density စစ်',
      summary: 'သင့်စာသားတွင် အကြိမ်များစွာ ထပ်သော စကားလုံးနှင့် စကားစုများကို ကြည့်ပါ။',
      keywords: ['keyword density', 'keyword counter', 'word frequency', 'seo စကားလုံး', 'စကားလုံး အကြိမ်ရေ'],
    },
    'reading-time-calculator': {
      name: 'ဖတ်ချိန်တွက်',
      summary: 'သင့်စာသားကို တိတ်တဆိတ်ဖတ်ရန်နှင့် အသံထွက်ဖတ်ရန် ကြာချိန်။',
      keywords: ['ဖတ်ချိန်တွက်', 'reading time', 'speaking time', 'စကားပြောချိန်', 'read time calculator'],
    },
    'case-converter': {
      name: 'စာလုံးအကြီးအသေးပြောင်း',
      summary: 'UPPER၊ lower၊ Title၊ Sentence၊ camelCase၊ snake_case စသည်တို့ကို တစ်နေရာတည်းတွင် ပြောင်းပါ။',
      keywords: ['case converter', 'စာလုံးကြီးသေးပြောင်း', 'uppercase lowercase', 'capitalize', 'text case'],
    },
    'uppercase-converter': {
      name: 'စာလုံးကြီးပြောင်း',
      summary: 'မည်သည့်စာသားကိုမဆို စာလုံးအကြီးအားလုံး ပြောင်းပါ။',
      keywords: ['uppercase', 'စာလုံးကြီးပြောင်း', 'to uppercase', 'all caps'],
    },
    'lowercase-converter': {
      name: 'စာလုံးသေးပြောင်း',
      summary: 'မည်သည့်စာသားကိုမဆို စာလုံးအသေးအားလုံး ပြောင်းပါ။',
      keywords: ['lowercase', 'စာလုံးသေးပြောင်း', 'to lowercase', 'small letters'],
    },
    'title-case-converter': {
      name: 'Title Case ပြောင်း',
      summary: 'စတိုင်လမ်းညွှန်များ မျှော်လင့်သည့်အတိုင်း ခေါင်းစဉ်ကို စာလုံးအကြီးဖြင့် စပါ။',
      keywords: ['title case', 'headline case', 'capitalize title', 'ခေါင်းစဉ် စာလုံးကြီး'],
    },
    'sentence-case-converter': {
      name: 'Sentence Case ပြောင်း',
      summary: 'စာကြောင်းတစ်ကြောင်းစီ၏ ပထမစာလုံးသာ စာလုံးကြီးဖြစ်အောင် ပြင်ပါ။',
      keywords: ['sentence case', 'fix caps lock', 'capitalize sentences', 'စာကြောင်း စာလုံးကြီး'],
    },
    'camel-case-converter': {
      name: 'camelCase ပြောင်း',
      summary: 'စကားလုံး သို့မဟုတ် အမည်များကို camelCase ပြောင်းပါ။',
      keywords: ['camelcase', 'camel case', 'pascal case', 'variable name'],
    },
    'snake-case-converter': {
      name: 'snake_case ပြောင်း',
      summary: 'စကားလုံး သို့မဟုတ် အမည်များကို snake_case သို့မဟုတ် CONSTANT_CASE ပြောင်းပါ။',
      keywords: ['snake_case', 'snake case', 'underscore', 'constant case'],
    },
    'kebab-case-converter': {
      name: 'kebab-case ပြောင်း',
      summary: 'စကားလုံး သို့မဟုတ် အမည်များကို kebab-case ပြောင်းပါ။',
      keywords: ['kebab-case', 'kebab case', 'dash case', 'hyphen case'],
    },
    'text-diff-checker': {
      name: 'စာသား ကွာခြားချက်စစ်',
      summary: 'စာသားနှစ်ခုကို ဘေးချင်းကပ်၍ နှိုင်းယှဉ်ပြီး ထပ်တိုး၊ ဖယ်ရှားသော စာကြောင်းတိုင်းကို ကြည့်ပါ။',
      keywords: ['စာသား နှိုင်းယှဉ်', 'text diff', 'compare text', 'diff checker', 'ကွာခြားချက်ရှာ'],
    },
    'lorem-ipsum-generator': {
      name: 'Lorem Ipsum ပြုလုပ်',
      summary: 'နေရာယူစာပိုဒ်၊ စာကြောင်း၊ စကားလုံး သို့မဟုတ် စာရင်းကို တစ်ချက်နှိပ်ဖြင့် ပြုလုပ်ပါ။',
      keywords: ['lorem ipsum', 'lorem ipsum generator', 'dummy text', 'placeholder text', 'lipsum'],
    },
    'markdown-editor': {
      name: 'Markdown တည်းဖြတ်',
      summary: 'markdown ကိုရေးပြီး တိုက်ရိုက်ကြိုကြည့်ကာ သန့်ရှင်းသော HTML ကို ကူးယူ၊ ဒေါင်းလုဒ်လုပ်ပါ။',
      keywords: ['markdown editor', 'markdown တည်းဖြတ်', 'markdown preview', 'md editor', 'markdown viewer'],
    },
    'markdown-to-html': {
      name: 'Markdown မှ HTML',
      summary: 'markdown ကို နေရာတိုင်းတွင် ကူးထည့်နိုင်သော လုံခြုံသန့်ရှင်းသည့် HTML ပြောင်းပါ။',
      keywords: ['markdown to html', 'md to html', 'markdown html ပြောင်း', 'convert markdown'],
    },
    'markdown-toc-generator': {
      name: 'Markdown မာတိကာ',
      summary: 'markdown ခေါင်းစဉ်များမှ လင့်ခ်ပါ မာတိကာ ပြုလုပ်ပါ။',
      keywords: ['markdown toc', 'table of contents', 'မာတိကာ ပြုလုပ်', 'readme contents'],
    },
    'citation-generator': {
      name: 'ကိုးကားချက် ပြုလုပ်',
      summary: 'စာအုပ်၊ ဝက်ဘ်ဆိုက်၊ ဆောင်းပါး သို့မဟုတ် ဗီဒီယိုကို APA၊ MLA၊ Chicago သို့မဟုတ် Harvard ဖြင့် ကိုးကားပါ။',
      keywords: ['ကိုးကားချက်', 'citation generator', 'bibliography', 'reference list', 'works cited'],
    },
    'apa-citation-generator': {
      name: 'APA ကိုးကားချက်',
      summary: 'APA 7th edition ကိုးကားစာရင်းနှင့် စာသားအတွင်း ကိုးကားချက်များ ပြုလုပ်ပါ။',
      keywords: ['apa citation', 'apa ကိုးကား', 'apa 7', 'apa format', 'apa reference'],
    },
    'mla-citation-generator': {
      name: 'MLA ကိုးကားချက်',
      summary: 'MLA 9th edition works cited စာရင်းနှင့် စာသားအတွင်း ကိုးကားချက်များ ပြုလုပ်ပါ။',
      keywords: ['mla citation', 'mla ကိုးကား', 'mla 9', 'mla format', 'works cited'],
    },
    'chicago-citation-generator': {
      name: 'Chicago ကိုးကားချက်',
      summary: 'Chicago 17th edition ကိုးကားစာရင်းနှင့် မှတ်ချက်များ ပြုလုပ်ပါ။',
      keywords: ['chicago citation', 'chicago ကိုးကား', 'chicago style', 'turabian', 'footnotes'],
    },
    'harvard-referencing-generator': {
      name: 'Harvard ကိုးကားချက်',
      summary: 'Harvard စတိုင် ကိုးကားစာရင်းနှင့် စာသားအတွင်း ကိုးကားချက်များ ပြုလုပ်ပါ။',
      keywords: ['harvard referencing', 'harvard ကိုးကား', 'harvard style', 'harvard reference'],
    },
    'bibliography-manager': {
      name: 'ကိုးကားစာရင်း စီမံ',
      summary: 'ကိုးကားချက်များကို သင့်စက်တွင် သိမ်း၊ စီပြီး BibTeX သို့မဟုတ် RIS ထုတ်ယူပါ။',
      keywords: ['bibliography manager', 'ကိုးကားစာရင်း စီမံ', 'bibtex', 'ris', 'reference manager'],
    },
    'remove-duplicate-lines': {
      name: 'ထပ်နေသော စာကြောင်းဖယ်',
      summary: 'စာရင်းထဲမှ ထပ်နေသော စာကြောင်းများကို ဖျက်ပြီး တစ်ခုစီ၏ ပထမတစ်ကြောင်းကို ထားပါ။',
      keywords: [
        'ထပ်နေသော စာကြောင်းဖယ်',
        'remove duplicate lines',
        'dedupe',
        'unique lines',
        'remove duplicates',
      ],
    },
    'sort-lines': {
      name: 'စာကြောင်းစီစဉ်',
      summary: 'စာကြောင်းများကို အက္ခရာစဉ်၊ ကိန်းဂဏန်း သို့မဟုတ် အလျားအလိုက် တက်စဉ်၊ ကျစဉ် စီပါ။',
      keywords: ['စာကြောင်းစီ', 'sort lines', 'sort list', 'alphabetize', 'စာရင်းစီ'],
    },
    'shuffle-lines': {
      name: 'စာကြောင်းရောမွှေ',
      summary: 'စာရင်းထဲမှ စာကြောင်းများကို ကျပန်းအစီအစဉ်ဖြင့် စီပါ။',
      keywords: ['စာကြောင်းရောမွှေ', 'shuffle lines', 'randomize list', 'random order', 'mix lines'],
    },
    'reverse-lines': {
      name: 'စာကြောင်းပြောင်းပြန်',
      summary: 'စာရင်းကို ပြောင်းပြန်လှန်၍ နောက်ဆုံးစာကြောင်းကို ရှေ့ဆုံးထားပါ။',
      keywords: ['စာကြောင်းပြောင်းပြန်', 'reverse lines', 'reverse list', 'reverse order'],
    },
    'remove-empty-lines': {
      name: 'လွတ်နေသော စာကြောင်းဖယ်',
      summary: 'မည်သည့်စာသားမှမဆို လွတ်နေသော စာကြောင်းများကို ဖျက်ပါ။',
      keywords: ['လွတ်နေသော စာကြောင်းဖယ်', 'remove empty lines', 'remove blank lines', 'delete empty lines'],
    },
    'add-line-numbers': {
      name: 'စာကြောင်းနံပါတ်ထည့်',
      summary: 'စာသား၏ စာကြောင်းတိုင်း၏ ရှေ့တွင် နံပါတ်ထည့်ပါ။',
      keywords: ['စာကြောင်းနံပါတ်', 'add line numbers', 'number lines', 'numbered list'],
    },
    'find-and-replace': {
      name: 'ရှာပြီး အစားထိုး',
      summary: 'စာသားကို အစုလိုက် အစားထိုးပါ။ လိုလျှင် regular expression သုံးနိုင်သည်။',
      keywords: ['ရှာပြီး အစားထိုး', 'find and replace', 'search replace', 'bulk replace', 'regex replace'],
    },
    'text-cleaner': {
      name: 'စာသား သန့်ရှင်း',
      summary: 'ပိုနေသော နေရာလွတ်နှင့် စာကြောင်းလွတ်များကို ဖယ်၊ HTML ကို ဖယ်ပြီး ကွေးနေသော ကိုးကားအမှတ်အသားများကို ပြင်ပါ။',
      keywords: ['စာသား သန့်ရှင်း', 'text cleaner', 'clean text', 'remove extra spaces', 'strip html tags'],
    },
    'email-extractor': {
      name: 'အီးမေးလ်ထုတ်ယူ',
      summary: 'မည်သည့်စာသားထဲမှမဆို အီးမေးလ်လိပ်စာအားလုံးကို ထုတ်ယူပါ။',
      keywords: ['အီးမေးလ် ထုတ်ယူ', 'email extractor', 'extract emails', 'find email addresses'],
    },
    'url-extractor': {
      name: 'URL ထုတ်ယူ',
      summary: 'မည်သည့်စာသားထဲမှမဆို လင့်ခ်အားလုံးကို ထုတ်ယူပါ။',
      keywords: ['url ထုတ်ယူ', 'url extractor', 'extract urls', 'extract links', 'လင့်ခ် ထုတ်ယူ'],
    },
    'number-extractor': {
      name: 'ကိန်းဂဏန်းထုတ်ယူ',
      summary: 'မည်သည့်စာသားထဲမှမဆို ကိန်းဂဏန်းအားလုံးကို ထုတ်ယူပါ။',
      keywords: ['ကိန်းဂဏန်း ထုတ်ယူ', 'number extractor', 'extract numbers', 'find numbers'],
    },
    'hashtag-extractor': {
      name: 'Hashtag ထုတ်ယူ',
      summary: 'မည်သည့်စာသားထဲမှမဆို hashtag အားလုံးကို ထုတ်ယူပါ။',
      keywords: ['hashtag ထုတ်ယူ', 'hashtag extractor', 'extract hashtags', 'find hashtags'],
    },
    'phone-number-extractor': {
      name: 'ဖုန်းနံပါတ်ထုတ်ယူ',
      summary: 'မည်သည့်စာသားထဲမှမဆို ဖုန်းနံပါတ်အားလုံးကို ထုတ်ယူပါ။',
      keywords: ['ဖုန်းနံပါတ် ထုတ်ယူ', 'phone number extractor', 'extract phone numbers', 'find phone numbers'],
    },
    'fancy-text-generator': {
      name: 'စတိုင်လ်စာလုံး ပြုလုပ်',
      summary: 'ကိုယ်ရေးအကျဉ်းအတွက် bold၊ script၊ bubble နှင့် အခြား Unicode ဖောင့်များဖြင့် စာသားကို ပုံစံပြောင်းပါ။',
      keywords: ['fancy text', 'stylish text', 'စတိုင်လ်စာလုံး', 'cool fonts', 'instagram fonts', 'font generator'],
    },
    'bold-text-generator': {
      name: 'စာလုံးမည်း ပြုလုပ်',
      summary: 'မည်သည့် bio သို့မဟုတ် ပို့စ်တွင်မဆို ကူးထည့်နိုင်သော စာလုံးမည်း ပြုလုပ်ပါ။',
      keywords: ['bold text', 'စာလုံးမည်း', 'bold font', 'unicode bold'],
    },
    'upside-down-text': {
      name: 'စာသား ပြောင်းပြန်လှန်',
      summary: 'Unicode အက္ခရာများဖြင့် သင့်စာသားကို အောက်ပြန်ဖြစ်အောင် လှန်ပါ။',
      keywords: ['upside down text', 'စာသား ပြောင်းပြန်', 'flip text', 'inverted text'],
    },
    'strikethrough-text-generator': {
      name: 'စာသားအပေါ် မျဉ်းဖြတ်',
      summary: 'နေရာတိုင်းတွင် အလုပ်လုပ်သော မျဉ်းဖြတ်စာသား ပြုလုပ်ပါ။',
      keywords: ['strikethrough text', 'စာသား မျဉ်းဖြတ်', 'strike text', 'cross out text'],
    },
    'slug-generator': {
      name: 'Slug ပြုလုပ်',
      summary: 'ခေါင်းစဉ်ကို သန့်ရှင်းသော URL slug ပြောင်းပါ။',
      keywords: ['slug generator', 'url slug', 'slugify', 'permalink', 'seo url'],
    },
    'number-to-words': {
      name: 'ကိန်းဂဏန်းမှ စာလုံး',
      summary: 'မည်သည့်ကိန်းဂဏန်းကိုမဆို အင်္ဂလိပ်စကားလုံးဖြင့် အစဉ်ကိန်းပါ ရေးပါ။',
      keywords: ['number to words', 'ကိန်းဂဏန်း စာလုံးပြောင်း', 'number to text', 'spell number'],
    },
    'amount-in-words': {
      name: 'ငွေပမာဏ စာလုံးရေး',
      summary: 'ချက်လက်မှတ်နှင့် ငွေတောင်းခံလွှာများအတွက် ငွေပမာဏကို စာလုံးဖြင့် ရေးပါ။',
      keywords: ['amount in words', 'ငွေပမာဏ စာလုံးရေး', 'cheque amount', 'check writer', 'currency to words'],
    },
    'text-summarizer': {
      name: 'စာသား အကျဉ်းချုပ်',
      summary: 'စာရှည်တစ်ခုမှ အဓိကစာကြောင်းများကို AI မသုံးဘဲ အော့ဖ်လိုင်း ရွေးပေးသည်။',
      keywords: ['စာသား အကျဉ်းချုပ်', 'text summarizer', 'summarize text', 'tldr', 'အကျဉ်းချုပ်'],
    },
    'spell-checker': {
      name: 'စာလုံးပေါင်းနှင့် သဒ္ဒါစစ်',
      summary: 'သင့်စာသားကို ဘယ်နေရာသို့မှ မပို့ဘဲ စာလုံးပေါင်းနှင့် ရိုးရှင်းသော သဒ္ဒါအမှားများကို ရှာပါ။',
      keywords: ['spell checker', 'စာလုံးပေါင်းစစ်', 'grammar check', 'spellcheck', 'proofread'],
    },
    'text-to-handwriting': {
      name: 'စာသားမှ လက်ရေး',
      summary: 'ရိုက်ထားသော စာသားကို လက်ရေးနုတ်ပုံစံ မှတ်စုစာမျက်နှာအဖြစ် ပြောင်းပြီး PDF သိမ်းပါ။',
      keywords: [
        'text to handwriting',
        'လက်ရေးပြောင်း',
        'handwriting generator',
        'assignment writer',
        'notebook paper',
      ],
    },
    // LaTeX
    'latex-editor': {
      name: 'LaTeX တည်းဖြတ်',
      summary: 'LaTeX ကိုရေးပြီး ဘရောက်ဇာထဲမှာပင် PDF အစစ်ကို ကွန်ပိုင်းလုပ်ပါ။ အပ်လုဒ်မလုပ်ပါ။',
      keywords: ['latex online', 'latex editor', 'overleaf အစားထိုး', 'compile latex', 'pdflatex', 'xelatex'],
    },
    'latex-equation-editor': {
      name: 'LaTeX နှင့် ညီမျှခြင်း တည်းဖြတ်',
      summary: 'ညီမျှခြင်းများကို တိုက်ရိုက်ကြိုကြည့်ပြီး ရေးကာ PNG သို့မဟုတ် SVG ထုတ်ပါ။',
      keywords: ['latex equation', 'ညီမျှခြင်း တည်းဖြတ်', 'katex', 'math equation', 'latex preview'],
    },
    // Study
    'gpa-calculator': {
      name: 'GPA တွက်',
      summary: '4.0၊ 5.0 သို့မဟုတ် UK စကေးဖြင့် ခရက်ဒစ်ပါ သင်၏ ဆမ်မက်စတာ GPA ကို တွက်ပါ။',
      keywords: ['gpa တွက်', 'gpa calculator', 'grade point average', 'semester gpa', 'college gpa'],
    },
    'grade-calculator': {
      name: 'အဆင့်တွက်',
      summary: 'အလေးပေးအချိုးပါသော အိမ်စာ၊ စာမေးပွဲငယ်နှင့် စာမေးပွဲကြီးများမှ သင်တန်းအဆင့်ကို ရှာပါ။',
      keywords: ['grade calculator', 'အဆင့်တွက်', 'weighted grade', 'course grade', 'အမှတ်တွက်'],
    },
    'final-grade-calculator': {
      name: 'နောက်ဆုံးစာမေးပွဲ အမှတ်တွက်',
      summary: 'ပန်းတိုင်အဆင့်ရရန် နောက်ဆုံးစာမေးပွဲတွင် မည်မျှရမှတ်ရရန်လိုသည်ကို ကြည့်ပါ။',
      keywords: ['final grade calculator', 'final exam calculator', 'နောက်ဆုံးစာမေးပွဲ အမှတ်', 'exam grade needed'],
    },
    'cumulative-gpa-calculator': {
      name: 'စုစုပေါင်း GPA တွက်',
      summary: 'ယခင် GPA နှင့် ဤကာလကို ပေါင်း၍ စုစုပေါင်း GPA အသစ်ကို ရှာပါ။',
      keywords: ['cumulative gpa', 'cgpa calculator', 'overall gpa', 'စုစုပေါင်း gpa'],
    },
    'weighted-gpa-calculator': {
      name: 'Weighted GPA တွက်',
      summary: 'Honors နှင့် AP သင်တန်းများကို 5.0 စကေးဖြင့် ထည့်တွက်ပါ။',
      keywords: ['weighted gpa', 'ap gpa', 'honors gpa', '5.0 scale'],
    },
    'percentage-to-gpa-converter': {
      name: 'ရာခိုင်နှုန်းမှ GPA',
      summary: 'ရာခိုင်နှုန်းအမှတ်ကို စာလုံးအဆင့်နှင့် 4.0 အမှတ်သို့ ပြောင်းပါ။',
      keywords: ['percentage to gpa', 'ရာခိုင်နှုန်းမှ gpa', 'percent to gpa', 'grade conversion'],
    },
    'cgpa-to-percentage-calculator': {
      name: 'CGPA မှ ရာခိုင်နှုန်း',
      summary: '10 မှတ်စကေး CGPA ကို ရာခိုင်နှုန်းသို့ ပြောင်းပြီး ပြန်လည်ပြောင်းပါ။',
      keywords: ['cgpa to percentage', 'cgpa ရာခိုင်နှုန်း', 'cgpa to percent', 'percentage to cgpa'],
    },
    flashcards: {
      name: 'ဖလက်ရှ်ကတ်',
      summary: 'ကတ်အစုများ ပြုလုပ်ပြီး spaced repetition ဖြင့် လေ့လာပါ။ သင့်ကတ်များသည် သင့်စက်ပေါ်တွင်သာ ရှိသည်။',
      keywords: ['flashcards', 'ဖလက်ရှ်ကတ်', 'spaced repetition', 'anki', 'memorize'],
    },
    'words-to-pages-calculator': {
      name: 'စကားလုံးမှ စာမျက်နှာ',
      summary: 'ဖောင့်နှင့် စာကြောင်းအကွာအလိုက် စကားလုံးအရေအတွက်သည် စာမျက်နှာ မည်မျှရှိသည်ကို တွက်ပါ။',
      keywords: [
        'words to pages',
        'စကားလုံး စာမျက်နှာ',
        'how many pages is 1000 words',
        'essay length',
        'page count',
      ],
    },
    'typing-speed-test': {
      name: 'ရိုက်နှုန်းစမ်းသပ်',
      summary: 'တစ်မိနစ်ရိုက်စကားလုံးရေ (WPM) နှင့် တိကျမှုဖြင့် သင့်ရိုက်နှုန်းကို တိုင်းပါ။',
      keywords: ['typing test', 'ရိုက်နှုန်း စမ်းသပ်', 'wpm test', 'typing speed', 'typing practice'],
    },
    'resume-builder': {
      name: 'CV ပြုလုပ်',
      summary: 'ပုံစံများမှ CV ပြုလုပ်ပြီး တိုက်ရိုက်ကြိုကြည့်ကာ PDF သိမ်းပါ။',
      keywords: ['cv ပြုလုပ်', 'resume builder', 'cv maker', 'resume maker', 'curriculum vitae'],
    },
    'class-timetable-maker': {
      name: 'ကျောင်းချိန်ဇယား ပြုလုပ်',
      summary: 'သင့်အပတ်စဉ်ဇယားကို စီစဉ်ပြီး ပုံ သို့မဟုတ် PDF ထုတ်ပါ။',
      keywords: ['ကျောင်းချိန်ဇယား', 'class timetable', 'timetable maker', 'schedule maker', 'weekly planner'],
    },
    'assignment-tracker': {
      name: 'အိမ်စာနှင့် နောက်ဆုံးရက် မှတ်တမ်း',
      summary: 'အလုပ်များနှင့် နောက်ဆုံးရက်များကို သင့်စက်ပေါ်တွင် မှတ်ထားပါ။',
      keywords: [
        'assignment tracker',
        'အိမ်စာ မှတ်တမ်း',
        'deadline tracker',
        'homework planner',
        'student planner',
      ],
    },
    'cover-letter-builder': {
      name: 'Cover Letter ပြုလုပ်',
      summary: 'ပုံစံတစ်ခုကို ဖြည့်ပြီး cover letter ကို PDF သိမ်းပါ။',
      keywords: ['cover letter', 'cover letter ပြုလုပ်', 'cover letter maker', 'cover letter template'],
    },
    'chemical-equation-balancer': {
      name: 'ဓာတုညီမျှခြင်း ညှိ',
      summary: 'ဓာတုညီမျှခြင်းများကို ညှိပြီး မိုလာဒြပ်ထုကို တွက်ပါ။',
      keywords: [
        'ဓာတုညီမျှခြင်း ညှိ',
        'balance equation',
        'chemical equation balancer',
        'molar mass calculator',
        'stoichiometry',
      ],
    },
    'periodic-table': {
      name: 'ဒြပ်စင်ဇယား',
      summary: 'ကျောင်းသားများ ရှာဖွေလေ့ရှိသော အချက်အလက်များပါ အပြန်အလှန်သုံးနိုင်သော ဒြပ်စင်ဇယား။',
      keywords: ['ဒြပ်စင်ဇယား', 'periodic table', 'elements', 'atomic mass', 'chemistry'],
    },
    // Calculators
    'unit-converter': {
      name: 'ယူနစ်ပြောင်း',
      summary: 'အလျား၊ အလေးချိန်၊ အပူချိန်၊ ဧရိယာ၊ ထုထည်၊ အမြန်နှုန်း၊ ဒေတာ စသည်တို့ကို ပြောင်းပါ။',
      keywords: [
        'ယူနစ်ပြောင်း',
        'unit converter',
        'measurement converter',
        'convert units',
        'metric to imperial',
      ],
    },
    'length-converter': {
      name: 'အလျားပြောင်း',
      summary: 'မီတာ၊ ပေ၊ လက်မ၊ မိုင်၊ ကီလိုမီတာ စသည်တို့ကြား ပြောင်းပါ။',
      keywords: ['အလျားပြောင်း', 'length converter', 'km to miles', 'feet to meters', 'cm to inches'],
    },
    'weight-converter': {
      name: 'အလေးချိန်ပြောင်း',
      summary: 'ကီလိုဂရမ်၊ ပေါင်၊ အောင်စ၊ စတုန်းနှင့် တန်များကြား ပြောင်းပါ။',
      keywords: ['အလေးချိန်ပြောင်း', 'weight converter', 'kg to lbs', 'pounds to kg', 'ပိဿာ ကီလို'],
    },
    'temperature-converter': {
      name: 'အပူချိန်ပြောင်း',
      summary: 'ဆဲလ်ဆီးယပ်စ်၊ ဖာရင်ဟိုက်၊ ကယ်ဗင်နှင့် Rankine ကြား ပြောင်းပါ။',
      keywords: [
        'အပူချိန်ပြောင်း',
        'temperature converter',
        'celsius to fahrenheit',
        'fahrenheit to celsius',
        'kelvin',
      ],
    },
    'area-converter': {
      name: 'ဧရိယာပြောင်း',
      summary: 'စတုရန်းမီတာ၊ ဧက၊ ဟက်တာနှင့် စတုရန်းပေကြား ပြောင်းပါ။',
      keywords: ['ဧရိယာပြောင်း', 'area converter', 'acres to hectares', 'sq ft to sq m', 'ဧက'],
    },
    'volume-converter': {
      name: 'ထုထည်ပြောင်း',
      summary: 'လီတာ၊ ဂါလံ၊ ခွက်၊ မီလီလီတာ စသည်တို့ကြား ပြောင်းပါ။',
      keywords: ['ထုထည်ပြောင်း', 'volume converter', 'cups to ml', 'gallons to liters', 'liquid converter'],
    },
    'speed-converter': {
      name: 'အမြန်နှုန်းပြောင်း',
      summary: 'km/h၊ mph၊ m/s၊ knots နှင့် Mach ကြား ပြောင်းပါ။',
      keywords: ['အမြန်နှုန်းပြောင်း', 'speed converter', 'kmh to mph', 'mph to kmh', 'knots'],
    },
    'data-size-converter': {
      name: 'ဒေတာအရွယ်ပြောင်း',
      summary: 'bit၊ byte၊ KB၊ MB၊ GB၊ TB နှင့် binary KiB၊ MiB၊ GiB တို့ကြား ပြောင်းပါ။',
      keywords: ['ဒေတာအရွယ်ပြောင်း', 'data size converter', 'mb to gb', 'gb to mb', 'file size converter'],
    },
    'pressure-converter': {
      name: 'ဖိအားပြောင်း',
      summary: 'ပါစကယ်၊ bar၊ psi၊ atmosphere နှင့် mmHg ကြား ပြောင်းပါ။',
      keywords: ['ဖိအားပြောင်း', 'pressure converter', 'psi to bar', 'bar to psi'],
    },
    'energy-converter': {
      name: 'စွမ်းအင်ပြောင်း',
      summary: 'ဂျူး၊ ကယ်လိုရီ၊ kWh နှင့် BTU ကြား ပြောင်းပါ။',
      keywords: ['စွမ်းအင်ပြောင်း', 'energy converter', 'calories to joules', 'kwh to joules'],
    },
    'time-converter': {
      name: 'အချိန်ယူနစ်ပြောင်း',
      summary: 'စက္ကန့်၊ မိနစ်၊ နာရီ၊ ရက်၊ ရက်သတ္တပတ်နှင့် နှစ်ကြား ပြောင်းပါ။',
      keywords: ['အချိန်ပြောင်း', 'time converter', 'hours to minutes', 'days to hours', 'seconds converter'],
    },
    'angle-converter': {
      name: 'ထောင့်ပြောင်း',
      summary: 'ဒီဂရီ၊ ရေဒီယန်၊ gradian နှင့် turn ကြား ပြောင်းပါ။',
      keywords: ['ထောင့်ပြောင်း', 'angle converter', 'degrees to radians', 'radians to degrees'],
    },
    'power-converter': {
      name: 'ပါဝါပြောင်း',
      summary: 'ဝပ်၊ ကီလိုဝပ်နှင့် မြင်းကောင်ရေအားကြား ပြောင်းပါ။',
      keywords: ['ပါဝါပြောင်း', 'power converter', 'hp to kw', 'kw to hp', 'horsepower'],
    },
    'scientific-calculator': {
      name: 'သိပ္ပံဂဏန်းတွက်စက်',
      summary: 'ရိုက်ထည့်၍ရသော ဂဏန်းတွက်စက်တွင် trig၊ log၊ ထပ်ကိန်းနှင့် မှတ်ဉာဏ်ပါဝင်သည်။',
      keywords: ['သိပ္ပံ ဂဏန်းတွက်စက်', 'scientific calculator', 'calculator', 'sin cos tan', 'ဂဏန်းတွက်စက်'],
    },
    'graphing-calculator': {
      name: 'ဂရပ်ဆွဲ ဂဏန်းတွက်စက်',
      summary: 'ဖန်ရှင်များကို ဂရပ်ဆွဲ၊ slider ထည့်ပြီး ဂရပ်မှ တန်ဖိုးများကို ဖတ်ပါ။',
      keywords: ['graphing calculator', 'ဂရပ်ဆွဲ', 'function plotter', 'plot function', 'desmos'],
    },
    'percentage-calculator': {
      name: 'ရာခိုင်နှုန်းတွက်',
      summary: 'Y ၏ X%၊ ရာခိုင်နှုန်းမည်မျှ၊ ရာခိုင်နှုန်းပြောင်းလဲမှု စသည်တို့ကို စာမျက်နှာတစ်ခုတည်းတွင် တွက်ပါ။',
      keywords: ['ရာခိုင်နှုန်းတွက်', 'percentage calculator', 'percent', 'what percent of', 'percent of a number'],
    },
    'percentage-change-calculator': {
      name: 'ရာခိုင်နှုန်းပြောင်းလဲမှုတွက်',
      summary: 'ကိန်းတစ်ခုမှ တစ်ခုသို့ ရာခိုင်နှုန်း တိုးခြင်း သို့မဟုတ် လျော့ခြင်းကို ရှာပါ။',
      keywords: [
        'percentage change',
        'ရာခိုင်နှုန်း ပြောင်းလဲမှု',
        'percent change',
        'percent increase',
        'percent decrease',
      ],
    },
    'percentage-increase-calculator': {
      name: 'ရာခိုင်နှုန်းတိုးတွက်',
      summary: 'ကိန်းတစ်ခုကို ရာခိုင်နှုန်းတစ်ခု ပေါင်းထည့်ပါ။',
      keywords: ['percentage increase', 'ရာခိုင်နှုန်း တိုး', 'add percent', 'increase by percent', 'markup'],
    },
    'percentage-decrease-calculator': {
      name: 'ရာခိုင်နှုန်းလျော့တွက်',
      summary: 'ကိန်းတစ်ခုမှ ရာခိုင်နှုန်းတစ်ခု နှုတ်ပါ။',
      keywords: ['percentage decrease', 'ရာခိုင်နှုန်း လျော့', 'subtract percent', 'reduce by percent'],
    },
    'percentage-difference-calculator': {
      name: 'ရာခိုင်နှုန်းကွာခြားချက်တွက်',
      summary: 'ကိန်းနှစ်ခု ဘယ်လောက်ကွာသည်ကို ရာခိုင်နှုန်းဖြင့် ရှာပါ။',
      keywords: ['percentage difference', 'ရာခိုင်နှုန်း ကွာခြားချက်', 'percent difference', 'relative difference'],
    },
    'age-calculator': {
      name: 'အသက်တွက်',
      summary: 'သင်၏ အသက်ကို နှစ်၊ လ၊ ရက်ဖြင့် တိတိကျကျနှင့် နောက်မွေးနေ့ကို ကြည့်ပါ။',
      keywords: ['အသက်တွက်', 'age calculator', 'how old am i', 'မွေးနေ့ တွက်', 'date of birth calculator'],
    },
    'date-difference-calculator': {
      name: 'ရက်စွဲကွာခြားချက်တွက်',
      summary: 'ရက်စွဲနှစ်ခုကြား ရက်၊ ရက်သတ္တပတ်၊ လနှင့် နှစ်များ။',
      keywords: ['ရက်စွဲကွာခြားချက်', 'date difference', 'days between dates', 'date calculator', 'ရက်အရေအတွက် တွက်'],
    },
    'add-days-to-date': {
      name: 'ရက်စွဲသို့ ရက်ပေါင်း',
      summary: 'ရက်စွဲတစ်ခုမှ ရက်၊ ရက်သတ္တပတ်၊ လ သို့မဟုတ် နှစ်ကို ပေါင်း၊ နှုတ်ပါ။',
      keywords: ['ရက်စွဲ ပေါင်း', 'add days to date', 'date calculator', 'days from date', '90 ရက်နောက်'],
    },
    'working-days-calculator': {
      name: 'အလုပ်လုပ်ရက်တွက်',
      summary: 'ရက်စွဲများကြား အလုပ်ရက်ကို ရေတွက်ပါ သို့မဟုတ် အလုပ်ရက်ပေါင်းထည့်ပါ။ ရုံးပိတ်ရက်များပါ ထည့်နိုင်သည်။',
      keywords: ['အလုပ်လုပ်ရက်တွက်', 'working days calculator', 'business days', 'workdays', 'networkdays'],
    },
    'week-number-calculator': {
      name: 'ရက်သတ္တပတ်နံပါတ်တွက်',
      summary: 'မည်သည့်ရက်စွဲအတွက်မဆို ISO ရက်သတ္တပတ်နံပါတ်နှင့် တစ်နှစ်အတွင်း ရက်စဉ်ကို ရှာပါ။',
      keywords: ['ရက်သတ္တပတ်နံပါတ်', 'week number', 'iso week', 'what week is it', 'day of year'],
    },
    'bmi-calculator': {
      name: 'BMI တွက်',
      summary: 'သင့်ကိုယ်အလေးချိန်အညွှန်းကိန်း (BMI) နှင့် သင့်အရပ်နှင့် ကိုက်ညီသော ကျန်းမာသည့် ကိုယ်အလေးချိန်အပိုင်းအခြားကို တွက်ပါ။',
      keywords: ['bmi တွက်', 'bmi calculator', 'body mass index', 'healthy weight', 'ကိုယ်အလေးချိန် အညွှန်းကိန်း'],
    },
    'loan-calculator': {
      name: 'ချေးငွေတွက်',
      summary: 'လစဉ်ပေးချေငွေ၊ စုစုပေါင်းအတိုးနှင့် ပြန်ဆပ်ဇယားအပြည့်အစုံ။',
      keywords: ['ချေးငွေတွက်', 'loan calculator', 'loan payment', 'amortization', 'repayment calculator'],
    },
    'emi-calculator': {
      name: 'EMI တွက်',
      summary: 'ချေးငွေအတွက် လစဉ်ပေးသွင်းငွေကို တွက်ပြီး အတိုးခွဲဝေမှုကို ကြည့်ပါ။',
      keywords: ['emi calculator', 'emi တွက်', 'equated monthly installment', 'car loan emi', 'home loan emi'],
    },
    'mortgage-calculator': {
      name: 'အိမ်ချေးငွေတွက်',
      summary: 'အိမ်ခြံမြေအခွန်၊ အာမခံနှင့် ကြေးများပါ လစဉ်အိမ်ချေးငွေပေးချေမှု။',
      keywords: ['အိမ်ချေးငွေတွက်', 'mortgage calculator', 'home loan', 'mortgage payment', 'house payment'],
    },
    'compound-interest-calculator': {
      name: 'ဆတိုးအတိုးတွက်',
      summary: 'အတိုးနှင့် ပုံမှန်ငွေသွင်းမှုဖြင့် စုဆောင်းငွေ ဘယ်လိုကြီးထွားသည်ကို ကြည့်ပါ။',
      keywords: [
        'compound interest',
        'ဆတိုးအတိုး',
        'savings calculator',
        'interest calculator',
        'investment growth',
      ],
    },
    'discount-calculator': {
      name: 'လျှော့ဈေးတွက်',
      summary: 'လျှော့ဈေးပြီးနောက် ဈေးနှုန်းကို တွက်ပါ။ လိုလျှင် အခွန်ပါထည့်နိုင်သည်။',
      keywords: ['လျှော့ဈေးတွက်', 'discount calculator', 'sale price', 'percent off', 'coupon calculator'],
    },
    'tip-calculator': {
      name: 'Tip တွက်',
      summary: 'ဘီလ်အပေါ် tip ကိုတွက်ပြီး သူငယ်ချင်းများကြား ခွဲပါ။',
      keywords: ['tip calculator', 'tip တွက်', 'split bill', 'bill splitter', 'gratuity'],
    },
    'salary-converter': {
      name: 'လစာနှင့် နာရီပေးလစာပြောင်း',
      summary: 'နာရီအလိုက်လစာကို နှစ်စဉ်လစာ ပြောင်းပြီး ပြန်ပြောင်းပါ။ လက်ဝယ်ရငွေ ခန့်မှန်းချက်ပါသည်။',
      keywords: ['လစာပြောင်း', 'salary converter', 'hourly to salary', 'annual salary', 'hourly wage'],
    },
    'profit-margin-calculator': {
      name: 'အမြတ်ငွေအချိုးတွက်',
      summary: 'ကုန်ကျစရိတ်နှင့် ရောင်းဈေးမှ အမြတ်၊ margin နှင့် markup ကို တွက်ပါ။',
      keywords: ['အမြတ်တွက်', 'profit margin calculator', 'markup calculator', 'gross margin', 'selling price'],
    },
    'break-even-calculator': {
      name: 'Break-Even တွက်',
      summary: 'ကုန်ကျစရိတ်ကို ပြန်ရရန် ယူနစ် မည်မျှရောင်းရမည်ကို တွက်ပါ။',
      keywords: ['break even', 'break-even တွက်', 'break even point', 'ကုန်ကျစရိတ် ပြန်ရ'],
    },
    'roi-calculator': {
      name: 'ROI တွက်',
      summary: 'ရင်းနှီးမြှုပ်နှံမှု၏ ပြန်လည်ရရှိမှုကို ရာခိုင်နှုန်းဖြင့် ပြပါ။',
      keywords: ['roi calculator', 'roi တွက်', 'return on investment', 'ရင်းနှီးမြှုပ်နှံမှု အမြတ်'],
    },
    'fraction-calculator': {
      name: 'အပိုင်းကိန်းတွက်',
      summary: 'အပိုင်းကိန်းများနှင့် ရောနှောကိန်းများကို ပေါင်း၊ နှုတ်၊ မြှောက်၊ စားပါ။',
      keywords: [
        'အပိုင်းကိန်းတွက်',
        'fraction calculator',
        'simplify fractions',
        'mixed numbers',
        'fraction to decimal',
      ],
    },
    'quadratic-equation-solver': {
      name: 'Quadratic ညီမျှခြင်းဖြေ',
      summary: 'ax² + bx + c = 0 ကို အဆင့်ဆင့်ဖြေပါ။ complex roots ပါဝင်သည်။',
      keywords: [
        'quadratic equation',
        'quadratic formula',
        'quadratic ညီမျှခြင်း',
        'discriminant',
        'roots calculator',
      ],
    },
    'linear-equation-solver': {
      name: 'Linear ညီမျှခြင်းစနစ်ဖြေ',
      summary: 'မသိကိန်း 2 မှ 6 ခုပါ linear ညီမျှခြင်းစနစ်များကို ဖြေပါ။',
      keywords: ['linear equation solver', 'ညီမျှခြင်းစနစ် ဖြေ', 'simultaneous equations', 'system of equations'],
    },
    'matrix-calculator': {
      name: 'Matrix တွက်',
      summary: 'matrix များကို ပေါင်း၊ မြှောက်၊ transpose၊ inverse နှင့် determinant တွက်ပါ။',
      keywords: ['matrix calculator', 'matrix တွက်', 'determinant', 'inverse matrix', 'matrix multiplication'],
    },
    'permutation-combination-calculator': {
      name: 'Permutation နှင့် Combination တွက်',
      summary: 'nPr၊ nCr နှင့် factorial များကို ကြီးမားသော ကိန်းများအထိ တိတိကျကျ တွက်ပါ။',
      keywords: ['permutation combination', 'ncr', 'npr', 'factorial calculator', 'combinations'],
    },
    'prime-factorization-calculator': {
      name: 'Prime Factor ခွဲ',
      summary: 'ကိန်းတစ်ခုကို မူလကိန်းများအဖြစ် ခွဲပြီး မူလကိန်းဟုတ်မဟုတ် စစ်ပါ။',
      keywords: ['prime factorization', 'prime ကိန်း', 'prime checker', 'is it prime', 'prime factors'],
    },
    'statistics-calculator': {
      name: 'ကိန်းဂဏန်းစာရင်းအင်းတွက်',
      summary: 'မည်သည့်ဒေတာအစုအတွက်မဆို mean၊ median၊ mode၊ quartile နှင့် standard deviation။',
      keywords: [
        'statistics calculator',
        'စာရင်းအင်း တွက်',
        'average calculator',
        'median calculator',
        'descriptive statistics',
      ],
    },
    'standard-deviation-calculator': {
      name: 'Standard Deviation တွက်',
      summary: 'sample နှင့် population standard deviation၊ variance ကို တွက်ပုံနှင့်တကွ ပြသည်။',
      keywords: ['standard deviation', 'standard deviation တွက်', 'std dev', 'variance calculator'],
    },
    'number-base-converter': {
      name: 'ကိန်းအခြေပြောင်း',
      summary: 'binary၊ octal၊ decimal၊ hex နှင့် 36 အထိ မည်သည့်အခြေကိန်းကြားမဆို ပြောင်းပါ။',
      keywords: [
        'number base converter',
        'binary to decimal',
        'hex to decimal',
        'decimal to binary',
        'ကိန်းအခြေပြောင်း',
      ],
    },
    'currency-converter': {
      name: 'ငွေကြေးပြောင်း',
      summary: 'နေ့စဉ်ငွေလဲနှုန်းဖြင့် ငွေပြောင်းပါ။ အော့ဖ်လိုင်းသုံးရန် သိမ်းထားသည်။',
      keywords: ['ငွေကြေးပြောင်း', 'currency converter', 'ငွေလဲနှုန်း', 'exchange rate', 'ဒေါ်လာ ကျပ်'],
    },
    // Dev & Data
    'json-formatter': {
      name: 'JSON ပုံစံချ',
      summary: 'JSON ကို ဖတ်ရလွယ်အောင် ပုံစံချပြီး အမှားရှိသည့် စာကြောင်းနှင့် ကော်လံကို တိတိကျကျ ပြပါ။',
      keywords: ['json formatter', 'json ပုံစံချ', 'json beautify', 'json viewer', 'prettify json'],
    },
    'json-validator': {
      name: 'JSON စစ်ဆေး',
      summary: 'JSON ကို စစ်ပြီး မည်သည့်နေရာတွင် ပြဿနာရှိသည်ကို ရိုးရှင်းစွာ ပြပါ။',
      keywords: ['json validator', 'json စစ်ဆေး', 'json lint', 'check json', 'json error'],
    },
    'json-minifier': {
      name: 'JSON ချုံ့',
      summary: 'JSON မှ နေရာလွတ်များကို ဖယ်ပြီး အသေးဆုံးဖြစ်အောင် လုပ်ပါ။',
      keywords: ['json minifier', 'json ချုံ့', 'minify json', 'compress json'],
    },
    'json-to-csv': {
      name: 'JSON မှ CSV',
      summary: 'JSON စာရင်းကို Excel သို့မဟုတ် Sheets တွင် ဖွင့်နိုင်သော CSV ဖိုင် ပြောင်းပါ။',
      keywords: ['json to csv', 'json csv ပြောင်း', 'convert json to csv', 'json excel'],
    },
    'csv-to-json': {
      name: 'CSV မှ JSON',
      summary: 'CSV အတန်းများကို JSON array ပြောင်းပါ။ ခြားသည့်သင်္ကေတကို အလိုအလျောက်သိသည်။',
      keywords: ['csv to json', 'csv json ပြောင်း', 'convert csv to json', 'excel to json', 'tsv'],
    },
    'json-to-yaml': {
      name: 'JSON မှ YAML',
      summary: 'JSON ကို သန့်ရှင်းသော YAML တစ်ချက်နှိပ်ဖြင့် ပြောင်းပါ။',
      keywords: ['json to yaml', 'json yaml ပြောင်း', 'convert json to yaml', 'yml'],
    },
    'yaml-to-json': {
      name: 'YAML မှ JSON',
      summary: 'YAML (multi-document YAML အပါအဝင်) ကို ပုံစံချထားသော JSON ပြောင်းပါ။',
      keywords: ['yaml to json', 'yaml json ပြောင်း', 'convert yaml to json', 'yml'],
    },
    'json-to-typescript': {
      name: 'JSON မှ TypeScript',
      summary: 'JSON နမူနာမှ TypeScript type များ ပြုလုပ်ပါ။',
      keywords: [
        'json to typescript',
        'json typescript ပြောင်း',
        'typescript interface',
        'quicktype',
        'json types',
      ],
    },
    'json-sort-keys': {
      name: 'JSON Key စီ',
      summary: 'JSON ဖိုင်ရှိ key အားလုံးကို အက္ခရာစဉ်အတိုင်း စီပါ။',
      keywords: ['json sort keys', 'json key စီ', 'sort json', 'order keys'],
    },
    'base64-encode': {
      name: 'Base64 Encode',
      summary: 'စာသား သို့မဟုတ် မည်သည့်ဖိုင်ကိုမဆို Base64 သို့ ပြောင်းပါ။ စံ သို့မဟုတ် URL-safe။',
      keywords: ['base64 encode', 'base64 ပြောင်း', 'base64 image', 'data uri', 'encoder'],
    },
    'base64-decode': {
      name: 'Base64 Decode',
      summary: 'Base64 ကို စာသားသို့ ပြန်ပြောင်းပါ သို့မဟုတ် ဖိုင်အဖြစ် ဒေါင်းလုဒ်လုပ်ပါ။',
      keywords: ['base64 decode', 'base64 to text', 'base64 to file', 'decoder'],
    },
    'url-encode': {
      name: 'URL Encode',
      summary: 'လင့်ခ်ထဲတွင် လုံခြုံစွာထည့်နိုင်ရန် စာသားကို percent-encode လုပ်ပါ။',
      keywords: ['url encode', 'urlencode', 'percent encoding', 'escape url'],
    },
    'url-decode': {
      name: 'URL Decode',
      summary: '%20 နှင့် အခြား percent-encode လုပ်ထားသော စာသားများကို ပြန်ပြောင်းပါ။',
      keywords: ['url decode', 'urldecode', 'percent decoding', 'unescape url'],
    },
    'html-entities-encoder': {
      name: 'HTML Entity Encode',
      summary: 'HTML ထဲတွင် လုံခြုံစေရန် < > & နှင့် ကိုးကားအမှတ်အသားများကို escape လုပ်ပါ။',
      keywords: ['html entity encode', 'html escape', 'escape html', 'html entities'],
    },
    'html-entities-decoder': {
      name: 'HTML Entity Decode',
      summary: '&amp; &lt; &#39; နှင့် အခြား entity များကို စာသားသို့ ပြန်ပြောင်းပါ။',
      keywords: ['html entity decode', 'html unescape', 'unescape html', 'decode entities'],
    },
    'jwt-decoder': {
      name: 'JWT ဖတ်',
      summary: 'JSON Web Token ၏ header နှင့် payload ကို ဘယ်နေရာသို့မှ မပို့ဘဲ ဖတ်ပါ။',
      keywords: ['jwt decoder', 'jwt ဖတ်', 'jwt', 'decode jwt', 'token'],
    },
    'hash-generator': {
      name: 'Hash ပြုလုပ်',
      summary: 'မည်သည့်စာသားမဆို MD5၊ SHA-1၊ SHA-256၊ SHA-512၊ SHA-3 နှင့် BLAKE3 hash များ။',
      keywords: ['hash generator', 'hash ပြုလုပ်', 'md5', 'sha256', 'checksum'],
    },
    'md5-hash-generator': {
      name: 'MD5 Hash ပြုလုပ်',
      summary: 'စာသား သို့မဟုတ် ဖိုင်၏ MD5 hash ကို ရယူပါ။',
      keywords: ['md5 hash', 'md5 generator', 'md5 online', 'md5 checksum'],
    },
    'sha256-hash-generator': {
      name: 'SHA-256 Hash ပြုလုပ်',
      summary: 'စာသား သို့မဟုတ် ဖိုင်၏ SHA-256 hash ကို ရယူပါ။',
      keywords: ['sha256 hash', 'sha-256 generator', 'sha256 checksum', 'sha256 online'],
    },
    'hmac-generator': {
      name: 'HMAC ပြုလုပ်',
      summary: 'HMAC-SHA256 နှင့် အခြားများဖြင့် လျှို့ဝှက်ကီးကို သုံး၍ မက်ဆေ့ချ်ကို လက်မှတ်ထိုးပါ။',
      keywords: ['hmac generator', 'hmac sha256', 'hmac ပြုလုပ်', 'keyed hash', 'signature'],
    },
    'file-checksum': {
      name: 'ဖိုင် Checksum စစ်',
      summary: 'မည်သည့်ဖိုင်၏ hash ကိုမဆို တွက်ပြီး အတည်ပြုပါ။ gigabyte အများအပြားရှိသော ဖိုင်များလည်း ရသည်။',
      keywords: ['file checksum', 'ဖိုင် checksum', 'file hash', 'verify download', 'sha256 file'],
    },
    'uuid-generator': {
      name: 'UUID ပြုလုပ်',
      summary: 'UUID v4 နှင့် v7 ကို တစ်ခု သို့မဟုတ် ထောင်ချီ တစ်ပြိုင်နက် ပြုလုပ်ပါ။',
      keywords: ['uuid generator', 'uuid ပြုလုပ်', 'guid', 'uuid v4', 'uuid v7'],
    },
    'nanoid-generator': {
      name: 'NanoID ပြုလုပ်',
      summary: 'သင့်ကိုယ်ပိုင် အလျားနှင့် အက္ခရာစုဖြင့် တိုပြီး URL-safe ကျပန်း id များ ပြုလုပ်ပါ။',
      keywords: ['nanoid generator', 'nano id', 'short id', 'random string'],
    },
    'ulid-generator': {
      name: 'ULID ပြုလုပ်',
      summary: 'စီနိုင်သော ULID များ ပြုလုပ်ပြီး ULID တစ်ခုထဲရှိ အချိန်ကို ဖတ်ပါ။',
      keywords: ['ulid generator', 'ulid ပြုလုပ်', 'ulid', 'sortable id'],
    },
    'unix-timestamp-converter': {
      name: 'Unix Timestamp ပြောင်း',
      summary: 'Unix အချိန်ကို ရက်စွဲသို့ ပြောင်းပြီး ပြန်ပြောင်းပါ။ မည်သည့်အချိန်ဇုန်မဆို။',
      keywords: ['unix timestamp', 'timestamp ပြောင်း', 'epoch converter', 'epoch', 'milliseconds'],
    },
    'regex-tester': {
      name: 'Regex စမ်းသပ်',
      summary: 'regular expression များကို group၊ ရှင်းလင်းချက်နှင့် replace ဖြင့် တိုက်ရိုက်စမ်းသပ်ပါ။',
      keywords: ['regex tester', 'regex စမ်းသပ်', 'regular expression', 'regexp', 'regex match'],
    },
    'cron-expression-explainer': {
      name: 'Cron ရှင်းလင်း',
      summary: 'cron အချိန်ဇယားကို စကားလုံးဖြင့် ရှင်းပြပြီး နောက်လုပ်ဆောင်မည့် အချိန်များကို စာရင်းပြုပါ။',
      keywords: ['cron expression', 'cron ရှင်းလင်း', 'crontab', 'cron generator', 'cron helper'],
    },
    'api-tester': {
      name: 'API စမ်းသပ်',
      summary: 'HTTP တောင်းဆိုမှုများ ပို့ပြီး ပြန်လာသည်ကို ဖတ်ပါ။ params၊ headers၊ body၊ auth နှင့် cURL ပါသည်။',
      keywords: ['api tester', 'api စမ်းသပ်', 'rest client', 'http client', 'test api online', 'curl'],
    },
    'xml-formatter': {
      name: 'XML ပုံစံချ',
      summary: 'XML ကို ပုံစံချပြီး စစ်ဆေးပါ။',
      keywords: ['xml formatter', 'xml ပုံစံချ', 'xml validator', 'pretty xml'],
    },
    'sql-formatter': {
      name: 'SQL ပုံစံချ',
      summary: 'SQL query များကို ပုံစံချ၊ ချုံ့ပါ။',
      keywords: ['sql formatter', 'sql ပုံစံချ', 'sql beautifier', 'pretty sql'],
    },
    'code-beautifier': {
      name: 'HTML, CSS နှင့် JS ပုံစံချ',
      summary: 'HTML၊ CSS နှင့် JavaScript ကို ပုံစံချ၊ ချုံ့ပါ။',
      keywords: ['code beautifier', 'html formatter', 'css formatter', 'js minifier', 'ကုဒ်ပုံစံချ'],
    },
    'csv-viewer': {
      name: 'CSV ကြည့်ရန်နှင့် တည်းဖြတ်',
      summary: 'CSV ဖိုင်များကို ဖွင့်၊ စီ၊ စစ်ထုတ်ပြီး တည်းဖြတ်ပါ။',
      keywords: ['csv viewer', 'csv ကြည့်', 'csv editor', 'csv cleaner', 'csv ဖွင့်'],
    },
    'csv-charts': {
      name: 'CSV ဂရပ်',
      summary: 'CSV ဖိုင်မှ ဂရပ်တစ်ခုကို အမြန်ပြုလုပ်ပါ။',
      keywords: ['csv charts', 'csv ဂရပ်', 'chart from csv', 'graph csv'],
    },
    'mock-data-generator': {
      name: 'နမူနာဒေတာ ပြုလုပ်',
      summary: 'အတုအယောင် အမည်၊ လိပ်စာနှင့် အတန်းများကို JSON သို့မဟုတ် CSV အဖြစ် ပြုလုပ်ပါ။',
      keywords: ['mock data generator', 'နမူနာဒေတာ', 'fake data', 'test data', 'faker'],
    },
    'http-status-codes': {
      name: 'HTTP Status Code များ',
      summary: 'HTTP status code အားလုံးကို ရှာဖွေနိုင်သော ရည်ညွှန်းစာရင်း။',
      keywords: ['http status codes', 'http status code', '404', '500', 'http errors'],
    },
    'curl-to-code': {
      name: 'cURL မှ ကုဒ်',
      summary: 'cURL command ကို fetch၊ axios သို့မဟုတ် Python သို့ ပြောင်းပါ။',
      keywords: ['curl to code', 'curl to fetch', 'curl to python', 'curl ပြောင်း'],
    },
    // Color & Design
    'color-picker': {
      name: 'အရောင်ရွေးနှင့် ပြောင်း',
      summary: 'အရောင်တစ်ခုရွေးပြီး HEX၊ RGB၊ HSL၊ OKLCH စသည်တို့ကို ရယူပါ။',
      keywords: ['color picker', 'အရောင်ရွေး', 'color converter', 'အရောင်ပြောင်း', 'eyedropper', 'hex'],
    },
    'hex-to-rgb': {
      name: 'HEX မှ RGB',
      summary: 'HEX အရောင်ကုဒ်ကို RGB ပြောင်းပါ။',
      keywords: ['hex to rgb', 'hex rgb ပြောင်း', 'hex to rgb converter', 'rgb'],
    },
    'rgb-to-hex': {
      name: 'RGB မှ HEX',
      summary: 'RGB တန်ဖိုးများကို HEX အရောင်ကုဒ် ပြောင်းပါ။',
      keywords: ['rgb to hex', 'rgb hex ပြောင်း', 'rgb to hex converter', 'hex code'],
    },
    'hex-to-hsl': {
      name: 'HEX မှ HSL',
      summary: 'HEX အရောင်ကုဒ်ကို HSL ပြောင်းပါ။',
      keywords: ['hex to hsl', 'hex hsl ပြောင်း', 'hsl', 'hex to hsl converter'],
    },
    'oklch-converter': {
      name: 'OKLCH အရောင်ပြောင်း',
      summary: 'မည်သည့်အရောင်ကိုမဆို OKLCH၊ OKLAB နှင့် LCH သို့ ပြောင်းပါ။',
      keywords: ['oklch converter', 'oklch', 'oklab', 'lch', 'css color 4'],
    },
    'palette-generator': {
      name: 'အရောင် Palette ပြုလုပ်',
      summary: 'အရောင်တစ်ခုမှ ကိုက်ညီသော အရောင် palette များ ပြုလုပ်ပါ။',
      keywords: [
        'color palette generator',
        'palette ပြုလုပ်',
        'အရောင် palette',
        'color scheme',
        'complementary',
        'analogous',
      ],
    },
    'color-palette-from-image': {
      name: 'ပုံမှ အရောင်ထုတ်',
      summary: 'မည်သည့်ဓာတ်ပုံမှမဆို အဓိကအရောင်များကို ထုတ်ယူပါ။',
      keywords: ['color palette from image', 'ပုံမှ အရောင်', 'image colors', 'color extractor', 'dominant color'],
    },
    'gradient-generator': {
      name: 'CSS Gradient ပြုလုပ်',
      summary: 'linear၊ radial နှင့် conic gradient များ ဒီဇိုင်းဆွဲပြီး CSS ကို ကူးပါ။',
      keywords: ['css gradient', 'gradient generator', 'gradient ပြုလုပ်', 'linear gradient', 'conic gradient'],
    },
    'contrast-checker': {
      name: 'အရောင် Contrast စစ်',
      summary: 'စာသားနှင့် နောက်ခံအရောင်များကို WCAG AA နှင့် AAA အရ စစ်ပါ။',
      keywords: ['contrast checker', 'contrast စစ်', 'wcag', 'color contrast', 'accessibility'],
    },
    'color-shades-generator': {
      name: 'အရောင်အရင့်အနု ပြုလုပ်',
      summary: 'မည်သည့်အရောင်မှမဆို 50 မှ 950 အထိ အရင့်အနု စကေးတစ်ခု ပြုလုပ်ပါ။',
      keywords: [
        'color shades generator',
        'အရောင်အရင့်အနု',
        'tints and shades',
        'tailwind colors',
        'color scale',
      ],
    },
    'random-color-generator': {
      name: 'ကျပန်းအရောင်',
      summary: 'သာယာသော ကျပန်းအရောင်များ ပြုလုပ်ပါ။',
      keywords: ['random color generator', 'ကျပန်းအရောင်', 'random hex', 'random color'],
    },
    'box-shadow-generator': {
      name: 'CSS Box Shadow ပြုလုပ်',
      summary: 'အလွှာလိုက် ချောမွေ့သော box shadow များကို ဆောက်ပြီး CSS ကို ကူးပါ။',
      keywords: ['box shadow generator', 'css shadow', 'box shadow', 'drop shadow', 'အရိပ်ပြုလုပ်'],
    },
    'glassmorphism-generator': {
      name: 'Glassmorphism CSS ပြုလုပ်',
      summary: 'backdrop blur ဖြင့် frosted glass (မှုန်ဝါးဖန်) effect များ ပြုလုပ်ပါ။',
      keywords: ['glassmorphism generator', 'glassmorphism', 'frosted glass', 'backdrop filter', 'glass ui'],
    },
    'px-to-rem': {
      name: 'PX မှ REM ပြောင်း',
      summary: 'ပစ်ဆယ်လ်ကို rem သို့ ပြောင်းပြီး rem ကို ပစ်ဆယ်လ်သို့ ပြန်ပြောင်းပါ။',
      keywords: ['px to rem', 'px rem ပြောင်း', 'rem to px', 'css units'],
    },
    'type-scale-calculator': {
      name: 'စာလုံးအရွယ်စကေးတွက်',
      summary: 'အခြေခံအရွယ်နှင့် အချိုးမှ modular font-size စကေးတစ်ခု ပြုလုပ်ပါ။',
      keywords: ['type scale', 'စာလုံးအရွယ်စကေး', 'modular scale', 'font size scale', 'typography'],
    },
    // QR & Generators
    'qr-code-generator': {
      name: 'QR ကုဒ်ပြုလုပ်',
      summary: 'လင့်ခ်၊ စာသား၊ Wi-Fi၊ အဆက်အသွယ်နှင့် အခြားအတွက် QR ကုဒ်များ ပြုလုပ်ပါ။ SVG အဖြစ် ဒေါင်းလုဒ်လုပ်နိုင်သည်။',
      keywords: ['qr code', 'qr code ပြုလုပ်', 'qr generator', 'qr maker', 'create qr', 'အခမဲ့ qr'],
    },
    'url-qr-code': {
      name: 'URL QR ကုဒ်',
      summary: 'ဝက်ဘ်လိပ်စာတစ်ခုကို QR ကုဒ်အဖြစ် ပြောင်းပါ။',
      keywords: ['url qr code', 'link qr', 'လင့်ခ် qr', 'website qr'],
    },
    'wifi-qr-code': {
      name: 'Wi-Fi QR ကုဒ်',
      summary: 'QR ကုဒ်စကင်ဖတ်ခြင်းဖြင့် ဧည့်သည်များကို သင့် Wi-Fi ချိတ်ဆက်စေပါ။',
      keywords: ['wifi qr code', 'wifi qr', 'wifi စကားဝှက် qr', 'wireless qr'],
    },
    'vcard-qr-code': {
      name: 'vCard QR ကုဒ်',
      summary: 'သင့်အဆက်အသွယ်အချက်အလက်များကို QR ကုဒ်ဖြင့် မျှဝေပါ။',
      keywords: ['vcard qr code', 'contact qr', 'business card qr', 'အဆက်အသွယ် qr'],
    },
    'email-qr-code': {
      name: 'အီးမေးလ် QR ကုဒ်',
      summary: 'ပို့ရန်အဆင်သင့် အီးမေးလ်ကို ဖွင့်ပေးသော QR ကုဒ် ပြုလုပ်ပါ။',
      keywords: ['email qr code', 'အီးမေးလ် qr', 'mailto qr'],
    },
    'sms-qr-code': {
      name: 'SMS QR ကုဒ်',
      summary: 'စာတိုပို့ရန် ဖွင့်ပေးသော QR ကုဒ် ပြုလုပ်ပါ။',
      keywords: ['sms qr code', 'sms qr', 'စာတို qr', 'text message qr'],
    },
    'qr-code-scanner': {
      name: 'QR ကုဒ်စကင်န်',
      summary: 'QR ကုဒ်ကို ကင်မရာဖြင့် သို့မဟုတ် ပုံမှ စကင်ဖတ်ပါ။',
      keywords: ['qr code scanner', 'qr စကင်န်', 'qr reader', 'scan qr', 'qr ဖတ်'],
    },
    'invoice-generator': {
      name: 'ငွေတောင်းခံလွှာ ပြုလုပ်',
      summary: 'အခွန်နှင့် လျှော့ဈေးပါ ပစ္စည်းအလိုက် ငွေတောင်းခံလွှာ ပြုလုပ်ပါ။ သင့်စက်ပေါ်တွင်သာ သိမ်းသည်။',
      keywords: ['invoice generator', 'ငွေတောင်းခံလွှာ', 'invoice maker', 'free invoice', 'billing'],
    },
    'receipt-generator': {
      name: 'ပြေစာ ပြုလုပ်',
      summary: 'ရိုးရိုးပြေစာတစ်ခု ပြုလုပ်ပါ။',
      keywords: ['receipt generator', 'ပြေစာ ပြုလုပ်', 'receipt maker', 'ဘောက်ချာ'],
    },
    'wheel-spinner': {
      name: 'ဘီးလှည့်',
      summary: 'အမည်များ သို့မဟုတ် ရွေးစရာများပါ ဘီးကို လှည့်ပြီး မျှတသော ကျပန်းအနိုင်ရသူကို ရယူပါ။',
      keywords: ['wheel spinner', 'ဘီးလှည့်', 'spin the wheel', 'random picker wheel', 'name picker'],
    },
    'random-name-picker': {
      name: 'ကျပန်းအမည်ရွေး',
      summary: 'စာရင်းတစ်ခုမှ အမည်တစ်ခု သို့မဟုတ် အများအပြားကို ကျပန်းရွေးပါ။',
      keywords: ['random name picker', 'ကျပန်းအမည်ရွေး', 'random picker', 'raffle', 'giveaway'],
    },
    'random-number-generator': {
      name: 'ကျပန်းဂဏန်း ပြုလုပ်',
      summary: 'နှစ်သက်ရာအပိုင်းအခြားတွင် ထပ်သော သို့မဟုတ် မထပ်သော ကျပန်းဂဏန်းများ။',
      keywords: ['random number generator', 'ကျပန်းဂဏန်း', 'rng', 'random integer', 'lottery numbers'],
    },
    'dice-roller': {
      name: 'အန်စာတုံးပစ်',
      summary: 'd6၊ d20 သို့မဟုတ် 3d8+2 ကဲ့သို့ မည်သည့်အန်စာတုံးကိုမဆို ပစ်ပါ။',
      keywords: ['dice roller', 'အန်စာတုံးပစ်', 'roll dice', 'd20', 'dnd dice'],
    },
    'coin-flip': {
      name: 'ဒင်္ဂါးလှန်',
      summary: 'မျှတသော ဒင်္ဂါးပြားကို တစ်ကြိမ် သို့မဟုတ် အကြိမ်များစွာ လှန်ပါ။',
      keywords: ['coin flip', 'ဒင်္ဂါးလှန်', 'ပန်းလား ခေါင်းလား', 'heads or tails', 'flip a coin'],
    },
    'team-generator': {
      name: 'ကျပန်းအသင်းခွဲ',
      summary: 'အမည်စာရင်းကို မျှတသော ကျပန်းအသင်းများအဖြစ် ခွဲပါ။',
      keywords: ['team generator', 'အသင်းခွဲ', 'random team generator', 'team picker', 'random groups'],
    },
    'utm-link-builder': {
      name: 'UTM လင့်ခ် ပြုလုပ်',
      summary: 'မည်သည့်လင့်ခ်ကိုမဆို UTM tracking parameter များ ထည့်ပါ။',
      keywords: ['utm builder', 'utm link builder', 'utm လင့်ခ်', 'campaign url', 'tracking link'],
    },
    'tracking-link-cleaner': {
      name: 'Tracking လင့်ခ် သန့်ရှင်း',
      summary: 'လင့်ခ်များမှ utm_၊ fbclid နှင့် gclid tracking ကို ဖယ်ပါ။',
      keywords: ['tracking link cleaner', 'tracking ဖယ်', 'remove utm', 'clean url', 'strip tracking'],
    },
    'calendar-event-generator': {
      name: 'ပြက္ခဒိန်အစီအစဉ် (ICS) ပြုလုပ်',
      summary: 'မည်သည့်ပြက္ခဒိန်ထဲမဆို ပွဲတစ်ခု ထည့်ပေးသော .ics ဖိုင် ပြုလုပ်ပါ။',
      keywords: ['ics generator', 'ပြက္ခဒိန် ics', 'ics file', 'add to calendar', 'icalendar'],
    },
    'barcode-generator': {
      name: 'ဘားကုဒ် ပြုလုပ်',
      summary: 'Code 128၊ EAN နှင့် UPC ဘားကုဒ်များ ပြုလုပ်ပါ။',
      keywords: ['barcode generator', 'ဘားကုဒ်', 'barcode ပြုလုပ်', 'ean', 'upc'],
    },
    'signature-maker': {
      name: 'လက်မှတ်ပြုလုပ်',
      summary: 'လက်မှတ်ကို ရေးဆွဲ သို့မဟုတ် ရိုက်ထည့်ပြီး ပွင့်လင်းမြင်သာသော PNG ဒေါင်းလုဒ်လုပ်ပါ။',
      keywords: ['signature maker', 'လက်မှတ်ပြုလုပ်', 'signature generator', 'e-signature', 'electronic signature'],
    },
    // Privacy & Security
    'password-generator': {
      name: 'စကားဝှက် ပြုလုပ်',
      summary: 'သင့်ဘရောက်ဇာ၏ လုံခြုံသော ကျပန်းပြုလုပ်စနစ်ဖြင့် ခိုင်မာသော ကျပန်းစကားဝှက်များ ပြုလုပ်ပါ။',
      keywords: [
        'password generator',
        'စကားဝှက် ပြုလုပ်',
        'strong password',
        'random password',
        'secure password',
      ],
    },
    'password-strength-checker': {
      name: 'စကားဝှက်ခိုင်မာမှု စစ်',
      summary: 'စကားဝှက်တစ်ခု ဘယ်လောက်ခံနိုင်သည်ကို ဘယ်နေရာသို့မှ မပို့ဘဲ သိပါ။',
      keywords: [
        'password strength checker',
        'စကားဝှက် ခိုင်မာမှု',
        'password checker',
        'password test',
        'how strong',
      ],
    },
    'passphrase-generator': {
      name: 'Passphrase ပြုလုပ်',
      summary: 'ကျပန်းစကားလုံးများမှ မှတ်ရလွယ်သော passphrase များ ပြုလုပ်ပါ။',
      keywords: [
        'passphrase generator',
        'passphrase ပြုလုပ်',
        'diceware',
        'word password',
        'memorable password',
      ],
    },
    'api-key-generator': {
      name: 'API Key နှင့် Secret ပြုလုပ်',
      summary: 'hex၊ Base64 သို့မဟုတ် အက္ခရာနှင့်ဂဏန်းဖြင့် ကျပန်း token များ ပြုလုပ်ပါ။',
      keywords: ['api key generator', 'api key ပြုလုပ်', 'token generator', 'secret key', 'random hex'],
    },
    'text-encryptor': {
      name: 'စာသား ကုဒ်ဝှက်နှင့် ဖြေ',
      summary: 'AES-256 ဖြင့် စကားဝှက်ခံ၍ မက်ဆေ့ချ်ကို ကုဒ်ဝှက်ပါ။ အွန်လိုင်းသို့ ဘာမှ မပို့ပါ။',
      keywords: ['text encrypt', 'စာသား ကုဒ်ဝှက်', 'aes encryption', 'encrypt text', 'decrypt text'],
    },
    'file-encryptor': {
      name: 'ဖိုင် ကုဒ်ဝှက်နှင့် ဖြေ',
      summary: 'AES-256 ဖြင့် မည်သည့်ဖိုင်ကိုမဆို ဘရောက်ဇာထဲမှာပင် စကားဝှက်ခံ၍ လော့ခ်ချပါ။',
      keywords: ['file encrypt', 'ဖိုင် ကုဒ်ဝှက်', 'encrypt file', 'password protect file', 'decrypt file'],
    },
    'metadata-cleaner': {
      name: 'မက်တာဒေတာ သန့်ရှင်း',
      summary: 'ပုံများ၊ PDF များနှင့် Office ဖိုင်များမှ ဖုံးကွယ်ထားသော metadata ကို ဖယ်ပါ။',
      keywords: ['metadata cleaner', 'metadata ဖယ်', 'remove metadata', 'clean file', 'ဖိုင် သန့်ရှင်း'],
    },
    'browser-privacy-check': {
      name: 'ဘရောက်ဇာ ကိုယ်ရေးကိုယ်တာ စစ်',
      summary: 'သင့်ဘရောက်ဇာက သင့်အကြောင်း ဘာတွေ ဖော်ပြနေသည်ကို ကြည့်ပါ။',
      keywords: ['browser privacy check', 'ဘရောက်ဇာ ကိုယ်ရေးကိုယ်တာ', 'browser fingerprint', 'what is my browser'],
    },
    'network-proof-badge': {
      name: 'အပ်လုဒ်မလုပ်ကြောင်း သက်သေ',
      summary: 'ကိရိယာတစ်ခုသုံးနေစဉ် ဘာမှ အပ်လုဒ်မလုပ်ကြောင်း တိုက်ရိုက်သက်သေ။',
      keywords: ['network proof', 'အပ်လုဒ် မလုပ်ဘူး', 'no upload', 'privacy proof'],
    },
    // Time & Focus
    'pomodoro-timer': {
      name: 'Pomodoro အချိန်မှတ်',
      summary: 'အာရုံစူးစိုက်ချိန်နှင့် အနားယူချိန် စက်ဝန်းများကို ဘရောက်ဇာထဲမှာပင် တစ်ခုပြီးတိုင်း အသံပေးပါသည်။',
      keywords: ['pomodoro timer', 'pomodoro', 'pomodoro technique', 'focus timer', 'study timer'],
    },
    'countdown-timer': {
      name: 'နောက်ပြန်ရေတွက်',
      summary: 'ရက်စွဲတစ်ခုအထိ နောက်ပြန်ရေတွက်ပြီး ပွဲအမည်ပါ လင့်ခ်ကို မျှဝေပါ။',
      keywords: ['countdown timer', 'နောက်ပြန်ရေတွက်', 'countdown to date', 'days until', 'event countdown'],
    },
    'online-timer': {
      name: 'အွန်လိုင်း အချိန်မှတ်',
      summary: 'မိနစ် သို့မဟုတ် နာရီဖြင့် အချိန်မှတ်ပါ။ ခဏရပ်နိုင်ပြီး နှိုးစက်ပါဝင်သည်။',
      keywords: ['online timer', 'အချိန်မှတ်', 'timer', 'alarm timer', 'set a timer'],
    },
    'world-clock': {
      name: 'ကမ္ဘာ့နာရီ',
      summary: 'မည်သည့်မြို့များ၏ အချိန်ကိုမဆို တစ်ပြိုင်နက် ဘေးချင်းကပ်၍ ကြည့်ပါ။',
      keywords: ['world clock', 'ကမ္ဘာ့နာရီ', 'time in cities', 'current time', 'အချိန် မြို့များ'],
    },
    'time-zone-converter': {
      name: 'အချိန်ဇုန်ပြောင်း',
      summary: 'အချိန်တစ်ခုကို ဇုန်တစ်ခုမှ တစ်ခုသို့ ပြောင်းပါ။ နွေရာသီအချိန်ကိုပါ ထည့်သွင်းတွက်ချက်သည်။',
      keywords: [
        'time zone converter',
        'အချိန်ဇုန်ပြောင်း',
        'timezone converter',
        'gmt converter',
        'convert time',
      ],
    },
    'meeting-planner': {
      name: 'အစည်းအဝေး စီစဉ်',
      summary: 'အချိန်ဇုန်များကြားတွင် လူတိုင်းအဆင်ပြေသော နာရီများကို ရှာပါ။',
      keywords: [
        'meeting planner',
        'အစည်းအဝေး စီစဉ်',
        'best time to meet',
        'overlap hours',
        'schedule across timezones',
      ],
    },
    stopwatch: {
      name: 'စတော့ဝါ့ချ်',
      summary: 'နောက်ခံတွင်လည်း ဆက်ရေတွက်ပြီး လက်ပ်များပါသော စတော့ဝါ့ချ်။',
      keywords: ['stopwatch', 'စတော့ဝါ့ချ်', 'online stopwatch', 'lap timer', 'timer with laps'],
    },
    'scratchpad-notes': {
      name: 'မှတ်စုစာရွက်',
      summary: 'ရိုက်နေစဉ် သိမ်းသော မှတ်စုများကို markdown ဖြင့် ရေးပါ။ သင့်စက်မှ ဘယ်တော့မှ မထွက်ပါ။',
      keywords: ['scratchpad notes', 'မှတ်စု', 'online notes', 'quick notes', 'notepad'],
    },
    'todo-kanban-board': {
      name: 'အလုပ်စာရင်းနှင့် Kanban',
      summary: 'သင့်စက်ပေါ်တွင်ရှိသော ဘုတ်တစ်ခုပေါ်၌ အလုပ်များကို ကော်လံအလိုက် ရွှေ့ပါ။',
      keywords: ['kanban board', 'kanban', 'to do list', 'အလုပ်စာရင်း', 'task board'],
    },
    'ambient-sounds': {
      name: 'အာရုံစူးစိုက် နောက်ခံအသံ',
      summary: 'အာရုံစူးစိုက်ရန် ကူညီသော မိုးသံ၊ noise နှင့် binaural beats များ။',
      keywords: ['ambient sounds', 'နောက်ခံအသံ', 'white noise', 'rain sounds', 'binaural beats', 'focus music'],
    },
  },
}
