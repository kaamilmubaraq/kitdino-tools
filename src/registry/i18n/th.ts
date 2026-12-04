import type { RegistryTranslation } from './types'

export const th: RegistryTranslation = {
  categories: {
    pdf: { name: 'PDF', blurb: 'รวม แยก บีบอัด และเซ็น PDF' },
    image: { name: 'รูปภาพ', blurb: 'แปลง บีบอัด ปรับขนาด และแต่งรูปถ่าย' },
    media: { name: 'วิดีโอและเสียง', blurb: 'ตัด แปลง และบีบอัดวิดีโอและเสียง' },
    convert: { name: 'แปลงไฟล์และ ZIP', blurb: 'เปลี่ยนรูปแบบไฟล์ และบีบอัดหรือแตกไฟล์ ZIP' },
    writing: { name: 'การเขียน', blurb: 'นับ เปรียบเทียบ จัดรูปแบบ และอ้างอิงข้อความ' },
    latex: { name: 'LaTeX', blurb: 'เขียน คอมไพล์ และดูตัวอย่าง LaTeX ในเบราว์เซอร์' },
    study: { name: 'การเรียน', blurb: 'เกรด แฟลชการ์ด และตัวช่วยเรียน' },
    calc: { name: 'เครื่องคิดเลข', blurb: 'คณิตศาสตร์ หน่วย เปอร์เซ็นต์ และวันที่' },
    dev: { name: 'นักพัฒนาและข้อมูล', blurb: 'JSON ตัวเข้ารหัส แฮช และอื่นๆ' },
    color: { name: 'สีและดีไซน์', blurb: 'เลือก แปลง และตรวจสี' },
    generate: { name: 'QR และตัวสร้าง', blurb: 'คิวอาร์โค้ด ใบแจ้งหนี้ และตัวสุ่มเลือก' },
    privacy: { name: 'ความเป็นส่วนตัวและความปลอดภัย', blurb: 'รหัสผ่านและไฟล์ส่วนตัว' },
    time: { name: 'เวลาและสมาธิ', blurb: 'ตัวจับเวลา เขตเวลา และโน้ต' },
  },
  tools: {
    'document-scanner': {
      name: 'สแกนเอกสาร',
      summary: 'สแกนกระดาษด้วยกล้อง ปรับหน้าให้เรียบ แต่งภาพให้คมชัด แล้วบันทึกเป็น PDF ไฟล์เดียว',
      keywords: ['สแกนเอกสาร', 'สแกนเอกสารด้วยมือถือ', 'สแกนเป็น pdf', 'ถ่ายรูปเป็น pdf', 'สแกนใบเสร็จ'],
    },
    'speech-to-text': {
      name: 'เสียงเป็นข้อความ',
      summary: 'แปลงเสียงบรรยาย บันทึกเสียง และวิดีโอเป็นข้อความพร้อมเวลา ทำงานบนอุปกรณ์ของคุณ',
      keywords: ['ถอดเสียงเป็นข้อความ', 'แปลงเสียงเป็นข้อความ', 'วิดีโอเป็นข้อความ', 'ถอดเทปคำบรรยาย', 'สร้างคำบรรยาย'],
    },
    // PDF
    'merge-pdf': {
      name: 'รวม PDF',
      summary: 'รวมไฟล์ PDF หลายไฟล์เป็นไฟล์เดียว เรียงลำดับได้ตามต้องการ',
      keywords: ['รวมไฟล์ pdf', 'รวม pdf ฟรี', 'ต่อ pdf', 'รวมไฟล์ pdf ออนไลน์', 'เชื่อมไฟล์ pdf'],
    },
    'split-pdf': {
      name: 'แยก PDF',
      summary: 'แบ่ง PDF ตามช่วงหน้า ทุก N หน้า หรือแยกเป็นหนึ่งไฟล์ต่อหน้า',
      keywords: ['แยกไฟล์ pdf', 'ตัด pdf', 'แบ่ง pdf', 'แยกหน้า pdf ฟรี', 'pdf แยกไฟล์'],
    },
    'organize-pdf': {
      name: 'จัดเรียง PDF',
      summary: 'เรียงใหม่ หมุน ลบ และทำสำเนาหน้า PDF บนตารางหน้า',
      keywords: ['จัดหน้า pdf', 'จัดเรียงหน้า pdf', 'จัดการหน้า pdf', 'สลับหน้า pdf'],
    },
    'reorder-pdf-pages': {
      name: 'สลับลำดับหน้า PDF',
      summary: 'ลากหน้าของ PDF เพื่อเรียงลำดับใหม่',
      keywords: ['เรียงหน้า pdf ใหม่', 'สลับหน้า pdf', 'ย้ายหน้า pdf', 'เปลี่ยนลำดับหน้า pdf'],
    },
    'rotate-pdf': {
      name: 'หมุน PDF',
      summary: 'หมุนทุกหน้าหรือบางหน้าของ PDF 90, 180 หรือ 270 องศา',
      keywords: ['หมุนหน้า pdf', 'กลับหน้า pdf', 'pdf กลับด้าน', 'หมุนไฟล์ pdf ฟรี'],
    },
    'delete-pdf-pages': {
      name: 'ลบหน้า PDF',
      summary: 'ลบหน้าที่ไม่ต้องการออกจาก PDF',
      keywords: ['ลบหน้า pdf', 'ลบหน้า pdf ฟรี', 'ตัดหน้า pdf ออก', 'เอาหน้า pdf ออก'],
    },
    'extract-pdf-pages': {
      name: 'ดึงหน้า PDF',
      summary: 'บันทึกเฉพาะหน้าที่เลือกเป็น PDF ใหม่',
      keywords: ['ดึงหน้า pdf', 'แยกบางหน้า pdf', 'เลือกหน้า pdf', 'ตัดบางหน้า pdf'],
    },
    'add-page-numbers-to-pdf': {
      name: 'ใส่เลขหน้า PDF',
      summary: 'ใส่เลขหน้าแบบ 3 / 10, i, ii, iii หรือ A, B, C ในตำแหน่งที่ต้องการ',
      keywords: ['ใส่เลขหน้า pdf', 'ใส่เลขหน้า', 'เพิ่มเลขหน้า pdf', 'pdf ใส่เลขหน้าฟรี'],
    },
    'watermark-pdf': {
      name: 'ใส่ลายน้ำ PDF',
      summary: 'ประทับข้อความหรือโลโก้บนหน้า PDF ปรับความทึบและมุมได้',
      keywords: ['ใส่ลายน้ำ pdf', 'ลายน้ำ pdf', 'เพิ่มลายน้ำ pdf', 'ประทับตรา pdf'],
    },
    'reverse-pdf-pages': {
      name: 'กลับลำดับหน้า PDF',
      summary: 'กลับลำดับหน้าของ PDF ให้หน้าสุดท้ายมาก่อน',
      keywords: ['กลับหน้า pdf', 'เรียงหน้า pdf ย้อนกลับ', 'pdf กลับลำดับ', 'สลับหน้าหลังไปหน้า'],
    },
    'n-up-pdf': {
      name: 'PDF หลายหน้าต่อแผ่น',
      summary: 'พิมพ์ PDF 2, 4, 6 หรือ 9 หน้าลงบนกระดาษแผ่นเดียวเพื่อประหยัดกระดาษ',
      keywords: ['พิมพ์ pdf หลายหน้าต่อแผ่น', 'พิมพ์ 2 หน้าต่อแผ่น', 'ย่อ pdf พิมพ์ประหยัดกระดาษ', 'n-up pdf'],
    },
    'pdf-to-booklet': {
      name: 'PDF เป็นเล่มพับ',
      summary: 'จัดลำดับหน้าให้พิมพ์สองหน้าแล้วพับเป็นเล่มได้',
      keywords: ['ทำเล่มพับ pdf', 'พิมพ์เป็นเล่ม pdf', 'booklet pdf', 'พิมพ์หนังสือพับครึ่ง'],
    },
    'flatten-pdf': {
      name: 'แบน PDF',
      summary: 'เปลี่ยนช่องฟอร์มเป็นเนื้อหาหน้าธรรมดา จะได้ไม่มีใครแก้ไขได้',
      keywords: ['แบน pdf', 'ล็อกฟอร์ม pdf', 'ทำ pdf แก้ไขไม่ได้', 'flatten pdf'],
    },
    'split-pdf-odd-even': {
      name: 'แยก PDF หน้าคี่และหน้าคู่',
      summary: 'บันทึกหน้าคี่และหน้าคู่ของ PDF เป็นสองไฟล์',
      keywords: ['แยกหน้าคี่หน้าคู่ pdf', 'pdf หน้าคี่', 'pdf หน้าคู่', 'พิมพ์สองหน้า pdf'],
    },
    'bates-numbering-pdf': {
      name: 'ใส่เลข Bates ใน PDF',
      summary: 'ประทับเลขเอกสารต่อเนื่อง เช่น DOC-000123 บนทุกหน้า',
      keywords: ['เลข bates', 'ใส่เลขเอกสาร pdf', 'ใส่เลขรันนิ่ง pdf', 'bates number pdf'],
    },
    'image-to-pdf': {
      name: 'รูปภาพเป็น PDF',
      summary: 'แปลงรูป JPG, PNG และ WebP เป็น PDF ไฟล์เดียว',
      keywords: ['แปลงรูปเป็น pdf', 'รวมรูปเป็น pdf', 'รูปเป็น pdf ฟรี', 'ภาพเป็น pdf'],
    },
    'jpg-to-pdf': {
      name: 'JPG เป็น PDF',
      summary: 'แปลงรูป JPG เป็น PDF เลือกขนาดหน้าและขอบได้',
      keywords: ['แปลง jpg เป็น pdf', 'jpg to pdf', 'รูป jpg เป็น pdf ฟรี', 'แปลงรูปถ่ายเป็น pdf'],
    },
    'png-to-pdf': {
      name: 'PNG เป็น PDF',
      summary: 'แปลงรูป PNG เป็น PDF เลือกขนาดหน้าและขอบได้',
      keywords: ['แปลง png เป็น pdf', 'png to pdf', 'รูป png เป็น pdf ฟรี', 'แปลงภาพ png เป็น pdf'],
    },
    'pdf-to-jpg': {
      name: 'PDF เป็น JPG',
      summary: 'บันทึกแต่ละหน้าของ PDF เป็นรูป JPG ในไฟล์ ZIP',
      keywords: ['แปลง pdf เป็น jpg', 'pdf to jpg', 'pdf เป็นรูปภาพ', 'แปลง pdf เป็นรูป ฟรี'],
    },
    'pdf-to-png': {
      name: 'PDF เป็น PNG',
      summary: 'บันทึกแต่ละหน้าของ PDF เป็นรูป PNG คมชัดในไฟล์ ZIP',
      keywords: ['แปลง pdf เป็น png', 'pdf to png', 'pdf เป็นภาพ png', 'แปลง pdf เป็นรูปคมชัด'],
    },
    'pdf-to-webp': {
      name: 'PDF เป็น WebP',
      summary: 'บันทึกแต่ละหน้าของ PDF เป็นรูป WebP ขนาดเล็กในไฟล์ ZIP',
      keywords: ['แปลง pdf เป็น webp', 'pdf to webp', 'pdf เป็นรูป webp', 'แปลง pdf เป็นรูปไฟล์เล็ก'],
    },
    'unlock-pdf': {
      name: 'ปลดล็อก PDF',
      summary: 'ลบรหัสผ่านของ PDF หรือข้อจำกัดการพิมพ์และการคัดลอก',
      keywords: ['ปลดล็อก pdf', 'ลบรหัสผ่าน pdf', 'เอารหัส pdf ออก', 'ปลดล็อกไฟล์ pdf ฟรี', 'แก้ pdf คัดลอกไม่ได้'],
    },
    'protect-pdf': {
      name: 'ใส่รหัสผ่าน PDF',
      summary: 'ล็อก PDF ด้วยรหัสผ่านและการเข้ารหัส AES-256',
      keywords: ['ใส่รหัส pdf', 'ตั้งรหัสผ่าน pdf', 'ล็อก pdf', 'เข้ารหัส pdf', 'ป้องกันไฟล์ pdf'],
    },
    'compress-pdf': {
      name: 'ย่อไฟล์ PDF',
      summary: 'ทำให้ PDF เล็กลง ทั้งแบบไม่เสียคุณภาพ บีบรูปแรงขึ้น หรือตามขนาดที่ต้องการ',
      keywords: ['ลดขนาดไฟล์ pdf', 'บีบอัด pdf', 'ย่อ pdf', 'ลดไฟล์ pdf ฟรี', 'ทำให้ pdf เล็กลง'],
    },
    'compress-pdf-to-1mb': {
      name: 'ย่อ PDF ให้ไม่เกิน 1 MB',
      summary: 'ย่อ PDF ให้เล็กกว่า 1 MB สำหรับแบบฟอร์มและการอัปโหลด',
      keywords: ['ลดไฟล์ pdf ไม่เกิน 1mb', 'ย่อ pdf 1mb', 'ลดขนาด pdf ให้ต่ำกว่า 1 เมกะ', 'pdf ไม่เกิน 1 mb'],
    },
    'compress-pdf-to-200kb': {
      name: 'ย่อ PDF ให้ไม่เกิน 200 KB',
      summary: 'ย่อ PDF ให้เล็กกว่า 200 KB สำหรับเว็บที่จำกัดขนาดไฟล์เข้มงวด',
      keywords: ['ลดไฟล์ pdf ไม่เกิน 200kb', 'ย่อ pdf 200kb', 'pdf ไม่เกิน 200 kb', 'ลดขนาด pdf สมัครงาน'],
    },
    'pdf-to-text': {
      name: 'PDF เป็นข้อความ',
      summary: 'คัดลอกข้อความที่เลือกได้ออกจาก PDF ทีละหน้า',
      keywords: ['แปลง pdf เป็นข้อความ', 'ดึงข้อความจาก pdf', 'pdf to text', 'คัดลอกข้อความ pdf', 'pdf เป็น txt'],
    },
    'sign-pdf': {
      name: 'เซ็น PDF',
      summary: 'วาดหรืออัปโหลดลายเซ็นแล้ววางบนหน้า PDF',
      keywords: ['เซ็น pdf', 'เซ็นเอกสาร pdf ออนไลน์', 'ใส่ลายเซ็น pdf', 'เซ็นชื่อ pdf ฟรี'],
    },
    'edit-pdf-metadata': {
      name: 'แก้ไขข้อมูล PDF',
      summary: 'ดูและแก้ไขชื่อเรื่อง ผู้เขียน และหัวเรื่องของ PDF',
      keywords: ['แก้ไขเมทาดาตา pdf', 'เปลี่ยนชื่อผู้เขียน pdf', 'แก้คุณสมบัติ pdf', 'แก้ชื่อเรื่อง pdf'],
    },
    'remove-pdf-metadata': {
      name: 'ลบข้อมูลซ่อนใน PDF',
      summary: 'ลบชื่อผู้เขียน ซอฟต์แวร์ และวันที่ออกจาก PDF ก่อนแชร์',
      keywords: ['ลบเมทาดาตา pdf', 'ลบข้อมูลผู้เขียน pdf', 'ล้างข้อมูล pdf', 'ลบประวัติไฟล์ pdf'],
    },
    'pdf-page-counter': {
      name: 'นับหน้า PDF',
      summary: 'นับจำนวนหน้าของ PDF และดูขนาดหน้า',
      keywords: ['นับหน้า pdf', 'pdf มีกี่หน้า', 'ดูจำนวนหน้า pdf', 'เช็คจำนวนหน้า pdf'],
    },
    'pdf-to-word': {
      name: 'PDF เป็น Word',
      summary: 'แปลง PDF เป็นเอกสาร Word ที่แก้ไขได้ (ข้อความและเลย์เอาต์พื้นฐาน)',
      keywords: [
        'แปลง pdf เป็น word',
        'pdf to word',
        'pdf เป็น docx',
        'แปลงไฟล์ pdf เป็น word ฟรี',
        'แปลง pdf แก้ไขได้',
      ],
    },
    'word-to-pdf': {
      name: 'Word เป็น PDF',
      summary: 'แปลงเอกสาร Word เป็น PDF',
      keywords: ['แปลง word เป็น pdf', 'word to pdf', 'docx เป็น pdf', 'แปลงไฟล์ word เป็น pdf ฟรี'],
    },
    'ocr-pdf': {
      name: 'OCR PDF',
      summary: 'ทำให้ PDF ที่สแกนมาค้นหาและคัดลอกได้ อ่านได้ 17 ภาษาบนอุปกรณ์',
      keywords: ['ocr pdf', 'แปลง pdf สแกนเป็นข้อความ', 'pdf สแกนค้นหาได้', 'อ่านข้อความจาก pdf สแกน'],
    },
    'pdf-editor': {
      name: 'แก้ไข PDF',
      summary: 'แก้ไขข้อความใน PDF ทำเครื่องหมาย เซ็น ปิดทับข้อมูลส่วนตัว และเรียงหน้า',
      keywords: ['แก้ไข pdf', 'แก้ pdf ออนไลน์', 'โปรแกรมแก้ไข pdf ฟรี', 'พิมพ์ลงใน pdf', 'แก้ข้อความ pdf'],
    },
    'crop-pdf': {
      name: 'ครอป PDF',
      summary: 'ตัดขอบของหน้า PDF ออก',
      keywords: ['ครอป pdf', 'ตัดขอบ pdf', 'ตัดขอบขาว pdf', 'ครอปหน้า pdf ฟรี'],
    },
    'redact-pdf': {
      name: 'ปิดทับข้อมูลใน PDF',
      summary: 'ปิดทับข้อความและบริเวณส่วนตัวใน PDF ด้วยสีดำอย่างถาวร',
      keywords: ['ปิดทับข้อมูล pdf', 'ขีดดำ pdf', 'ปิดข้อมูลส่วนตัว pdf', 'redact pdf', 'เซ็นเซอร์ pdf'],
    },
    'compare-pdfs': {
      name: 'เปรียบเทียบ PDF',
      summary: 'ดูคำและหน้าที่เปลี่ยนไประหว่าง PDF สองฉบับ',
      keywords: ['เปรียบเทียบ pdf', 'เทียบไฟล์ pdf', 'หาความต่าง pdf', 'compare pdf'],
    },
    // Image
    'image-converter': {
      name: 'แปลงไฟล์รูปภาพ',
      summary: 'แปลงระหว่าง JPG, PNG, WebP, AVIF, BMP และ ICO ไม่มีการอัปโหลด',
      keywords: ['แปลงไฟล์รูป', 'แปลงนามสกุลรูปภาพ', 'เปลี่ยนไฟล์รูป', 'image converter', 'แปลงรูปออนไลน์'],
    },
    'heic-to-jpg': {
      name: 'HEIC เป็น JPG',
      summary: 'แปลงรูป HEIC จาก iPhone เป็น JPG ที่เปิดได้ทุกที่',
      keywords: ['แปลง heic เป็น jpg', 'heic to jpg', 'รูป iphone เป็น jpg', 'เปิดไฟล์ heic', 'แปลง heic ฟรี'],
    },
    'heic-to-png': {
      name: 'HEIC เป็น PNG',
      summary: 'แปลงรูป HEIC จาก iPhone เป็น PNG แบบไม่สูญเสียคุณภาพ',
      keywords: ['แปลง heic เป็น png', 'heic to png', 'รูป iphone เป็น png', 'heic เป็น png ฟรี'],
    },
    'png-to-jpg': {
      name: 'PNG เป็น JPG',
      summary: 'แปลง PNG เป็น JPG ที่เล็กกว่า พร้อมสีพื้นหลังแทนส่วนโปร่งใส',
      keywords: ['แปลง png เป็น jpg', 'png to jpg', 'แปลงไฟล์ png เป็น jpg ฟรี', 'png เป็น jpeg'],
    },
    'jpg-to-png': {
      name: 'JPG เป็น PNG',
      summary: 'แปลงรูป JPG เป็น PNG แบบไม่สูญเสียคุณภาพ',
      keywords: ['แปลง jpg เป็น png', 'jpg to png', 'jpeg เป็น png', 'แปลงไฟล์ jpg เป็น png ฟรี'],
    },
    'webp-to-jpg': {
      name: 'WebP เป็น JPG',
      summary: 'แปลงรูป WebP เป็น JPG ที่ใช้ได้ในทุกแอป',
      keywords: ['แปลง webp เป็น jpg', 'webp to jpg', 'เปิดไฟล์ webp', 'webp เป็น jpeg ฟรี'],
    },
    'webp-to-png': {
      name: 'WebP เป็น PNG',
      summary: 'แปลงรูป WebP เป็น PNG และคงความโปร่งใสไว้',
      keywords: ['แปลง webp เป็น png', 'webp to png', 'webp เป็น png โปร่งใส', 'แปลงรูป webp ฟรี'],
    },
    'png-to-webp': {
      name: 'PNG เป็น WebP',
      summary: 'ทำให้ไฟล์ PNG เล็กลงมากด้วย WebP พร้อมคงความโปร่งใส',
      keywords: ['แปลง png เป็น webp', 'png to webp', 'ลดขนาดรูป png เป็น webp', 'png เป็น webp ฟรี'],
    },
    'jpg-to-webp': {
      name: 'JPG เป็น WebP',
      summary: 'แปลงรูป JPG เป็น WebP ที่ไฟล์เล็กกว่า',
      keywords: ['แปลง jpg เป็น webp', 'jpg to webp', 'jpeg เป็น webp', 'ทำรูปเว็บให้เล็กลง'],
    },
    'avif-to-jpg': {
      name: 'AVIF เป็น JPG',
      summary: 'แปลงรูป AVIF เป็น JPG ที่เปิดได้ทุกที่',
      keywords: ['แปลง avif เป็น jpg', 'avif to jpg', 'เปิดไฟล์ avif', 'avif เป็น jpeg ฟรี'],
    },
    'avif-to-png': {
      name: 'AVIF เป็น PNG',
      summary: 'แปลงรูป AVIF เป็น PNG',
      keywords: ['แปลง avif เป็น png', 'avif to png', 'avif เป็น png ฟรี', 'แปลงรูป avif'],
    },
    'jpg-to-avif': {
      name: 'JPG เป็น AVIF',
      summary: 'ย่อรูปถ่ายด้วย AVIF รูปแบบรูปภาพบนเว็บที่เล็กที่สุด',
      keywords: ['แปลง jpg เป็น avif', 'jpg to avif', 'ทำรูปเป็น avif', 'ลดขนาดรูปด้วย avif'],
    },
    'gif-to-png': {
      name: 'GIF เป็น PNG',
      summary: 'บันทึกเฟรมแรกของ GIF เป็น PNG',
      keywords: ['แปลง gif เป็น png', 'gif to png', 'แคปเฟรม gif', 'gif เป็นรูปนิ่ง'],
    },
    'bmp-to-png': {
      name: 'BMP เป็น PNG',
      summary: 'แปลงรูป BMP แบบเก่าเป็น PNG ที่กะทัดรัด',
      keywords: ['แปลง bmp เป็น png', 'bmp to png', 'bmp เป็น png ฟรี', 'ลดขนาดไฟล์ bmp'],
    },
    'image-to-bmp': {
      name: 'รูปภาพเป็น BMP',
      summary: 'แปลงรูปใดก็ได้เป็นไฟล์ BMP แบบ 24 บิต',
      keywords: ['แปลงรูปเป็น bmp', 'jpg เป็น bmp', 'png เป็น bmp', 'image to bmp'],
    },
    'image-to-ico': {
      name: 'รูปภาพเป็น ICO',
      summary: 'สร้างไอคอน Windows หรือไอคอนเบราว์เซอร์ (ICO) จากรูปใดก็ได้',
      keywords: ['แปลงรูปเป็น ico', 'สร้างไอคอน ico', 'png เป็น ico', 'ทำไอคอนโปรแกรม', 'jpg เป็น ico'],
    },
    'compress-image': {
      name: 'ย่อขนาดรูปภาพ',
      summary: 'ย่อไฟล์ JPG, PNG, WebP และ AVIF พร้อมดูขนาดก่อนและหลัง',
      keywords: ['ลดขนาดรูป', 'บีบอัดรูปภาพ', 'ย่อไฟล์รูป', 'ลดขนาดไฟล์รูปภาพ ฟรี', 'ลดขนาดภาพ'],
    },
    'batch-compress-images': {
      name: 'ย่อรูปหลายไฟล์พร้อมกัน',
      summary: 'ย่อรูปถ่ายหลายรูปพร้อมกัน แล้วดาวน์โหลดรวมเป็น ZIP',
      keywords: ['ลดขนาดรูปหลายรูป', 'ย่อรูปทีละหลายไฟล์', 'บีบอัดรูปพร้อมกัน', 'ย่อรูปเป็นชุด'],
    },
    'compress-jpg': {
      name: 'ย่อขนาด JPG',
      summary: 'ทำให้รูป JPG เล็กลงด้วย MozJPEG โดยยังคมชัด',
      keywords: ['ลดขนาด jpg', 'บีบอัด jpg', 'ย่อไฟล์ jpg', 'ลดขนาดไฟล์ jpeg', 'compress jpg'],
    },
    'compress-png': {
      name: 'ย่อขนาด PNG',
      summary: 'ตัวปรับ PNG แบบไม่สูญเสียคุณภาพ ไฟล์เล็กลง พิกเซลเหมือนเดิม',
      keywords: ['ลดขนาด png', 'บีบอัด png', 'ย่อไฟล์ png', 'compress png', 'ลดขนาดไฟล์ png ฟรี'],
    },
    'compress-webp': {
      name: 'ย่อขนาด WebP',
      summary: 'ย่อรูป WebP และเปรียบเทียบขนาด',
      keywords: ['ลดขนาด webp', 'บีบอัด webp', 'ย่อไฟล์ webp', 'compress webp'],
    },
    'compress-image-to-100kb': {
      name: 'ย่อรูปให้ไม่เกิน 100 KB',
      summary: 'ย่อรูปให้เล็กกว่า 100 KB ด้วยคุณภาพดีที่สุดเท่าที่ทำได้',
      keywords: ['ลดขนาดรูปไม่เกิน 100kb', 'ย่อรูป 100kb', 'ลดรูปให้ต่ำกว่า 100 kb', 'ย่อรูปสมัครงาน'],
    },
    'compress-image-to-200kb': {
      name: 'ย่อรูปให้ไม่เกิน 200 KB',
      summary: 'ย่อรูปให้เล็กกว่า 200 KB ด้วยคุณภาพดีที่สุดเท่าที่ทำได้',
      keywords: ['ลดขนาดรูปไม่เกิน 200kb', 'ย่อรูป 200kb', 'ลดรูปให้ต่ำกว่า 200 kb', 'ย่อรูปสมัครสอบ'],
    },
    'resize-image': {
      name: 'ปรับขนาดรูปภาพ',
      summary: 'ปรับขนาดรูปตามพิกเซล เปอร์เซ็นต์ หรือค่าที่ตั้งไว้ ทีละรูปหรือหลายรูป',
      keywords: ['ปรับขนาดรูป', 'ย่อขยายรูป', 'เปลี่ยนขนาดรูปภาพ', 'resize image', 'ปรับขนาดภาพออนไลน์'],
    },
    'batch-resize-images': {
      name: 'ปรับขนาดรูปหลายไฟล์',
      summary: 'ปรับขนาดรูปหลายรูปให้เท่ากันพร้อมกัน แล้วดาวน์โหลดเป็น ZIP',
      keywords: ['ปรับขนาดรูปหลายรูป', 'ย่อขนาดรูปทีละหลายไฟล์', 'resize รูปพร้อมกัน', 'ปรับขนาดรูปเป็นชุด'],
    },
    'watermark-image': {
      name: 'ใส่ลายน้ำรูปภาพ',
      summary: 'ใส่ข้อความหรือโลโก้บนรูป ที่มุมหรือซ้ำทั้งรูป ปรับความทึบได้',
      keywords: ['ใส่ลายน้ำรูป', 'ลายน้ำรูปภาพ', 'ใส่โลโก้บนรูป', 'ใส่ลายน้ำรูปภาพฟรี', 'watermark รูป'],
    },
    'social-image-resizer': {
      name: 'ปรับขนาดรูปสำหรับโซเชียล',
      summary: 'ปรับเป็นขนาด Instagram, Story, YouTube, X และ LinkedIn ในคลิกเดียว',
      keywords: ['ปรับขนาดรูป instagram', 'ขนาดรูปโซเชียล', 'ปรับรูปลง ig', 'ขนาดปก youtube', 'ปรับขนาดรูปโพสต์'],
    },
    'crop-image': {
      name: 'ครอปรูปภาพ',
      summary: 'ครอปรูปตามพื้นที่หรืออัตราส่วนใดก็ได้ เช่น 1:1, 4:5 หรือ 16:9',
      keywords: ['ครอปรูป', 'ตัดรูป', 'ตัดภาพ', 'crop image', 'ครอปรูปออนไลน์'],
    },
    'passport-photo-maker': {
      name: 'ทำรูปติดพาสปอร์ต',
      summary: 'ครอปรูปเป็นขนาดพาสปอร์ตและวีซ่า พร้อมสั่งพิมพ์',
      keywords: ['ทำรูปติดพาสปอร์ต', 'ทำรูปถ่ายติดบัตร', 'ตัดรูปติดบัตร', 'รูปถ่ายวีซ่า', 'ทำรูปติดบัตรออนไลน์'],
    },
    'rotate-image': {
      name: 'หมุนรูปภาพ',
      summary: 'หมุนรูป 90 องศา หรือตามมุมที่ต้องการ',
      keywords: ['หมุนรูป', 'หมุนภาพ', 'rotate image', 'หมุนรูปออนไลน์', 'กลับรูปให้ตรง'],
    },
    'flip-image': {
      name: 'พลิกรูปภาพ',
      summary: 'พลิกรูปเป็นภาพสะท้อนในแนวนอนหรือแนวตั้ง',
      keywords: ['พลิกรูป', 'กลับด้านรูป', 'ทำรูปกระจก', 'flip image', 'สลับซ้ายขวารูป'],
    },
    'exif-remover': {
      name: 'ลบ EXIF',
      summary: 'ลบตำแหน่ง กล้อง และข้อมูลที่ซ่อนอื่นๆ ออกจากรูปโดยไม่บันทึกซ้ำ',
      keywords: ['ลบ exif', 'ลบข้อมูลรูปถ่าย', 'ลบพิกัดรูป', 'ลบข้อมูลที่ซ่อนในรูป', 'exif remover'],
    },
    'exif-viewer': {
      name: 'ดู EXIF',
      summary: 'ดูกล้อง วันที่ การตั้งค่า และตำแหน่ง GPS ที่ซ่อนอยู่ในรูป',
      keywords: ['ดู exif', 'ดูข้อมูลรูปถ่าย', 'เช็คพิกัดรูป', 'ดูข้อมูลกล้องจากรูป', 'exif viewer'],
    },
    'svg-to-png': {
      name: 'SVG เป็น PNG',
      summary: 'แปลง SVG เป็น PNG ในขนาดใดก็ได้ พร้อมความโปร่งใส',
      keywords: ['แปลง svg เป็น png', 'svg to png', 'svg เป็นรูปภาพ', 'แปลง svg ฟรี'],
    },
    'svg-to-jpg': {
      name: 'SVG เป็น JPG',
      summary: 'แปลง SVG เป็น JPG ในขนาดใดก็ได้',
      keywords: ['แปลง svg เป็น jpg', 'svg to jpg', 'svg เป็น jpeg', 'แปลง svg เป็นรูป'],
    },
    'favicon-generator': {
      name: 'สร้าง Favicon',
      summary: 'สร้างชุด favicon ครบจากรูปเดียว ทั้ง ICO, PNG, manifest และ HTML',
      keywords: ['สร้าง favicon', 'ทำ favicon', 'ทำไอคอนเว็บ', 'favicon generator', 'ทำไอคอนแท็บเว็บ'],
    },
    'remove-background': {
      name: 'ลบพื้นหลังรูป',
      summary: 'ลบพื้นหลังรูปด้วย AI บนอุปกรณ์ ได้ PNG โปร่งใส สีใหม่ หรือเบลอ',
      keywords: ['ลบพื้นหลัง', 'ลบพื้นหลังรูปภาพ', 'แยกพื้นหลัง', 'ตัดพื้นหลัง', 'remove background', 'ลบฉากหลังรูป'],
    },
    'image-to-text': {
      name: 'รูปภาพเป็นข้อความ (OCR)',
      summary: 'คัดลอกข้อความจากรูปและภาพหน้าจอได้ 17 ภาษา บนอุปกรณ์ของคุณ',
      keywords: ['แปลงรูปเป็นข้อความ', 'ocr รูปภาพ', 'ดึงข้อความจากรูป', 'อ่านตัวหนังสือในรูป', 'image to text'],
    },
    'image-upscaler': {
      name: 'ขยายรูปภาพ',
      summary: 'ขยายรูป 2 หรือ 4 เท่าด้วย AI บนอุปกรณ์ของคุณ',
      keywords: ['ขยายรูป', 'ทำให้รูปชัดขึ้น', 'upscale รูป', 'เพิ่มความละเอียดรูป', 'ขยายภาพไม่แตก'],
    },
    // Video & Audio
    'video-converter': {
      name: 'แปลงไฟล์วิดีโอ',
      summary: 'แปลงวิดีโอเป็น MP4, WebM, MOV หรือ MKV ในเบราว์เซอร์ ไม่มีการอัปโหลด',
      keywords: ['แปลงไฟล์วิดีโอ', 'แปลงวิดีโอเป็น mp4', 'video converter', 'แปลงนามสกุลวิดีโอ', 'แปลงวิดีโอออนไลน์'],
    },
    'mov-to-mp4': {
      name: 'MOV เป็น MP4',
      summary: 'แปลงวิดีโอ MOV จาก iPhone และ QuickTime เป็น MP4 ที่เล่นได้ทุกที่',
      keywords: ['แปลง mov เป็น mp4', 'mov to mp4', 'วิดีโอ iphone เป็น mp4', 'แปลงไฟล์ mov ฟรี'],
    },
    'mp4-to-webm': {
      name: 'MP4 เป็น WebM',
      summary: 'แปลง MP4 เป็น WebM รูปแบบวิดีโอขนาดเล็กที่ทำมาสำหรับเว็บไซต์',
      keywords: ['แปลง mp4 เป็น webm', 'mp4 to webm', 'ทำวิดีโอ webm', 'แปลงวิดีโอลงเว็บ'],
    },
    'webm-to-mp4': {
      name: 'WebM เป็น MP4',
      summary: 'แปลงวิดีโอ WebM และไฟล์อัดหน้าจอเป็น MP4 สำหรับเครื่องเล่นทุกแบบ',
      keywords: ['แปลง webm เป็น mp4', 'webm to mp4', 'เปิดไฟล์ webm', 'แปลงไฟล์ webm ฟรี'],
    },
    'mkv-to-mp4': {
      name: 'MKV เป็น MP4',
      summary: 'แปลงวิดีโอ MKV เป็น MP4 ให้โทรศัพท์และทีวีเล่นได้',
      keywords: ['แปลง mkv เป็น mp4', 'mkv to mp4', 'เปิดไฟล์ mkv', 'แปลงไฟล์ mkv ฟรี'],
    },
    'mute-video': {
      name: 'ปิดเสียงวิดีโอ',
      summary: 'ลบเสียงออกจากวิดีโอโดยไม่แตะต้องภาพ',
      keywords: ['ลบเสียงวิดีโอ', 'ปิดเสียงวิดีโอ', 'เอาเสียงออกจากวิดีโอ', 'mute video', 'ทำวิดีโอไม่มีเสียง'],
    },
    'extract-audio': {
      name: 'ดึงเสียงจากวิดีโอ',
      summary: 'บันทึกเสียงของวิดีโอเป็น M4A, WAV หรือ OGG',
      keywords: ['ดึงเสียงจากวิดีโอ', 'แยกเสียงจากวิดีโอ', 'แปลงวิดีโอเป็นเสียง', 'extract audio', 'ตัดเสียงจากวิดีโอ'],
    },
    'mp4-to-wav': {
      name: 'MP4 เป็น WAV',
      summary: 'บันทึกเสียงของวิดีโอ MP4 เป็นไฟล์ WAV แบบไม่บีบอัด',
      keywords: ['แปลง mp4 เป็น wav', 'mp4 to wav', 'ดึงเสียง mp4', 'mp4 เป็นไฟล์เสียง'],
    },
    'audio-converter': {
      name: 'แปลงไฟล์เสียง',
      summary: 'แปลงเสียงระหว่าง M4A, WAV, OGG และ WebM',
      keywords: ['แปลงไฟล์เสียง', 'แปลงนามสกุลเสียง', 'audio converter', 'แปลงไฟล์เพลง', 'แปลงเสียงออนไลน์'],
    },
    'm4a-to-wav': {
      name: 'M4A เป็น WAV',
      summary: 'แปลงเสียง M4A และ AAC เป็น WAV สำหรับตัดต่อ',
      keywords: ['แปลง m4a เป็น wav', 'm4a to wav', 'aac เป็น wav', 'แปลงไฟล์ m4a ฟรี'],
    },
    'wav-to-m4a': {
      name: 'WAV เป็น M4A',
      summary: 'ย่อไฟล์อัดเสียง WAV เป็น M4A ขนาดเล็ก',
      keywords: ['แปลง wav เป็น m4a', 'wav to m4a', 'ลดขนาดไฟล์ wav', 'wav เป็นไฟล์เล็ก'],
    },
    'rotate-video': {
      name: 'หมุนวิดีโอ',
      summary: 'หมุนวิดีโอ 90, 180 หรือ 270 องศา หรือพลิกภาพ ในเบราว์เซอร์',
      keywords: ['หมุนวิดีโอ', 'กลับด้านวิดีโอ', 'พลิกวิดีโอ', 'rotate video', 'หมุนคลิปวิดีโอ'],
    },
    'crop-video': {
      name: 'ครอปวิดีโอ',
      summary: 'ครอปวิดีโอเป็นสี่เหลี่ยมจัตุรัส 9:16 แนวตั้ง 16:9 หรือ 4:5 สำหรับโพสต์โซเชียล',
      keywords: ['ครอปวิดีโอ', 'ตัดขอบวิดีโอ', 'crop video', 'ทำวิดีโอแนวตั้ง', 'ครอปคลิปลง tiktok'],
    },
    'resize-video': {
      name: 'ปรับขนาดวิดีโอ',
      summary: 'ย่อวิดีโอเหลือ 1080p, 720p หรือ 480p เพื่อให้ไฟล์เล็กลง',
      keywords: ['ปรับขนาดวิดีโอ', 'ย่อขนาดวิดีโอ', 'ลดความละเอียดวิดีโอ', 'resize video', 'เปลี่ยนความละเอียดวิดีโอ'],
    },
    'change-video-speed': {
      name: 'เปลี่ยนความเร็ววิดีโอ',
      summary: 'ทำวิดีโอให้เร็วขึ้นหรือช้าลง ตั้งแต่ครึ่งความเร็วถึง 4 เท่า',
      keywords: ['เร่งวิดีโอ', 'ทำวิดีโอช้าลง', 'ปรับความเร็ววิดีโอ', 'สโลว์โมชัน', 'เปลี่ยนความเร็วคลิป'],
    },
    'normalize-audio': {
      name: 'ปรับความดังเสียงให้สม่ำเสมอ',
      summary: 'ปรับความดังของเสียงหรือวิดีโอให้ส่วนที่ดังที่สุดอยู่ใกล้ระดับสูงสุดพอดี',
      keywords: ['ปรับความดังเสียง', 'normalize เสียง', 'ปรับเสียงให้เท่ากัน', 'normalize audio'],
    },
    'change-audio-volume': {
      name: 'ปรับระดับเสียง',
      summary: 'ทำให้เสียงหรือวิดีโอดังขึ้นหรือเบาลง ตั้งแต่เงียบถึง 300%',
      keywords: ['เพิ่มเสียงวิดีโอ', 'ทำให้เสียงดังขึ้น', 'ลดเสียงไฟล์เสียง', 'ปรับระดับเสียง', 'เพิ่มเสียงไฟล์เพลง'],
    },
    'stereo-to-mono': {
      name: 'สเตอริโอเป็นโมโน',
      summary: 'ผสมเสียงสเตอริโอเป็นช่องเดียว',
      keywords: ['แปลงสเตอริโอเป็นโมโน', 'stereo to mono', 'ทำเสียงโมโน', 'รวมเสียงเป็นช่องเดียว'],
    },
    'compress-video': {
      name: 'ย่อขนาดวิดีโอ',
      summary: 'ทำให้วิดีโอเล็กลงมากด้วยพรีเซ็ตคุณภาพ ในเบราว์เซอร์',
      keywords: ['ลดขนาดวิดีโอ', 'บีบอัดวิดีโอ', 'ย่อไฟล์วิดีโอ', 'ลดขนาดไฟล์วิดีโอ ฟรี', 'compress video'],
    },
    'compress-video-to-size': {
      name: 'ย่อวิดีโอตามขนาดที่ต้องการ',
      summary: 'เลือกขนาดไฟล์ เช่น 25 MB แล้วเราย่อวิดีโอให้ไม่เกินขนาดนั้น',
      keywords: ['ย่อวิดีโอให้ไม่เกิน mb', 'ลดวิดีโอตามขนาด', 'กำหนดขนาดวิดีโอ', 'ลดขนาดวิดีโอเป็น mb'],
    },
    'compress-video-to-10mb': {
      name: 'ย่อวิดีโอให้ไม่เกิน 10 MB',
      summary: 'ย่อวิดีโอให้เล็กกว่า 10 MB เพื่อส่งในแชทและเว็บบอร์ดได้',
      keywords: ['ลดวิดีโอไม่เกิน 10mb', 'ย่อวิดีโอ 10mb', 'ลดขนาดวิดีโอส่งไลน์', 'วิดีโอไม่เกิน 10 เมก'],
    },
    'compress-video-to-25mb': {
      name: 'ย่อวิดีโอให้ไม่เกิน 25 MB',
      summary: 'ย่อวิดีโอให้เล็กกว่า 25 MB เพื่อแนบในอีเมลได้',
      keywords: ['ลดวิดีโอไม่เกิน 25mb', 'ย่อวิดีโอ 25mb', 'ลดขนาดวิดีโอส่งอีเมล', 'วิดีโอไม่เกิน 25 เมก'],
    },
    'trim-video': {
      name: 'ตัดต่อวิดีโอ',
      summary: 'ตัดช่วงต้นและท้ายของวิดีโอ โดยไม่เสียคุณภาพเมื่อทำได้',
      keywords: ['ตัดวิดีโอ', 'ตัดต่อวิดีโอออนไลน์', 'ตัดคลิป', 'trim video', 'ตัดวิดีโอฟรี'],
    },
    'video-to-gif': {
      name: 'วิดีโอเป็น GIF',
      summary: 'แปลงคลิปเป็น GIF เคลื่อนไหว เลือกจุดเริ่ม ความยาว ความเร็ว และขนาดได้',
      keywords: ['แปลงวิดีโอเป็น gif', 'ทำ gif จากวิดีโอ', 'video to gif', 'ทำ gif ออนไลน์', 'วิดีโอเป็นภาพเคลื่อนไหว'],
    },
    'mp4-to-gif': {
      name: 'MP4 เป็น GIF',
      summary: 'แปลงวิดีโอ MP4 เป็น GIF เคลื่อนไหวในเบราว์เซอร์',
      keywords: ['แปลง mp4 เป็น gif', 'mp4 to gif', 'ทำ gif จาก mp4', 'mp4 เป็น gif ฟรี'],
    },
    'mov-to-gif': {
      name: 'MOV เป็น GIF',
      summary: 'แปลงคลิป MOV จาก iPhone เป็น GIF เคลื่อนไหว',
      keywords: ['แปลง mov เป็น gif', 'mov to gif', 'ทำ gif จากคลิป iphone', 'mov เป็น gif ฟรี'],
    },
    'webm-to-gif': {
      name: 'WebM เป็น GIF',
      summary: 'แปลงวิดีโอ WebM หรือไฟล์อัดหน้าจอเป็น GIF เคลื่อนไหว',
      keywords: ['แปลง webm เป็น gif', 'webm to gif', 'ทำ gif จากอัดหน้าจอ', 'webm เป็น gif ฟรี'],
    },
    'video-to-images': {
      name: 'วิดีโอเป็นรูปภาพ',
      summary: 'บันทึกเฟรมจากวิดีโอเป็น PNG, JPG หรือ WebP หนึ่งรูป หลายรูป หรือทุกไม่กี่วินาที',
      keywords: ['แคปภาพจากวิดีโอ', 'ดึงเฟรมจากวิดีโอ', 'วิดีโอเป็นรูป', 'video to images', 'แคปหน้าจอวิดีโอ'],
    },
    'audio-trimmer': {
      name: 'ตัดเสียง',
      summary: 'ตัดเสียงบนรูปคลื่นเสียง พร้อมเพิ่มเสียงค่อยๆ ดังและเบาลง ไม่มีการอัปโหลด',
      keywords: ['ตัดเสียง', 'ตัดเพลง', 'ตัดต่อเสียงออนไลน์', 'audio trimmer', 'ตัดไฟล์เสียง'],
    },
    'audio-fade': {
      name: 'เสียงค่อยๆ ดังและเบาลง',
      summary: 'ทำเสียงค่อยๆ ดังขึ้นตอนต้นและเบาลงตอนท้าย มีรูปคลื่นเสียงช่วยดู',
      keywords: ['เฟดเสียง', 'fade in fade out', 'เสียงค่อยๆ เบาลง', 'ทำเสียงเฟดเข้าออก', 'audio fade'],
    },
    'voice-recorder': {
      name: 'อัดเสียง',
      summary: 'อัดเสียงของคุณด้วยไมโครโฟนแล้วดาวน์โหลด ไม่มีการอัปโหลด',
      keywords: ['อัดเสียง', 'อัดเสียงออนไลน์', 'โปรแกรมอัดเสียง', 'voice recorder', 'บันทึกเสียงพูด'],
    },
    'screen-recorder': {
      name: 'อัดหน้าจอ',
      summary: 'อัดหน้าจอ หน้าต่าง หรือแท็บ พร้อมเสียงถ้าต้องการ',
      keywords: ['อัดหน้าจอ', 'อัดหน้าจอคอม', 'screen recorder', 'บันทึกหน้าจอ', 'อัดหน้าจอออนไลน์'],
    },
    'webcam-recorder': {
      name: 'อัดวิดีโอจากเว็บแคม',
      summary: 'อัดวิดีโอด้วยกล้องและไมโครโฟนของคุณแล้วดาวน์โหลด',
      keywords: ['อัดวิดีโอเว็บแคม', 'ถ่ายวิดีโอจากคอม', 'webcam recorder', 'อัดวิดีโอด้วยกล้องคอม', 'ถ่ายวิดีโอออนไลน์'],
    },
    // Convert & Archive
    'zip-files': {
      name: 'บีบอัดไฟล์ ZIP',
      summary: 'รวมไฟล์และโฟลเดอร์เป็น ZIP ในเบราว์เซอร์',
      keywords: ['บีบอัดไฟล์ zip', 'ทำไฟล์ zip', 'zip ไฟล์', 'รวมไฟล์เป็น zip', 'บีบอัดไฟล์ออนไลน์'],
    },
    'unzip-files': {
      name: 'แตกไฟล์ ZIP',
      summary: 'เปิด ZIP ดูข้างใน แล้วบันทึกเฉพาะไฟล์ที่ต้องการ',
      keywords: ['แตกไฟล์ zip', 'เปิดไฟล์ zip', 'unzip', 'แตกไฟล์ zip ออนไลน์', 'แตกไฟล์ฟรี'],
    },
    'gzip-compress': {
      name: 'บีบอัด Gzip',
      summary: 'บีบอัดไฟล์ใดก็ได้เป็น .gz ด้วย gzip ในตัวของเบราว์เซอร์',
      keywords: ['บีบอัด gzip', 'ทำไฟล์ gz', 'gzip ไฟล์', 'gzip online'],
    },
    'gunzip-file': {
      name: 'แตกไฟล์ Gzip (.gz)',
      summary: 'แตกไฟล์ .gz ในเบราว์เซอร์',
      keywords: ['แตกไฟล์ gz', 'เปิดไฟล์ gz', 'gunzip', 'แตกไฟล์ .gz ออนไลน์'],
    },
    // Writing
    'word-counter': {
      name: 'นับคำ',
      summary: 'นับคำ ตัวอักษร ประโยค และเวลาอ่านขณะที่คุณพิมพ์',
      keywords: ['นับคำ', 'โปรแกรมนับคำ', 'นับจำนวนคำ', 'word counter', 'นับคำออนไลน์'],
    },
    'character-counter': {
      name: 'นับตัวอักษร',
      summary: 'นับตัวอักษรทั้งแบบรวมและไม่รวมช่องว่าง พร้อมเช็คขีดจำกัดของแต่ละแพลตฟอร์ม',
      keywords: ['นับตัวอักษร', 'นับจำนวนตัวอักษร', 'นับตัวอักษรแคปชัน', 'character counter', 'นับอักขระ'],
    },
    'readability-score': {
      name: 'วัดความง่ายในการอ่าน',
      summary: 'ค่า Flesch ระดับชั้น และคำแนะนำประโยคกรรมวาจกสำหรับข้อความของคุณ',
      keywords: ['วัดความอ่านง่าย', 'readability score', 'flesch reading ease', 'ตรวจความยากของข้อความ'],
    },
    'keyword-density-checker': {
      name: 'ตรวจความหนาแน่นของคำสำคัญ',
      summary: 'ดูคำและวลีที่ซ้ำมากที่สุดในข้อความ และซ้ำกี่ครั้ง',
      keywords: ['ตรวจ keyword density', 'นับคำซ้ำ', 'วิเคราะห์คำสำคัญ', 'ความหนาแน่นคีย์เวิร์ด', 'นับคำที่ใช้บ่อย'],
    },
    'reading-time-calculator': {
      name: 'คำนวณเวลาอ่าน',
      summary: 'ข้อความของคุณใช้เวลาอ่านในใจและอ่านออกเสียงนานเท่าไร',
      keywords: ['คำนวณเวลาอ่าน', 'เวลาในการอ่าน', 'อ่านกี่นาที', 'เวลาพูดสุนทรพจน์', 'reading time'],
    },
    'case-converter': {
      name: 'แปลงตัวพิมพ์ใหญ่เล็ก',
      summary: 'UPPER, lower, Title, Sentence, camelCase, snake_case และอื่นๆ ในที่เดียว',
      keywords: ['แปลงตัวพิมพ์ใหญ่เล็ก', 'เปลี่ยนตัวพิมพ์ใหญ่', 'case converter', 'เปลี่ยนตัวพิมพ์เล็ก', 'แปลงตัวอักษรใหญ่เล็ก'],
    },
    'uppercase-converter': {
      name: 'แปลงเป็นตัวพิมพ์ใหญ่',
      summary: 'เปลี่ยนข้อความใดก็ได้เป็นตัวพิมพ์ใหญ่ทั้งหมด',
      keywords: ['แปลงเป็นตัวพิมพ์ใหญ่', 'ตัวพิมพ์ใหญ่ทั้งหมด', 'uppercase', 'เปลี่ยนเป็นตัวใหญ่'],
    },
    'lowercase-converter': {
      name: 'แปลงเป็นตัวพิมพ์เล็ก',
      summary: 'เปลี่ยนข้อความใดก็ได้เป็นตัวพิมพ์เล็กทั้งหมด',
      keywords: ['แปลงเป็นตัวพิมพ์เล็ก', 'ตัวพิมพ์เล็กทั้งหมด', 'lowercase', 'เปลี่ยนเป็นตัวเล็ก'],
    },
    'title-case-converter': {
      name: 'แปลงเป็น Title Case',
      summary: 'ทำให้พาดหัวขึ้นต้นด้วยตัวพิมพ์ใหญ่ตามที่คู่มือการเขียนกำหนด',
      keywords: ['title case', 'ขึ้นต้นคำด้วยตัวพิมพ์ใหญ่', 'ทำหัวข้อตัวพิมพ์ใหญ่', 'แปลง title case ออนไลน์'],
    },
    'sentence-case-converter': {
      name: 'แปลงเป็น Sentence case',
      summary: 'แก้ข้อความให้เฉพาะคำแรกของแต่ละประโยคเป็นตัวพิมพ์ใหญ่',
      keywords: ['sentence case', 'ตัวพิมพ์ใหญ่ต้นประโยค', 'แก้ตัวพิมพ์ใหญ่ต้นประโยค', 'แปลง sentence case'],
    },
    'camel-case-converter': {
      name: 'แปลงเป็น camelCase',
      summary: 'แปลงคำหรือชื่อตัวแปรเป็น camelCase',
      keywords: ['camelcase', 'แปลงเป็น camel case', 'ตั้งชื่อตัวแปร camelcase', 'camel case converter'],
    },
    'snake-case-converter': {
      name: 'แปลงเป็น snake_case',
      summary: 'แปลงคำหรือชื่อตัวแปรเป็น snake_case หรือ CONSTANT_CASE',
      keywords: ['snake case', 'แปลงเป็น snake_case', 'constant case', 'ตั้งชื่อตัวแปร snake case'],
    },
    'kebab-case-converter': {
      name: 'แปลงเป็น kebab-case',
      summary: 'แปลงคำหรือชื่อตัวแปรเป็น kebab-case',
      keywords: ['kebab case', 'แปลงเป็น kebab-case', 'ทำขีดกลางคั่นคำ', 'kebab case converter'],
    },
    'text-diff-checker': {
      name: 'เปรียบเทียบข้อความ',
      summary: 'เปรียบเทียบข้อความสองชุดเคียงข้างกัน และดูทุกบรรทัดที่เพิ่มและลบ',
      keywords: ['เปรียบเทียบข้อความ', 'หาความต่างของข้อความ', 'text diff', 'เทียบข้อความสองชุด', 'diff checker'],
    },
    'lorem-ipsum-generator': {
      name: 'สร้าง Lorem Ipsum',
      summary: 'สร้างย่อหน้า ประโยค คำ หรือรายการตัวอย่างในคลิกเดียว',
      keywords: ['lorem ipsum', 'สร้างข้อความตัวอย่าง', 'ข้อความเติมที่ว่าง', 'lorem ipsum generator', 'ข้อความจำลอง'],
    },
    'markdown-editor': {
      name: 'เขียน Markdown',
      summary: 'เขียน markdown พร้อมตัวอย่างสด แล้วคัดลอกหรือดาวน์โหลด HTML ที่สะอาด',
      keywords: ['markdown editor', 'เขียน markdown ออนไลน์', 'โปรแกรมเขียน markdown', 'ดูตัวอย่าง markdown'],
    },
    'markdown-to-html': {
      name: 'Markdown เป็น HTML',
      summary: 'แปลง markdown เป็น HTML ที่ปลอดภัยและสะอาด วางที่ไหนก็ได้',
      keywords: ['แปลง markdown เป็น html', 'markdown to html', 'md เป็น html', 'แปลง md ออนไลน์'],
    },
    'markdown-toc-generator': {
      name: 'สร้างสารบัญ Markdown',
      summary: 'สร้างสารบัญที่มีลิงก์จากหัวข้อ markdown ของคุณ',
      keywords: ['สร้างสารบัญ markdown', 'markdown toc', 'ทำสารบัญ readme', 'table of contents markdown'],
    },
    'citation-generator': {
      name: 'สร้างการอ้างอิง',
      summary: 'อ้างอิงหนังสือ เว็บไซต์ บทความ หรือวิดีโอแบบ APA, MLA, Chicago หรือ Harvard',
      keywords: ['สร้างบรรณานุกรม', 'ทำการอ้างอิง', 'citation generator', 'อ้างอิงเว็บไซต์', 'ทำบรรณานุกรมออนไลน์'],
    },
    'apa-citation-generator': {
      name: 'สร้างการอ้างอิง APA',
      summary: 'สร้างบรรณานุกรมและการอ้างอิงในเนื้อหาแบบ APA ฉบับที่ 7',
      keywords: ['อ้างอิง apa', 'ทำบรรณานุกรม apa', 'apa 7', 'apa citation', 'เขียนอ้างอิง apa'],
    },
    'mla-citation-generator': {
      name: 'สร้างการอ้างอิง MLA',
      summary: 'สร้างรายการอ้างอิงและการอ้างอิงในเนื้อหาแบบ MLA ฉบับที่ 9',
      keywords: ['อ้างอิง mla', 'ทำบรรณานุกรม mla', 'mla 9', 'mla citation', 'เขียนอ้างอิง mla'],
    },
    'chicago-citation-generator': {
      name: 'สร้างการอ้างอิง Chicago',
      summary: 'สร้างบรรณานุกรมและเชิงอรรถแบบ Chicago ฉบับที่ 17',
      keywords: [
        'อ้างอิง chicago',
        'ทำบรรณานุกรม chicago',
        'chicago style',
        'chicago citation',
        'เชิงอรรถ chicago',
      ],
    },
    'harvard-referencing-generator': {
      name: 'สร้างการอ้างอิง Harvard',
      summary: 'สร้างบรรณานุกรมและการอ้างอิงในเนื้อหาแบบ Harvard',
      keywords: ['อ้างอิง harvard', 'ทำบรรณานุกรม harvard', 'harvard referencing', 'harvard style'],
    },
    'bibliography-manager': {
      name: 'จัดการบรรณานุกรม',
      summary: 'บันทึกการอ้างอิงไว้บนอุปกรณ์ เรียงลำดับ และส่งออกเป็น BibTeX หรือ RIS',
      keywords: ['จัดการบรรณานุกรม', 'เก็บรายการอ้างอิง', 'bibliography manager', 'ส่งออก bibtex', 'รายการอ้างอิง'],
    },
    'remove-duplicate-lines': {
      name: 'ลบบรรทัดซ้ำ',
      summary: 'ลบบรรทัดที่ซ้ำออกจากรายการ และเก็บอันแรกของแต่ละบรรทัดไว้',
      keywords: ['ลบบรรทัดซ้ำ', 'ลบข้อความซ้ำ', 'เอาบรรทัดซ้ำออก', 'remove duplicate lines', 'ลบรายการซ้ำ'],
    },
    'sort-lines': {
      name: 'เรียงบรรทัด',
      summary: 'เรียงบรรทัดตามตัวอักษร A ถึง Z ตามตัวเลข หรือตามความยาว จากน้อยไปมากหรือกลับกัน',
      keywords: ['เรียงบรรทัด', 'เรียงลำดับข้อความ', 'เรียงตามตัวอักษร', 'sort lines', 'เรียงรายชื่อ'],
    },
    'shuffle-lines': {
      name: 'สับเปลี่ยนบรรทัด',
      summary: 'จัดบรรทัดของรายการให้อยู่ในลำดับสุ่ม',
      keywords: ['สับเปลี่ยนบรรทัด', 'สุ่มลำดับรายการ', 'shuffle lines', 'สลับบรรทัดสุ่ม', 'สุ่มเรียงรายชื่อ'],
    },
    'reverse-lines': {
      name: 'กลับลำดับบรรทัด',
      summary: 'กลับรายการให้บรรทัดสุดท้ายมาก่อน',
      keywords: ['กลับลำดับบรรทัด', 'เรียงบรรทัดย้อนกลับ', 'reverse lines', 'กลับรายการ'],
    },
    'remove-empty-lines': {
      name: 'ลบบรรทัดว่าง',
      summary: 'ลบบรรทัดว่างออกจากข้อความใดก็ได้',
      keywords: ['ลบบรรทัดว่าง', 'ลบบรรทัดเปล่า', 'ลบช่องว่างระหว่างบรรทัด', 'remove empty lines'],
    },
    'add-line-numbers': {
      name: 'ใส่เลขบรรทัด',
      summary: 'ใส่ตัวเลขหน้าทุกบรรทัดของข้อความ',
      keywords: ['ใส่เลขบรรทัด', 'เพิ่มเลขบรรทัด', 'ใส่ลำดับข้อความ', 'add line numbers'],
    },
    'find-and-replace': {
      name: 'ค้นหาและแทนที่',
      summary: 'แทนที่ข้อความจำนวนมากพร้อมกัน ใช้นิพจน์ทั่วไปได้',
      keywords: ['ค้นหาและแทนที่', 'แทนที่ข้อความ', 'find and replace', 'แทนที่คำ', 'regex แทนที่'],
    },
    'text-cleaner': {
      name: 'ทำความสะอาดข้อความ',
      summary: 'ลบช่องว่างและบรรทัดว่างที่เกิน ลบ HTML และแก้เครื่องหมายคำพูดโค้ง',
      keywords: ['ทำความสะอาดข้อความ', 'ล้างข้อความ', 'ลบช่องว่างเกิน', 'text cleaner', 'ลบแท็ก html'],
    },
    'email-extractor': {
      name: 'ดึงอีเมลจากข้อความ',
      summary: 'ดึงที่อยู่อีเมลทั้งหมดออกจากข้อความใดก็ได้',
      keywords: ['ดึงอีเมล', 'แยกอีเมลจากข้อความ', 'email extractor', 'ดึงอีเมลจากไฟล์'],
    },
    'url-extractor': {
      name: 'ดึงลิงก์จากข้อความ',
      summary: 'ดึงลิงก์ทั้งหมดออกจากข้อความใดก็ได้',
      keywords: ['ดึงลิงก์', 'แยก url จากข้อความ', 'url extractor', 'ดึงลิงก์จากข้อความ'],
    },
    'number-extractor': {
      name: 'ดึงตัวเลขจากข้อความ',
      summary: 'ดึงตัวเลขทั้งหมดออกจากข้อความใดก็ได้',
      keywords: ['ดึงตัวเลข', 'แยกตัวเลขจากข้อความ', 'number extractor', 'เอาแต่ตัวเลข'],
    },
    'hashtag-extractor': {
      name: 'ดึงแฮชแท็กจากข้อความ',
      summary: 'ดึงแฮชแท็กทั้งหมดออกจากข้อความใดก็ได้',
      keywords: ['ดึงแฮชแท็ก', 'แยก hashtag', 'hashtag extractor', 'ดึงแฮชแท็กจากโพสต์'],
    },
    'phone-number-extractor': {
      name: 'ดึงเบอร์โทรจากข้อความ',
      summary: 'ดึงเบอร์โทรศัพท์ทั้งหมดออกจากข้อความใดก็ได้',
      keywords: ['ดึงเบอร์โทร', 'แยกเบอร์โทรศัพท์', 'phone number extractor', 'ดึงเบอร์จากข้อความ'],
    },
    'fancy-text-generator': {
      name: 'สร้างข้อความตัวอักษรแฟนซี',
      summary: 'เปลี่ยนข้อความเป็นฟอนต์ตัวหนา ตัวหวัด ตัวบับเบิล และยูนิโค้ดอื่นๆ สำหรับไบโอ',
      keywords: ['ตัวอักษรแฟนซี', 'ฟอนต์แปลกๆ ไอจี', 'เปลี่ยนฟอนต์ไบโอ', 'fancy text', 'ตัวอักษรสวยๆ คัดลอก'],
    },
    'bold-text-generator': {
      name: 'สร้างข้อความตัวหนา',
      summary: 'สร้างข้อความตัวหนาที่วางในไบโอหรือโพสต์ได้ทุกที่',
      keywords: ['ตัวหนา ไอจี', 'ทำตัวหนาในไบโอ', 'bold text generator', 'ข้อความตัวหนาคัดลอก'],
    },
    'upside-down-text': {
      name: 'ข้อความกลับหัว',
      summary: 'พลิกข้อความให้กลับหัวด้วยอักขระยูนิโค้ด',
      keywords: ['ข้อความกลับหัว', 'ตัวอักษรกลับหัว', 'upside down text', 'พิมพ์กลับหัว'],
    },
    'strikethrough-text-generator': {
      name: 'สร้างข้อความขีดฆ่า',
      summary: 'ขีดฆ่าข้อความด้วยเส้นที่ใช้ได้ทุกที่',
      keywords: ['ข้อความขีดฆ่า', 'ขีดฆ่าตัวอักษร', 'strikethrough text', 'พิมพ์ตัวขีดฆ่า'],
    },
    'slug-generator': {
      name: 'สร้าง Slug',
      summary: 'เปลี่ยนชื่อเรื่องเป็น slug สำหรับ URL ที่สะอาด',
      keywords: ['สร้าง slug', 'slug generator', 'ทำ url สวยๆ', 'แปลงหัวข้อเป็น slug', 'permalink'],
    },
    'number-to-words': {
      name: 'ตัวเลขเป็นคำอ่าน',
      summary: 'เขียนตัวเลขใดก็ได้เป็นคำภาษาอังกฤษ รวมถึงเลขลำดับที่',
      keywords: ['ตัวเลขเป็นคำอ่าน', 'เขียนตัวเลขเป็นตัวหนังสือ', 'number to words', 'แปลงเลขเป็นคำ'],
    },
    'amount-in-words': {
      name: 'จำนวนเงินเป็นคำอ่าน',
      summary: 'เขียนจำนวนเงินเป็นคำ สำหรับเช็คและใบแจ้งหนี้',
      keywords: ['จำนวนเงินเป็นตัวอักษร', 'เขียนเงินเป็นคำ', 'amount in words', 'แปลงตัวเลขเงินเป็นคำ', 'เขียนเช็ค'],
    },
    'text-summarizer': {
      name: 'สรุปข้อความ',
      summary: 'เลือกประโยคสำคัญจากข้อความยาว แบบออฟไลน์และไม่ใช้ AI',
      keywords: ['สรุปข้อความ', 'สรุปบทความ', 'text summarizer', 'ย่อความ', 'สรุปเรียงความ'],
    },
    'spell-checker': {
      name: 'ตรวจคำสะกดและไวยากรณ์',
      summary: 'หาคำสะกดผิดและข้อผิดพลาดทางไวยากรณ์ง่ายๆ โดยไม่ส่งข้อความของคุณไปไหน',
      keywords: ['ตรวจคำสะกด', 'ตรวจไวยากรณ์', 'spell checker', 'ตรวจ grammar', 'ตรวจคำผิดภาษาอังกฤษ'],
    },
    'text-to-handwriting': {
      name: 'ข้อความเป็นลายมือ',
      summary: 'เปลี่ยนข้อความที่พิมพ์เป็นหน้าสมุดลายมือ แล้วบันทึกเป็น PDF',
      keywords: ['แปลงข้อความเป็นลายมือ', 'text to handwriting', 'ทำลายมือในสมุด', 'พิมพ์เป็นลายมือ', 'ฟอนต์ลายมือ'],
    },
    // Study
    'gpa-calculator': {
      name: 'คำนวณเกรดเฉลี่ย GPA',
      summary: 'คำนวณเกรดเฉลี่ยประจำภาคเรียนพร้อมหน่วยกิต แบบ 4.0, 5.0 หรือแบบอังกฤษ',
      keywords: ['คำนวณเกรดเฉลี่ย', 'คิดเกรด', 'คำนวณ gpa', 'gpa calculator', 'คิดเกรดเฉลี่ยเทอมนี้'],
    },
    'grade-calculator': {
      name: 'คำนวณเกรดรายวิชา',
      summary: 'หาเกรดรายวิชาจากการบ้าน แบบทดสอบ และสอบที่มีน้ำหนักต่างกัน',
      keywords: ['คำนวณเกรดรายวิชา', 'คิดคะแนนเป็นเกรด', 'grade calculator', 'คิดเกรดวิชา', 'คำนวณคะแนนรวม'],
    },
    'final-grade-calculator': {
      name: 'คำนวณคะแนนสอบปลายภาค',
      summary: 'ดูว่าต้องได้คะแนนสอบปลายภาคเท่าไรจึงจะถึงเกรดเป้าหมาย',
      keywords: ['คำนวณคะแนนไฟนอล', 'ต้องได้กี่คะแนนสอบปลายภาค', 'final grade calculator', 'คิดคะแนนสอบปลายภาค'],
    },
    'cumulative-gpa-calculator': {
      name: 'คำนวณเกรดเฉลี่ยสะสม',
      summary: 'รวมเกรดเฉลี่ยเดิมกับเทอมนี้เพื่อหาเกรดเฉลี่ยสะสมใหม่',
      keywords: ['คำนวณเกรดเฉลี่ยสะสม', 'คิด gpax', 'gpax calculator', 'cumulative gpa', 'เกรดสะสม'],
    },
    'weighted-gpa-calculator': {
      name: 'คำนวณ GPA ถ่วงน้ำหนัก',
      summary: 'นับวิชา Honors และ AP แบบเต็ม 5.0',
      keywords: ['gpa ถ่วงน้ำหนัก', 'weighted gpa', 'คิดเกรด ap', 'คำนวณ gpa honors'],
    },
    'percentage-to-gpa-converter': {
      name: 'แปลงเปอร์เซ็นต์เป็น GPA',
      summary: 'เปลี่ยนคะแนนเปอร์เซ็นต์เป็นเกรดตัวอักษรและแต้มเกรดเต็ม 4.0',
      keywords: ['แปลงคะแนนเป็นเกรด', 'เปอร์เซ็นต์เป็น gpa', 'percentage to gpa', 'คะแนนเป็นเกรด 4.0'],
    },
    'cgpa-to-percentage-calculator': {
      name: 'แปลง CGPA เป็นเปอร์เซ็นต์',
      summary: 'แปลง CGPA เต็ม 10 เป็นเปอร์เซ็นต์ และแปลงกลับ',
      keywords: ['แปลง cgpa เป็นเปอร์เซ็นต์', 'cgpa to percentage', 'cgpa เป็น %', 'คิด cgpa เต็ม 10'],
    },
    flashcards: {
      name: 'แฟลชการ์ด',
      summary: 'สร้างชุดการ์ดและทบทวนแบบทวนซ้ำตามช่วงเวลา การ์ดอยู่บนอุปกรณ์ของคุณ',
      keywords: ['แฟลชการ์ด', 'บัตรคำศัพท์', 'flashcards', 'ทำการ์ดท่องศัพท์', 'ท่องคำศัพท์'],
    },
    'words-to-pages-calculator': {
      name: 'คำนวณจำนวนคำเป็นจำนวนหน้า',
      summary: 'จำนวนคำที่กำหนดเต็มกี่หน้า ตามฟอนต์และระยะห่างบรรทัด',
      keywords: ['กี่คำต่อหน้า', 'แปลงคำเป็นหน้า', 'words to pages', 'คำนวณจำนวนหน้ารายงาน', '1000 คำกี่หน้า'],
    },
    'typing-speed-test': {
      name: 'ทดสอบความเร็วพิมพ์',
      summary: 'วัดความเร็วในการพิมพ์เป็นคำต่อนาทีและความแม่นยำ',
      keywords: ['ทดสอบพิมพ์ดีด', 'วัดความเร็วพิมพ์', 'typing test', 'ทดสอบพิมพ์เร็ว', 'พิมพ์กี่คำต่อนาที'],
    },
    'resume-builder': {
      name: 'สร้างเรซูเม่และ CV',
      summary: 'สร้างเรซูเม่จากเทมเพลตพร้อมตัวอย่างสด แล้วบันทึกเป็น PDF',
      keywords: ['ทำเรซูเม่', 'สร้าง resume', 'ทำ cv ออนไลน์', 'resume builder', 'ทำประวัติสมัครงาน'],
    },
    'latex-editor': {
      name: 'ตัวแก้ไข LaTeX',
      summary: 'เขียน LaTeX แล้วสร้าง PDF จริงในเบราว์เซอร์ โดยไม่ต้องอัปโหลด',
      keywords: [
        'latex ออนไลน์',
        'ทางเลือก overleaf',
        'คอมไพล์ latex',
        'โปรแกรมเขียน latex',
        'xelatex',
        'เทมเพลตรายงาน latex',
      ],
    },
    'latex-equation-editor': {
      name: 'เขียนสมการ LaTeX',
      summary: 'เขียนสมการพร้อมตัวอย่างสด แล้วส่งออกเป็น PNG หรือ SVG',
      keywords: ['เขียนสมการ latex', 'latex editor', 'พิมพ์สมการคณิตศาสตร์', 'latex ออนไลน์', 'equation editor'],
    },
    'class-timetable-maker': {
      name: 'ทำตารางเรียน',
      summary: 'จัดตารางรายสัปดาห์ของคุณ แล้วส่งออกเป็นรูปหรือ PDF',
      keywords: ['ทำตารางเรียน', 'ตารางเรียนออนไลน์', 'class timetable', 'ทำตารางเวลา', 'ตารางสอน'],
    },
    'assignment-tracker': {
      name: 'ติดตามงานและกำหนดส่ง',
      summary: 'จดงานและวันกำหนดส่งไว้บนอุปกรณ์ของคุณเอง',
      keywords: ['ติดตามงาน', 'จดงานที่ต้องส่ง', 'assignment tracker', 'เตือนกำหนดส่งงาน', 'ลิสต์งานนักเรียน'],
    },
    'cover-letter-builder': {
      name: 'สร้างจดหมายสมัครงาน',
      summary: 'กรอกเทมเพลตแล้วบันทึกจดหมายสมัครงานเป็น PDF',
      keywords: [
        'เขียนจดหมายสมัครงาน',
        'cover letter',
        'ทำ cover letter',
        'จดหมายแนะนำตัว',
        'cover letter builder',
      ],
    },
    'chemical-equation-balancer': {
      name: 'ดุลสมการเคมี',
      summary: 'ดุลสมการเคมีและคำนวณมวลโมเลกุล',
      keywords: [
        'ดุลสมการเคมี',
        'balance สมการเคมี',
        'chemical equation balancer',
        'คำนวณมวลโมเลกุล',
        'ปรับสมการเคมี',
      ],
    },
    'periodic-table': {
      name: 'ตารางธาตุ',
      summary: 'ตารางธาตุแบบโต้ตอบ พร้อมข้อมูลที่นักเรียนมักค้นหา',
      keywords: ['ตารางธาตุ', 'ตารางธาตุออนไลน์', 'periodic table', 'ดูธาตุ', 'ธาตุทั้งหมด'],
    },
    // Calculators
    'unit-converter': {
      name: 'แปลงหน่วย',
      summary: 'แปลงความยาว น้ำหนัก อุณหภูมิ พื้นที่ ปริมาตร ความเร็ว ข้อมูล และอื่นๆ',
      keywords: ['แปลงหน่วย', 'โปรแกรมแปลงหน่วย', 'unit converter', 'แปลงหน่วยออนไลน์', 'เครื่องมือแปลงหน่วย'],
    },
    'length-converter': {
      name: 'แปลงหน่วยความยาว',
      summary: 'แปลงระหว่างเมตร ฟุต นิ้ว ไมล์ กิโลเมตร และอื่นๆ',
      keywords: [
        'แปลงหน่วยความยาว',
        'แปลงนิ้วเป็นเซนติเมตร',
        'ฟุตเป็นเมตร',
        'แปลงไมล์เป็นกิโลเมตร',
        'length converter',
      ],
    },
    'weight-converter': {
      name: 'แปลงหน่วยน้ำหนัก',
      summary: 'แปลงระหว่างกิโลกรัม ปอนด์ ออนซ์ สโตน และตัน',
      keywords: ['แปลงหน่วยน้ำหนัก', 'แปลงปอนด์เป็นกิโล', 'กิโลกรัมเป็นปอนด์', 'แปลงออนซ์เป็นกรัม', 'weight converter'],
    },
    'temperature-converter': {
      name: 'แปลงอุณหภูมิ',
      summary: 'แปลงระหว่างเซลเซียส ฟาเรนไฮต์ เคลวิน และแรงคิน',
      keywords: ['แปลงอุณหภูมิ', 'องศาเซลเซียสเป็นฟาเรนไฮต์', 'แปลงฟาเรนไฮต์เป็นเซลเซียส', 'temperature converter'],
    },
    'area-converter': {
      name: 'แปลงหน่วยพื้นที่',
      summary: 'แปลงระหว่างตารางเมตร เอเคอร์ เฮกตาร์ ตารางฟุต',
      keywords: [
        'แปลงหน่วยพื้นที่',
        'แปลงไร่เป็นตารางเมตร',
        'ตารางวาเป็นตารางเมตร',
        'area converter',
        'แปลงตารางเมตร',
      ],
    },
    'volume-converter': {
      name: 'แปลงหน่วยปริมาตร',
      summary: 'แปลงระหว่างลิตร แกลลอน ถ้วย มิลลิลิตร และอื่นๆ',
      keywords: ['แปลงหน่วยปริมาตร', 'แปลงลิตรเป็นแกลลอน', 'แปลงมิลลิลิตร', 'volume converter', 'แปลงถ้วยเป็นมิลลิลิตร'],
    },
    'speed-converter': {
      name: 'แปลงหน่วยความเร็ว',
      summary: 'แปลงระหว่าง กม./ชม. ไมล์/ชม. เมตร/วินาที นอต และมัค',
      keywords: [
        'แปลงหน่วยความเร็ว',
        'แปลง km/h เป็น mph',
        'แปลงนอต',
        'speed converter',
        'กิโลเมตรต่อชั่วโมงเป็นไมล์',
      ],
    },
    'data-size-converter': {
      name: 'แปลงหน่วยขนาดข้อมูล',
      summary: 'แปลงบิต ไบต์ KB, MB, GB, TB และหน่วยฐานสอง KiB, MiB, GiB',
      keywords: ['แปลงหน่วยข้อมูล', 'แปลง mb เป็น gb', 'แปลงขนาดไฟล์', 'data size converter', 'แปลงไบต์'],
    },
    'pressure-converter': {
      name: 'แปลงหน่วยความดัน',
      summary: 'แปลงระหว่างปาสกาล บาร์ psi บรรยากาศ และ mmHg',
      keywords: ['แปลงหน่วยความดัน', 'แปลง psi เป็น bar', 'แปลงปาสกาล', 'pressure converter', 'แปลง mmhg'],
    },
    'energy-converter': {
      name: 'แปลงหน่วยพลังงาน',
      summary: 'แปลงระหว่างจูล แคลอรี kWh และ BTU',
      keywords: ['แปลงหน่วยพลังงาน', 'แปลงแคลอรีเป็นจูล', 'แปลง kwh', 'energy converter', 'แปลง btu'],
    },
    'time-converter': {
      name: 'แปลงหน่วยเวลา',
      summary: 'แปลงระหว่างวินาที นาที ชั่วโมง วัน สัปดาห์ และปี',
      keywords: ['แปลงหน่วยเวลา', 'แปลงชั่วโมงเป็นนาที', 'แปลงวันเป็นชั่วโมง', 'time converter', 'แปลงนาทีเป็นวินาที'],
    },
    'angle-converter': {
      name: 'แปลงหน่วยมุม',
      summary: 'แปลงระหว่างองศา เรเดียน เกรเดียน และรอบ',
      keywords: ['แปลงหน่วยมุม', 'แปลงองศาเป็นเรเดียน', 'เรเดียนเป็นองศา', 'angle converter'],
    },
    'power-converter': {
      name: 'แปลงหน่วยกำลัง',
      summary: 'แปลงระหว่างวัตต์ กิโลวัตต์ และแรงม้า',
      keywords: ['แปลงหน่วยกำลัง', 'แปลงแรงม้าเป็นวัตต์', 'แปลงวัตต์เป็นกิโลวัตต์', 'power converter', 'แรงม้าเป็นกิโลวัตต์'],
    },
    'scientific-calculator': {
      name: 'เครื่องคิดเลขวิทยาศาสตร์',
      summary: 'ตรีโกณมิติ ลอการิทึม เลขยกกำลัง และหน่วยความจำ ในเครื่องคิดเลขที่พิมพ์ได้',
      keywords: [
        'เครื่องคิดเลขวิทยาศาสตร์',
        'เครื่องคิดเลข sin cos tan',
        'scientific calculator',
        'เครื่องคิดเลขออนไลน์',
        'คิดเลขลอการิทึม',
      ],
    },
    'graphing-calculator': {
      name: 'เครื่องคิดเลขวาดกราฟ',
      summary: 'พล็อตฟังก์ชัน เพิ่มตัวเลื่อน และอ่านค่าจากกราฟ',
      keywords: ['วาดกราฟ', 'เครื่องมือวาดกราฟฟังก์ชัน', 'graphing calculator', 'พล็อตกราฟออนไลน์', 'วาดกราฟสมการ'],
    },
    'percentage-calculator': {
      name: 'คำนวณเปอร์เซ็นต์',
      summary: 'X% ของ Y กี่เปอร์เซ็นต์ เปอร์เซ็นต์ที่เปลี่ยน และอื่นๆ ในหน้าเดียว',
      keywords: ['คำนวณเปอร์เซ็นต์', 'คิดเปอร์เซ็นต์', 'percentage calculator', 'คิด % ออนไลน์', 'เครื่องคิดเลขเปอร์เซ็นต์'],
    },
    'percentage-change-calculator': {
      name: 'คำนวณเปอร์เซ็นต์ที่เปลี่ยนแปลง',
      summary: 'หาเปอร์เซ็นต์ที่เพิ่มขึ้นหรือลดลงจากตัวเลขหนึ่งไปอีกตัวเลขหนึ่ง',
      keywords: ['คำนวณเปอร์เซ็นต์การเปลี่ยนแปลง', 'เพิ่มขึ้นกี่เปอร์เซ็นต์', 'ลดลงกี่เปอร์เซ็นต์', 'percentage change'],
    },
    'percentage-increase-calculator': {
      name: 'คำนวณเพิ่มเปอร์เซ็นต์',
      summary: 'บวกเปอร์เซ็นต์เข้ากับตัวเลข',
      keywords: ['เพิ่มเปอร์เซ็นต์', 'บวกเปอร์เซ็นต์', 'percentage increase', 'คิดบวก %', 'เพิ่มราคากี่เปอร์เซ็นต์'],
    },
    'percentage-decrease-calculator': {
      name: 'คำนวณลดเปอร์เซ็นต์',
      summary: 'หักเปอร์เซ็นต์ออกจากตัวเลข',
      keywords: ['ลดเปอร์เซ็นต์', 'หักเปอร์เซ็นต์', 'percentage decrease', 'คิดลบ %', 'ลดราคากี่เปอร์เซ็นต์'],
    },
    'percentage-difference-calculator': {
      name: 'คำนวณเปอร์เซ็นต์ส่วนต่าง',
      summary: 'หาว่าตัวเลขสองตัวต่างกันกี่เปอร์เซ็นต์',
      keywords: ['เปอร์เซ็นต์ส่วนต่าง', 'ต่างกันกี่เปอร์เซ็นต์', 'percentage difference', 'เทียบเปอร์เซ็นต์สองค่า'],
    },
    'age-calculator': {
      name: 'คำนวณอายุ',
      summary: 'อายุที่แน่นอนเป็นปี เดือน และวัน พร้อมวันเกิดครั้งถัดไป',
      keywords: ['คำนวณอายุ', 'คิดอายุ', 'age calculator', 'นับอายุจากวันเกิด', 'อายุกี่ปีกี่เดือน'],
    },
    'date-difference-calculator': {
      name: 'คำนวณระยะห่างระหว่างวันที่',
      summary: 'จำนวนวัน สัปดาห์ เดือน และปีระหว่างสองวันที่',
      keywords: ['นับวันระหว่างวันที่', 'คำนวณจำนวนวัน', 'date difference', 'ห่างกันกี่วัน', 'คำนวณวันที่'],
    },
    'add-days-to-date': {
      name: 'บวกลบวันที่',
      summary: 'บวกหรือลบวัน สัปดาห์ เดือน หรือปีจากวันที่',
      keywords: ['บวกวันที่', 'อีก 30 วันคือวันไหน', 'add days to date', 'นับวันล่วงหน้า', 'คำนวณวันที่ล่วงหน้า'],
    },
    'working-days-calculator': {
      name: 'คำนวณวันทำงาน',
      summary: 'นับวันทำงานระหว่างวันที่ หรือบวกวันทำงาน พร้อมวันหยุด',
      keywords: ['คำนวณวันทำงาน', 'นับวันทำการ', 'working days calculator', 'คิดวันทำงาน', 'นับวันทำงานไม่รวมวันหยุด'],
    },
    'week-number-calculator': {
      name: 'คำนวณสัปดาห์ที่',
      summary: 'หาเลขสัปดาห์ ISO และวันที่เท่าไรของปีสำหรับวันที่ใดก็ได้',
      keywords: ['สัปดาห์ที่เท่าไร', 'เลขสัปดาห์', 'week number', 'วันนี้สัปดาห์ที่เท่าไรของปี', 'วันที่เท่าไรของปี'],
    },
    'bmi-calculator': {
      name: 'คำนวณ BMI',
      summary: 'คำนวณดัชนีมวลกายและช่วงน้ำหนักที่เหมาะสมกับส่วนสูงของคุณ',
      keywords: ['คำนวณ bmi', 'คิดค่า bmi', 'ดัชนีมวลกาย', 'bmi calculator', 'น้ำหนักที่เหมาะสม'],
    },
    'loan-calculator': {
      name: 'คำนวณเงินกู้',
      summary: 'ค่างวดต่อเดือน ดอกเบี้ยรวม และตารางผ่อนชำระแบบเต็ม',
      keywords: ['คำนวณเงินกู้', 'คิดค่างวด', 'คำนวณดอกเบี้ยเงินกู้', 'loan calculator', 'คำนวณผ่อนชำระ'],
    },
    'emi-calculator': {
      name: 'คำนวณค่างวด EMI',
      summary: 'คำนวณค่างวดรายเดือนของเงินกู้ และดูสัดส่วนดอกเบี้ย',
      keywords: ['คำนวณ emi', 'คำนวณค่างวดรายเดือน', 'emi calculator', 'คิดค่างวดผ่อน', 'คำนวณผ่อนรถ'],
    },
    'mortgage-calculator': {
      name: 'คำนวณสินเชื่อบ้าน',
      summary: 'ค่างวดสินเชื่อบ้านรายเดือน พร้อมภาษีทรัพย์สิน ประกัน และค่าธรรมเนียม',
      keywords: ['คำนวณสินเชื่อบ้าน', 'คำนวณผ่อนบ้าน', 'mortgage calculator', 'คิดค่างวดบ้าน', 'คำนวณกู้บ้าน'],
    },
    'compound-interest-calculator': {
      name: 'คำนวณดอกเบี้ยทบต้น',
      summary: 'ดูว่าเงินออมเติบโตอย่างไรด้วยดอกเบี้ยและเงินฝากสม่ำเสมอ',
      keywords: ['คำนวณดอกเบี้ยทบต้น', 'ดอกเบี้ยทบต้น', 'compound interest', 'คิดดอกเบี้ยเงินออม', 'คำนวณเงินออม'],
    },
    'discount-calculator': {
      name: 'คำนวณส่วนลด',
      summary: 'ราคาหลังลดราคา พร้อมภาษีถ้าต้องการ',
      keywords: ['คำนวณส่วนลด', 'คิดราคาลด', 'discount calculator', 'ลดกี่เปอร์เซ็นต์', 'คิดส่วนลดสินค้า'],
    },
    'tip-calculator': {
      name: 'คำนวณทิปและหารบิล',
      summary: 'คำนวณทิปและหารบิลระหว่างเพื่อน',
      keywords: ['คำนวณทิป', 'หารบิล', 'tip calculator', 'หารค่าอาหาร', 'คิดทิปร้านอาหาร'],
    },
    'salary-converter': {
      name: 'แปลงเงินเดือนและค่าแรงรายชั่วโมง',
      summary: 'แปลงค่าแรงรายชั่วโมงเป็นเงินเดือนรายปีและกลับกัน พร้อมประมาณรายได้สุทธิ',
      keywords: ['แปลงเงินเดือน', 'ค่าแรงรายชั่วโมง', 'salary converter', 'คิดเงินเดือนรายปี', 'เงินเดือนเป็นรายชั่วโมง'],
    },
    'profit-margin-calculator': {
      name: 'คำนวณกำไรขั้นต้น',
      summary: 'กำไร กำไรขั้นต้น และมาร์กอัปจากต้นทุนและราคา',
      keywords: ['คำนวณกำไร', 'คิดกำไรขั้นต้น', 'profit margin', 'คำนวณมาร์จิ้น', 'คิดกำไรจากต้นทุน'],
    },
    'break-even-calculator': {
      name: 'คำนวณจุดคุ้มทุน',
      summary: 'ต้องขายกี่หน่วยจึงจะคุ้มต้นทุน',
      keywords: ['คำนวณจุดคุ้มทุน', 'จุดคุ้มทุน', 'break even', 'คิดจุดคุ้มทุน', 'ต้องขายกี่ชิ้นถึงคุ้ม'],
    },
    'roi-calculator': {
      name: 'คำนวณ ROI',
      summary: 'ผลตอบแทนจากการลงทุนเป็นเปอร์เซ็นต์',
      keywords: ['คำนวณ roi', 'ผลตอบแทนการลงทุน', 'roi calculator', 'คิด roi', 'อัตราผลตอบแทน'],
    },
    'fraction-calculator': {
      name: 'คำนวณเศษส่วน',
      summary: 'บวก ลบ คูณ หารเศษส่วนและจำนวนคละ',
      keywords: ['คำนวณเศษส่วน', 'บวกเศษส่วน', 'fraction calculator', 'คูณหารเศษส่วน', 'เครื่องคิดเลขเศษส่วน'],
    },
    'quadratic-equation-solver': {
      name: 'แก้สมการกำลังสอง',
      summary: 'แก้สมการ ax² + bx + c = 0 ทีละขั้น รวมถึงรากเชิงซ้อน',
      keywords: ['แก้สมการกำลังสอง', 'สมการกำลังสอง', 'quadratic equation', 'หารากสมการ', 'สูตรแก้สมการกำลังสอง'],
    },
    'linear-equation-solver': {
      name: 'แก้ระบบสมการเชิงเส้น',
      summary: 'แก้ระบบสมการเชิงเส้นที่มี 2 ถึง 6 ตัวแปร',
      keywords: [
        'แก้ระบบสมการ',
        'ระบบสมการเชิงเส้น',
        'linear equation solver',
        'แก้สมการหลายตัวแปร',
        'สมการ 2 ตัวแปร',
      ],
    },
    'matrix-calculator': {
      name: 'คำนวณเมทริกซ์',
      summary: 'บวก คูณ ทรานสโพส หาอินเวอร์ส และดีเทอร์มิแนนต์ของเมทริกซ์',
      keywords: ['คำนวณเมทริกซ์', 'เมทริกซ์', 'matrix calculator', 'คูณเมทริกซ์', 'หาดีเทอร์มิแนนต์'],
    },
    'permutation-combination-calculator': {
      name: 'คำนวณการเรียงสับเปลี่ยนและการจัดหมู่',
      summary: 'nPr, nCr และแฟกทอเรียล ได้ค่าที่แน่นอนไม่ว่าเลขจะใหญ่แค่ไหน',
      keywords: ['คำนวณการจัดหมู่', 'การเรียงสับเปลี่ยน', 'npr ncr', 'คำนวณแฟกทอเรียล', 'permutation combination'],
    },
    'prime-factorization-calculator': {
      name: 'แยกตัวประกอบเฉพาะ',
      summary: 'แยกตัวเลขเป็นตัวประกอบเฉพาะ และตรวจว่าเป็นจำนวนเฉพาะหรือไม่',
      keywords: ['แยกตัวประกอบ', 'ตัวประกอบเฉพาะ', 'จำนวนเฉพาะ', 'prime factorization', 'เช็คจำนวนเฉพาะ'],
    },
    'statistics-calculator': {
      name: 'คำนวณสถิติ',
      summary: 'ค่าเฉลี่ย มัธยฐาน ฐานนิยม ควอร์ไทล์ และส่วนเบี่ยงเบนมาตรฐานของข้อมูลใดก็ได้',
      keywords: ['คำนวณสถิติ', 'หาค่าเฉลี่ย มัธยฐาน ฐานนิยม', 'statistics calculator', 'คำนวณค่าเฉลี่ย', 'หาควอร์ไทล์'],
    },
    'standard-deviation-calculator': {
      name: 'คำนวณส่วนเบี่ยงเบนมาตรฐาน',
      summary: 'ส่วนเบี่ยงเบนมาตรฐานและความแปรปรวนของตัวอย่างและประชากร พร้อมวิธีคิด',
      keywords: ['คำนวณส่วนเบี่ยงเบนมาตรฐาน', 'หา sd', 'standard deviation', 'คำนวณความแปรปรวน', 'คิด sd ออนไลน์'],
    },
    'number-base-converter': {
      name: 'แปลงเลขฐาน',
      summary: 'แปลงระหว่างเลขฐานสอง แปด สิบ สิบหก และฐานใดก็ได้ถึง 36',
      keywords: [
        'แปลงเลขฐาน',
        'เลขฐานสองเป็นฐานสิบ',
        'binary to decimal',
        'แปลงเลขฐานสิบหก',
        'number base converter',
      ],
    },
    'currency-converter': {
      name: 'แปลงสกุลเงิน',
      summary: 'แปลงเงินด้วยอัตราแลกเปลี่ยนรายวัน เก็บไว้ใช้แบบออฟไลน์ได้',
      keywords: ['แปลงสกุลเงิน', 'อัตราแลกเปลี่ยน', 'currency converter', 'แปลงเงินบาทเป็นดอลลาร์', 'คำนวณค่าเงิน'],
    },
    // Dev & Data
    'json-formatter': {
      name: 'จัดรูปแบบ JSON',
      summary: 'จัด JSON ให้อ่านง่าย พร้อมบอกบรรทัดและคอลัมน์ที่ผิดพอดี',
      keywords: [
        'จัดรูปแบบ json',
        'json formatter',
        'json pretty print',
        'ทำ json ให้อ่านง่าย',
        'จัดรูป json ออนไลน์',
      ],
    },
    'json-validator': {
      name: 'ตรวจสอบ JSON',
      summary: 'ตรวจ JSON และดูว่าผิดตรงไหนด้วยภาษาที่เข้าใจง่าย',
      keywords: ['ตรวจสอบ json', 'json validator', 'เช็ค json', 'ตรวจ json ผิด', 'validate json'],
    },
    'json-minifier': {
      name: 'ย่อ JSON',
      summary: 'ลบช่องว่างออกจาก JSON ให้เล็กที่สุดเท่าที่ทำได้',
      keywords: ['ย่อ json', 'json minify', 'บีบอัด json', 'ลบช่องว่าง json', 'json minifier'],
    },
    'json-to-csv': {
      name: 'JSON เป็น CSV',
      summary: 'แปลงรายการ JSON เป็นไฟล์ CSV ที่เปิดใน Excel หรือ Sheets ได้',
      keywords: ['แปลง json เป็น csv', 'json to csv', 'json เป็น excel', 'แปลง json เป็นตาราง'],
    },
    'csv-to-json': {
      name: 'CSV เป็น JSON',
      summary: 'แปลงแถว CSV เป็นอาร์เรย์ JSON ตรวจจับตัวคั่นอัตโนมัติ',
      keywords: ['แปลง csv เป็น json', 'csv to json', 'excel เป็น json', 'แปลงตารางเป็น json'],
    },
    'json-to-yaml': {
      name: 'JSON เป็น YAML',
      summary: 'แปลง JSON เป็น YAML ที่สะอาดในคลิกเดียว',
      keywords: ['แปลง json เป็น yaml', 'json to yaml', 'json เป็น yml', 'แปลง json ออนไลน์'],
    },
    'yaml-to-json': {
      name: 'YAML เป็น JSON',
      summary: 'แปลง YAML (รวมถึง YAML หลายเอกสาร) เป็น JSON ที่จัดรูปแบบแล้ว',
      keywords: ['แปลง yaml เป็น json', 'yaml to json', 'yml เป็น json', 'แปลง yaml ออนไลน์'],
    },
    'json-to-typescript': {
      name: 'JSON เป็น TypeScript',
      summary: 'สร้างชนิดข้อมูล TypeScript จากตัวอย่าง JSON',
      keywords: [
        'json เป็น typescript',
        'json to typescript',
        'สร้าง type จาก json',
        'สร้าง interface typescript',
      ],
    },
    'json-sort-keys': {
      name: 'เรียงคีย์ JSON',
      summary: 'เรียงทุกคีย์ในไฟล์ JSON ตามตัวอักษร',
      keywords: ['เรียงคีย์ json', 'json sort keys', 'เรียงลำดับ json', 'จัดเรียงคีย์ json'],
    },
    'base64-encode': {
      name: 'เข้ารหัส Base64',
      summary: 'เข้ารหัสข้อความหรือไฟล์ใดก็ได้เป็น Base64 แบบมาตรฐานหรือปลอดภัยกับ URL',
      keywords: [
        'เข้ารหัส base64',
        'base64 encode',
        'แปลงข้อความเป็น base64',
        'แปลงไฟล์เป็น base64',
        'base64 ออนไลน์',
      ],
    },
    'base64-decode': {
      name: 'ถอดรหัส Base64',
      summary: 'ถอดรหัส Base64 กลับเป็นข้อความ หรือดาวน์โหลดเป็นไฟล์',
      keywords: ['ถอดรหัส base64', 'base64 decode', 'แปลง base64 เป็นข้อความ', 'base64 เป็นไฟล์', 'อ่าน base64'],
    },
    'url-encode': {
      name: 'เข้ารหัส URL',
      summary: 'เข้ารหัสข้อความแบบเปอร์เซ็นต์ให้ปลอดภัยเมื่ออยู่ในลิงก์',
      keywords: ['เข้ารหัส url', 'url encode', 'percent encoding', 'แปลงภาษาไทยใน url', 'encode ลิงก์'],
    },
    'url-decode': {
      name: 'ถอดรหัส URL',
      summary: 'ถอดรหัส %20 และข้อความที่เข้ารหัสแบบเปอร์เซ็นต์อื่นๆ',
      keywords: ['ถอดรหัส url', 'url decode', 'แปลง %e0 เป็นภาษาไทย', 'อ่านลิงก์ที่เข้ารหัส', 'decode ลิงก์'],
    },
    'html-entities-encoder': {
      name: 'เข้ารหัส HTML Entity',
      summary: 'แปลง < > & และเครื่องหมายคำพูดให้ข้อความปลอดภัยใน HTML',
      keywords: ['html entity encode', 'เข้ารหัส html', 'escape html', 'แปลงอักขระพิเศษ html', 'html escape'],
    },
    'html-entities-decoder': {
      name: 'ถอดรหัส HTML Entity',
      summary: 'แปลง &amp; &lt; &#39; และ entity อื่นๆ กลับเป็นข้อความ',
      keywords: ['html entity decode', 'ถอดรหัส html', 'unescape html', 'แปลง &amp; กลับ', 'html decode'],
    },
    'jwt-decoder': {
      name: 'ถอดรหัส JWT',
      summary: 'อ่านเฮดเดอร์และเพย์โหลดของ JSON Web Token โดยไม่ส่งไปไหน',
      keywords: ['ถอดรหัส jwt', 'jwt decoder', 'อ่าน jwt', 'ดู jwt token', 'jwt decode ออนไลน์'],
    },
    'hash-generator': {
      name: 'สร้างแฮช',
      summary: 'แฮช MD5, SHA-1, SHA-256, SHA-512, SHA-3 และ BLAKE3 ของข้อความใดก็ได้',
      keywords: ['สร้างแฮช', 'hash generator', 'สร้าง sha256', 'สร้าง md5', 'แฮชข้อความ'],
    },
    'md5-hash-generator': {
      name: 'สร้างแฮช MD5',
      summary: 'หาแฮช MD5 ของข้อความหรือไฟล์',
      keywords: ['สร้าง md5', 'md5 hash', 'md5 generator', 'แปลงข้อความเป็น md5', 'เช็ค md5 ไฟล์'],
    },
    'sha256-hash-generator': {
      name: 'สร้างแฮช SHA-256',
      summary: 'หาแฮช SHA-256 ของข้อความหรือไฟล์',
      keywords: ['สร้าง sha256', 'sha256 hash', 'sha-256 generator', 'แปลงข้อความเป็น sha256', 'เช็ค sha256 ไฟล์'],
    },
    'hmac-generator': {
      name: 'สร้าง HMAC',
      summary: 'เซ็นข้อความด้วยคีย์ลับโดยใช้ HMAC-SHA256 และอื่นๆ',
      keywords: ['สร้าง hmac', 'hmac generator', 'hmac sha256', 'เซ็นข้อความด้วย hmac', 'คำนวณ hmac'],
    },
    'file-checksum': {
      name: 'ตรวจ Checksum ของไฟล์',
      summary: 'คำนวณและตรวจแฮชของไฟล์ใดก็ได้ แม้จะใหญ่หลายกิกะไบต์',
      keywords: [
        'ตรวจ checksum',
        'เช็ค checksum ไฟล์',
        'file checksum',
        'ตรวจสอบแฮชไฟล์',
        'เช็ค sha256 ไฟล์ที่โหลด',
      ],
    },
    'uuid-generator': {
      name: 'สร้าง UUID',
      summary: 'สร้าง UUID v4 และ v7 ครั้งละหนึ่งหรือเป็นพันตัว',
      keywords: ['สร้าง uuid', 'uuid generator', 'สร้าง guid', 'uuid v4', 'สุ่ม uuid'],
    },
    'nanoid-generator': {
      name: 'สร้าง NanoID',
      summary: 'สร้างไอดีสุ่มสั้นๆ ที่ปลอดภัยกับ URL กำหนดความยาวและชุดตัวอักษรเองได้',
      keywords: ['สร้าง nanoid', 'nanoid generator', 'สร้างไอดีสุ่ม', 'สุ่มไอดีสั้น', 'nanoid ออนไลน์'],
    },
    'ulid-generator': {
      name: 'สร้าง ULID',
      summary: 'สร้าง ULID ที่เรียงลำดับได้ และอ่านเวลาที่อยู่ข้างใน',
      keywords: ['สร้าง ulid', 'ulid generator', 'ไอดีเรียงตามเวลา', 'ulid ออนไลน์', 'ถอด ulid'],
    },
    'unix-timestamp-converter': {
      name: 'แปลง Unix Timestamp',
      summary: 'แปลงเวลา Unix เป็นวันที่และกลับกัน ในเขตเวลาใดก็ได้',
      keywords: [
        'แปลง unix timestamp',
        'timestamp เป็นวันที่',
        'unix time converter',
        'epoch converter',
        'แปลง timestamp',
      ],
    },
    'regex-tester': {
      name: 'ทดสอบ Regex',
      summary: 'ทดสอบนิพจน์ทั่วไปสดๆ พร้อมกลุ่ม คำอธิบาย และการแทนที่',
      keywords: ['ทดสอบ regex', 'regex tester', 'regular expression', 'เทส regex ออนไลน์', 'ตรวจ regex'],
    },
    'api-tester': {
      name: 'ทดสอบ API',
      summary: 'ส่งคำขอ HTTP แล้วอ่านผลตอบกลับ: พารามิเตอร์ เฮดเดอร์ บอดี้ การยืนยันตัวตน และ cURL',
      keywords: [
        'ทดสอบ api ออนไลน์',
        'rest client',
        'ส่ง request http',
        'ลอง api',
        'เครื่องมือทดสอบ api',
        'curl ออนไลน์',
      ],
    },
    'cron-expression-explainer': {
      name: 'อธิบาย Cron Expression',
      summary: 'อธิบายตารางเวลา cron เป็นคำพูด และแสดงเวลารันครั้งถัดไป',
      keywords: ['อธิบาย cron', 'cron expression', 'cron explainer', 'ตั้งเวลา cron', 'แปล cron เป็นภาษาคน'],
    },
    'xml-formatter': {
      name: 'จัดรูปแบบ XML',
      summary: 'จัดรูปแบบและตรวจสอบ XML',
      keywords: ['จัดรูปแบบ xml', 'xml formatter', 'ตรวจสอบ xml', 'xml pretty print', 'xml validator'],
    },
    'sql-formatter': {
      name: 'จัดรูปแบบ SQL',
      summary: 'จัดรูปแบบและย่อคำสั่ง SQL',
      keywords: ['จัดรูปแบบ sql', 'sql formatter', 'ทำ sql ให้อ่านง่าย', 'sql beautifier', 'จัดรูป query'],
    },
    'code-beautifier': {
      name: 'จัดรูปแบบโค้ด HTML, CSS และ JS',
      summary: 'จัดรูปแบบและย่อ HTML, CSS และ JavaScript',
      keywords: ['จัดรูปแบบโค้ด', 'code beautifier', 'html formatter', 'css minify', 'javascript beautifier'],
    },
    'csv-viewer': {
      name: 'ดูและแก้ไข CSV',
      summary: 'เปิด เรียง กรอง และแก้ไขไฟล์ CSV',
      keywords: ['เปิดไฟล์ csv', 'csv viewer', 'แก้ไข csv ออนไลน์', 'ดูไฟล์ csv', 'csv editor'],
    },
    'csv-charts': {
      name: 'ทำกราฟจาก CSV',
      summary: 'สร้างกราฟอย่างรวดเร็วจากไฟล์ CSV',
      keywords: ['ทำกราฟจาก csv', 'csv to chart', 'สร้างกราฟจากไฟล์ csv', 'csv charts', 'วาดกราฟข้อมูล'],
    },
    'mock-data-generator': {
      name: 'สร้างข้อมูลจำลอง',
      summary: 'สร้างชื่อ ที่อยู่ และแถวข้อมูลปลอมเป็น JSON หรือ CSV',
      keywords: ['สร้างข้อมูลจำลอง', 'mock data generator', 'ข้อมูลปลอมสำหรับทดสอบ', 'fake data', 'สร้างข้อมูลทดสอบ'],
    },
    'http-status-codes': {
      name: 'รหัสสถานะ HTTP',
      summary: 'ตารางอ้างอิงรหัสสถานะ HTTP ทุกตัว ค้นหาได้',
      keywords: [
        'http status code',
        'รหัสสถานะ http',
        '404 คืออะไร',
        'http error code',
        'ความหมาย status code',
      ],
    },
    'curl-to-code': {
      name: 'แปลง cURL เป็นโค้ด',
      summary: 'แปลงคำสั่ง cURL เป็น fetch, axios หรือ Python',
      keywords: ['curl เป็นโค้ด', 'curl to code', 'แปลง curl เป็น fetch', 'curl to python', 'curl converter'],
    },
    // Color & Design
    'color-picker': {
      name: 'เลือกสีและแปลงรหัสสี',
      summary: 'เลือกสีแล้วรับรหัส HEX, RGB, HSL, OKLCH และอื่นๆ',
      keywords: ['เลือกสี', 'color picker', 'แปลงรหัสสี', 'หารหัสสี', 'ตัวเลือกสีออนไลน์'],
    },
    'hex-to-rgb': {
      name: 'HEX เป็น RGB',
      summary: 'แปลงรหัสสี HEX เป็น RGB',
      keywords: ['แปลง hex เป็น rgb', 'hex to rgb', 'รหัสสี hex เป็น rgb', 'แปลงรหัสสี'],
    },
    'rgb-to-hex': {
      name: 'RGB เป็น HEX',
      summary: 'แปลงค่า RGB เป็นรหัสสี HEX',
      keywords: ['แปลง rgb เป็น hex', 'rgb to hex', 'rgb เป็นรหัสสี hex', 'หารหัส hex จาก rgb'],
    },
    'hex-to-hsl': {
      name: 'HEX เป็น HSL',
      summary: 'แปลงรหัสสี HEX เป็น HSL',
      keywords: ['แปลง hex เป็น hsl', 'hex to hsl', 'รหัสสี hsl', 'แปลงสีเป็น hsl'],
    },
    'oklch-converter': {
      name: 'แปลงสีเป็น OKLCH',
      summary: 'แปลงสีใดก็ได้เป็น OKLCH, OKLAB และ LCH',
      keywords: ['แปลงสีเป็น oklch', 'oklch converter', 'oklab', 'hex เป็น oklch', 'oklch คืออะไร'],
    },
    'palette-generator': {
      name: 'สร้างชุดสี',
      summary: 'สร้างชุดสีที่เข้ากันจากสีเดียว',
      keywords: ['สร้างชุดสี', 'จานสี', 'color palette generator', 'ชุดสีที่เข้ากัน', 'สุ่มชุดสี'],
    },
    'color-palette-from-image': {
      name: 'ดึงชุดสีจากรูปภาพ',
      summary: 'ดึงสีหลักออกจากรูปถ่ายใดก็ได้',
      keywords: ['ดึงสีจากรูป', 'หาสีจากรูปภาพ', 'color palette from image', 'ชุดสีจากรูป', 'เลือกสีจากภาพ'],
    },
    'gradient-generator': {
      name: 'สร้าง CSS Gradient',
      summary: 'ออกแบบการไล่สีแบบเส้นตรง วงกลม และกรวย แล้วคัดลอก CSS',
      keywords: ['สร้าง gradient', 'css gradient generator', 'ไล่สี css', 'ทำสีไล่เฉด', 'gradient สวยๆ'],
    },
    'contrast-checker': {
      name: 'ตรวจคอนทราสต์สี',
      summary: 'ตรวจสีข้อความและพื้นหลังตามเกณฑ์ WCAG AA และ AAA',
      keywords: [
        'ตรวจคอนทราสต์',
        'contrast checker',
        'wcag contrast',
        'เช็คสีตัวอักษรกับพื้นหลัง',
        'ตรวจความอ่านง่ายของสี',
      ],
    },
    'color-shades-generator': {
      name: 'สร้างเฉดสี',
      summary: 'สร้างเฉดสี 50 ถึง 950 จากสีใดก็ได้',
      keywords: ['สร้างเฉดสี', 'color shades', 'เฉดสีอ่อนเข้ม', 'tailwind shades', 'ไล่ระดับสี'],
    },
    'random-color-generator': {
      name: 'สุ่มสี',
      summary: 'สุ่มสีสวยๆ ให้คุณ',
      keywords: ['สุ่มสี', 'random color', 'เครื่องมือสุ่มสี', 'สุ่มรหัสสี', 'สีสุ่ม'],
    },
    'box-shadow-generator': {
      name: 'สร้าง CSS Box Shadow',
      summary: 'สร้างเงากล่องหลายชั้นที่นุ่มนวล แล้วคัดลอก CSS',
      keywords: ['สร้าง box shadow', 'css box shadow', 'ทำเงา css', 'box shadow generator', 'เงากล่อง css'],
    },
    'glassmorphism-generator': {
      name: 'สร้าง CSS Glassmorphism',
      summary: 'สร้างเอฟเฟกต์กระจกฝ้าด้วยการเบลอพื้นหลัง',
      keywords: ['glassmorphism', 'css glassmorphism', 'เอฟเฟกต์กระจกฝ้า', 'backdrop blur css', 'ทำ ui กระจก'],
    },
    'px-to-rem': {
      name: 'แปลง PX เป็น REM',
      summary: 'แปลงพิกเซลเป็น rem และ rem เป็นพิกเซล',
      keywords: ['px เป็น rem', 'px to rem', 'แปลง px เป็น rem', 'rem เป็น px', 'คำนวณ rem'],
    },
    'type-scale-calculator': {
      name: 'คำนวณสัดส่วนขนาดตัวอักษร',
      summary: 'สร้างสเกลขนาดฟอนต์จากขนาดฐานและอัตราส่วน',
      keywords: ['type scale', 'สัดส่วนขนาดฟอนต์', 'type scale calculator', 'คำนวณขนาดฟอนต์', 'modular scale'],
    },
    // QR & Generators
    'qr-code-generator': {
      name: 'สร้างคิวอาร์โค้ด',
      summary: 'สร้างคิวอาร์โค้ดสำหรับลิงก์ ข้อความ Wi-Fi รายชื่อติดต่อ และอื่นๆ ดาวน์โหลดเป็น SVG ได้',
      keywords: ['สร้างคิวอาร์โค้ด', 'สร้าง qr code', 'ทำ qr code', 'qr code generator', 'สร้างคิวอาร์โค้ดฟรี'],
    },
    'url-qr-code': {
      name: 'สร้างคิวอาร์โค้ดลิงก์',
      summary: 'เปลี่ยนที่อยู่เว็บใดก็ได้เป็นคิวอาร์โค้ด',
      keywords: [
        'สร้าง qr code ลิงก์',
        'แปลงลิงก์เป็น qr code',
        'url qr code',
        'ทำ qr code เว็บไซต์',
        'qr code จากลิงก์',
      ],
    },
    'wifi-qr-code': {
      name: 'สร้างคิวอาร์โค้ด Wi-Fi',
      summary: 'ให้แขกเชื่อมต่อ Wi-Fi ของคุณด้วยการสแกนคิวอาร์โค้ด',
      keywords: [
        'สร้าง qr code wifi',
        'qr code ไวไฟ',
        'wifi qr code',
        'แชร์ wifi ด้วย qr',
        'ทำ qr code รหัสไวไฟ',
      ],
    },
    'vcard-qr-code': {
      name: 'สร้างคิวอาร์โค้ดนามบัตร',
      summary: 'แชร์ข้อมูลติดต่อของคุณด้วยคิวอาร์โค้ด',
      keywords: ['qr code นามบัตร', 'สร้าง vcard qr', 'vcard qr code', 'qr code ข้อมูลติดต่อ', 'ทำ qr นามบัตร'],
    },
    'email-qr-code': {
      name: 'สร้างคิวอาร์โค้ดอีเมล',
      summary: 'สร้างคิวอาร์โค้ดที่เปิดอีเมลพร้อมส่ง',
      keywords: ['qr code อีเมล', 'สร้าง qr code email', 'email qr code', 'ทำ qr ส่งอีเมล'],
    },
    'sms-qr-code': {
      name: 'สร้างคิวอาร์โค้ด SMS',
      summary: 'สร้างคิวอาร์โค้ดที่เปิดข้อความ SMS',
      keywords: ['qr code sms', 'สร้าง qr code ข้อความ', 'sms qr code', 'ทำ qr ส่งข้อความ'],
    },
    'qr-code-scanner': {
      name: 'สแกนคิวอาร์โค้ด',
      summary: 'สแกนคิวอาร์โค้ดด้วยกล้อง หรือจากรูปภาพ',
      keywords: ['สแกน qr code', 'สแกนคิวอาร์โค้ด', 'qr code scanner', 'อ่าน qr code จากรูป', 'สแกน qr ออนไลน์'],
    },
    'invoice-generator': {
      name: 'สร้างใบแจ้งหนี้',
      summary: 'สร้างใบแจ้งหนี้แบบแยกรายการพร้อมภาษีและส่วนลด เก็บไว้บนอุปกรณ์ของคุณเท่านั้น',
      keywords: ['สร้างใบแจ้งหนี้', 'ทำใบแจ้งหนี้', 'invoice generator', 'ใบแจ้งหนี้ออนไลน์', 'ทำ invoice ฟรี'],
    },
    'receipt-generator': {
      name: 'สร้างใบเสร็จ',
      summary: 'สร้างใบเสร็จแบบง่าย',
      keywords: ['สร้างใบเสร็จ', 'ทำใบเสร็จรับเงิน', 'receipt generator', 'ใบเสร็จออนไลน์', 'ทำใบเสร็จฟรี'],
    },
    'wheel-spinner': {
      name: 'วงล้อสุ่ม',
      summary: 'หมุนวงล้อรายชื่อหรือตัวเลือก แล้วได้ผู้ชนะแบบสุ่มอย่างยุติธรรม',
      keywords: ['วงล้อสุ่ม', 'หมุนวงล้อ', 'wheel spinner', 'วงล้อสุ่มชื่อ', 'วงล้อเลือกของกิน'],
    },
    'random-name-picker': {
      name: 'สุ่มรายชื่อ',
      summary: 'สุ่มเลือกหนึ่งชื่อหรือหลายชื่อจากรายการ',
      keywords: ['สุ่มรายชื่อ', 'สุ่มชื่อ', 'random name picker', 'จับฉลากรายชื่อ', 'สุ่มเลือกคน'],
    },
    'random-number-generator': {
      name: 'สุ่มตัวเลข',
      summary: 'สุ่มตัวเลขในช่วงใดก็ได้ ซ้ำหรือไม่ซ้ำก็ได้',
      keywords: ['สุ่มตัวเลข', 'สุ่มเลข', 'random number generator', 'สุ่มเลขออนไลน์', 'สุ่มเลขเด็ด'],
    },
    'dice-roller': {
      name: 'ทอยลูกเต๋า',
      summary: 'ทอย d6, d20 หรือลูกเต๋าแบบใดก็ได้ เช่น 3d8+2',
      keywords: ['ทอยลูกเต๋า', 'ทอยเต๋า', 'dice roller', 'ลูกเต๋าออนไลน์', 'ทอยเต๋า d20'],
    },
    'coin-flip': {
      name: 'โยนเหรียญ',
      summary: 'โยนเหรียญที่ยุติธรรมหนึ่งครั้งหรือหลายครั้ง',
      keywords: ['โยนเหรียญ', 'โยนหัวก้อย', 'coin flip', 'หัวหรือก้อย', 'โยนเหรียญออนไลน์'],
    },
    'team-generator': {
      name: 'สุ่มแบ่งทีม',
      summary: 'แบ่งรายชื่อออกเป็นทีมแบบสุ่มอย่างยุติธรรม',
      keywords: ['สุ่มแบ่งทีม', 'แบ่งกลุ่มสุ่ม', 'team generator', 'จัดทีมสุ่ม', 'สุ่มแบ่งกลุ่ม'],
    },
    'utm-link-builder': {
      name: 'สร้างลิงก์ UTM',
      summary: 'เพิ่มพารามิเตอร์ติดตาม UTM ให้ลิงก์ใดก็ได้',
      keywords: ['สร้างลิงก์ utm', 'utm builder', 'utm link builder', 'ทำ utm', 'ติดตามลิงก์ แคมเปญ'],
    },
    'tracking-link-cleaner': {
      name: 'ล้างการติดตามในลิงก์',
      summary: 'ลบการติดตาม utm_, fbclid และ gclid ออกจากลิงก์',
      keywords: ['ลบ utm', 'ล้างลิงก์', 'ลบ fbclid', 'tracking link cleaner', 'ทำลิงก์ให้สะอาด'],
    },
    'calendar-event-generator': {
      name: 'สร้างกิจกรรมปฏิทิน (ICS)',
      summary: 'สร้างไฟล์ .ics ที่เพิ่มกิจกรรมลงในปฏิทินใดก็ได้',
      keywords: [
        'สร้างไฟล์ ics',
        'ทำกิจกรรมปฏิทิน',
        'ics generator',
        'เพิ่มนัดหมายลงปฏิทิน',
        'calendar event generator',
      ],
    },
    'barcode-generator': {
      name: 'สร้างบาร์โค้ด',
      summary: 'สร้างบาร์โค้ด Code 128, EAN และ UPC',
      keywords: ['สร้างบาร์โค้ด', 'ทำบาร์โค้ด', 'barcode generator', 'บาร์โค้ดออนไลน์', 'สร้าง barcode ฟรี'],
    },
    'signature-maker': {
      name: 'สร้างลายเซ็น',
      summary: 'วาดหรือพิมพ์ลายเซ็น แล้วดาวน์โหลดเป็น PNG พื้นโปร่งใส',
      keywords: ['สร้างลายเซ็น', 'ทำลายเซ็นออนไลน์', 'signature maker', 'ลายเซ็นพื้นโปร่งใส', 'วาดลายเซ็น'],
    },
    // Privacy & Security
    'password-generator': {
      name: 'สร้างรหัสผ่าน',
      summary: 'สร้างรหัสผ่านสุ่มที่แข็งแรงด้วยตัวสุ่มที่ปลอดภัยของเบราว์เซอร์',
      keywords: ['สร้างรหัสผ่าน', 'สุ่มรหัสผ่าน', 'password generator', 'ตั้งรหัสผ่านแข็งแรง', 'สร้างพาสเวิร์ด'],
    },
    'password-strength-checker': {
      name: 'ตรวจความแข็งแรงของรหัสผ่าน',
      summary: 'ดูว่ารหัสผ่านจะทนได้นานแค่ไหน โดยไม่ส่งไปไหน',
      keywords: [
        'ตรวจรหัสผ่าน',
        'เช็คความแข็งแรงรหัสผ่าน',
        'password strength checker',
        'รหัสผ่านปลอดภัยไหม',
        'ทดสอบรหัสผ่าน',
      ],
    },
    'passphrase-generator': {
      name: 'สร้างวลีรหัสผ่าน',
      summary: 'สร้างวลีรหัสผ่านที่จำง่ายจากคำสุ่ม',
      keywords: ['สร้างวลีรหัสผ่าน', 'passphrase generator', 'รหัสผ่านจำง่าย', 'สุ่มคำเป็นรหัสผ่าน', 'passphrase'],
    },
    'api-key-generator': {
      name: 'สร้างคีย์ API และ Secret',
      summary: 'สร้างโทเคนสุ่มแบบ hex, Base64 หรือตัวอักษรและตัวเลข',
      keywords: ['สร้าง api key', 'api key generator', 'สร้าง secret key', 'สร้างโทเคนสุ่ม', 'สุ่ม secret'],
    },
    'text-encryptor': {
      name: 'เข้ารหัสและถอดรหัสข้อความ',
      summary: 'เข้ารหัสข้อความด้วยรหัสผ่านโดยใช้ AES-256 ไม่มีการส่งออนไลน์',
      keywords: ['เข้ารหัสข้อความ', 'ถอดรหัสข้อความ', 'text encryptor', 'aes 256 ข้อความ', 'เข้ารหัสข้อความออนไลน์'],
    },
    'file-encryptor': {
      name: 'เข้ารหัสและถอดรหัสไฟล์',
      summary: 'ล็อกไฟล์ใดก็ได้ด้วยรหัสผ่านโดยใช้ AES-256 ในเบราว์เซอร์',
      keywords: ['เข้ารหัสไฟล์', 'ล็อกไฟล์ด้วยรหัสผ่าน', 'file encryptor', 'ถอดรหัสไฟล์', 'ใส่รหัสไฟล์'],
    },
    'metadata-cleaner': {
      name: 'ล้างเมทาดาตา',
      summary: 'ลบเมทาดาตาที่ซ่อนอยู่จากรูปภาพ PDF และไฟล์ Office',
      keywords: ['ล้างเมทาดาตา', 'ลบเมทาดาตาไฟล์', 'metadata cleaner', 'ลบข้อมูลที่ซ่อนในไฟล์', 'ลบข้อมูลส่วนตัวในไฟล์'],
    },
    'browser-privacy-check': {
      name: 'ตรวจความเป็นส่วนตัวของเบราว์เซอร์',
      summary: 'ดูว่าเบราว์เซอร์ของคุณเปิดเผยอะไรเกี่ยวกับคุณบ้าง',
      keywords: [
        'ตรวจความเป็นส่วนตัว',
        'เบราว์เซอร์เปิดเผยอะไร',
        'browser privacy check',
        'เช็คข้อมูลเบราว์เซอร์',
        'ตรวจ fingerprint',
      ],
    },
    'network-proof-badge': {
      name: 'พิสูจน์ไม่อัปโหลด',
      summary: 'หลักฐานแบบสดว่าไม่มีอะไรถูกอัปโหลดขณะที่คุณใช้เครื่องมือ',
      keywords: ['พิสูจน์ว่าไม่อัปโหลด', 'network proof', 'ตรวจการส่งข้อมูล', 'ไฟล์ปลอดภัยไหม', 'ไม่อัปโหลดไฟล์'],
    },
    // Time & Focus
    'pomodoro-timer': {
      name: 'จับเวลาโพโมโดโร',
      summary: 'วงรอบโฟกัสและพัก มีเสียงเตือนเมื่อจบแต่ละช่วง ในเบราว์เซอร์',
      keywords: ['โพโมโดโร', 'จับเวลาอ่านหนังสือ', 'pomodoro timer', 'จับเวลาโฟกัส', 'นาฬิกาโพโมโดโร'],
    },
    'countdown-timer': {
      name: 'นับถอยหลัง',
      summary: 'นับถอยหลังถึงวันที่กำหนด แล้วแชร์ลิงก์พร้อมชื่อกิจกรรม',
      keywords: ['นับถอยหลัง', 'countdown timer', 'นับถอยหลังวันสอบ', 'นับถอยหลังถึงวันเกิด', 'นาฬิกานับถอยหลังออนไลน์'],
    },
    'online-timer': {
      name: 'ตั้งเวลาออนไลน์',
      summary: 'ตั้งเวลาเป็นนาทีหรือชั่วโมง มีปุ่มหยุดชั่วคราวและเสียงปลุก',
      keywords: ['ตั้งเวลา', 'จับเวลาถอยหลัง', 'online timer', 'นาฬิกาจับเวลา', 'ตั้งเวลาออนไลน์'],
    },
    'world-clock': {
      name: 'นาฬิกาโลก',
      summary: 'ดูเวลาของหลายเมืองพร้อมกันเคียงข้างกัน',
      keywords: ['นาฬิกาโลก', 'เวลาทั่วโลก', 'world clock', 'ดูเวลาต่างประเทศ', 'เวลาตอนนี้ที่อื่น'],
    },
    'time-zone-converter': {
      name: 'แปลงเขตเวลา',
      summary: 'แปลงเวลาจากเขตเวลาหนึ่งไปอีกเขตหนึ่ง รวมถึงเวลาออมแสง',
      keywords: [
        'แปลงเขตเวลา',
        'แปลงเวลาต่างประเทศ',
        'time zone converter',
        'เวลาไทยเป็นเวลาอเมริกา',
        'เทียบเวลาโลก',
      ],
    },
    'meeting-planner': {
      name: 'ตัวช่วยนัดประชุมข้ามเขตเวลา',
      summary: 'หาชั่วโมงที่ทุกคนสะดวกในหลายเขตเวลา',
      keywords: [
        'นัดประชุมข้ามเขตเวลา',
        'meeting planner',
        'หาเวลาประชุม',
        'นัดประชุมต่างประเทศ',
        'วางแผนประชุมออนไลน์',
      ],
    },
    stopwatch: {
      name: 'นาฬิกาจับเวลา',
      summary: 'นาฬิกาจับเวลาพร้อมแลป ที่นับต่อไปแม้อยู่เบื้องหลัง',
      keywords: ['นาฬิกาจับเวลา', 'จับเวลา', 'stopwatch', 'สต็อปวอทช์', 'จับเวลาออนไลน์'],
    },
    'scratchpad-notes': {
      name: 'จดโน้ตด่วน',
      summary: 'จดโน้ตที่บันทึกอัตโนมัติขณะพิมพ์ ใช้ markdown ได้ และไม่ออกจากอุปกรณ์ของคุณ',
      keywords: ['จดโน้ตออนไลน์', 'โน้ตด่วน', 'scratchpad', 'แอปจดบันทึก', 'จดบันทึกในเบราว์เซอร์'],
    },
    'todo-kanban-board': {
      name: 'รายการงานและบอร์ด Kanban',
      summary: 'ย้ายงานข้ามคอลัมน์บนบอร์ดที่เก็บไว้บนอุปกรณ์ของคุณ',
      keywords: ['kanban board', 'บอร์ดจัดการงาน', 'todo list ออนไลน์', 'รายการสิ่งที่ต้องทำ', 'จัดการงาน kanban'],
    },
    'ambient-sounds': {
      name: 'เสียงช่วยโฟกัส',
      summary: 'เสียงฝน เสียงรบกวนสีต่างๆ และ binaural beats ช่วยให้มีสมาธิ',
      keywords: ['เสียงฝน', 'เสียงช่วยโฟกัส', 'white noise', 'เสียงสมาธิอ่านหนังสือ', 'ambient sounds'],
    },
  },
}
