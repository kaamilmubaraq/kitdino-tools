import type { RegistryTranslation } from './types'

export const zhTw: RegistryTranslation = {
  categories: {
    pdf: { name: 'PDF', blurb: '合併、分割、壓縮與簽署 PDF' },
    image: { name: '圖片', blurb: '轉檔、壓縮、縮放與整理照片' },
    media: { name: '影片與音訊', blurb: '剪輯、轉檔與壓縮影片和聲音' },
    convert: { name: '轉檔與壓縮檔', blurb: '轉換檔案格式,建立或解開 ZIP' },
    writing: { name: '文字處理', blurb: '字數統計、文字比對、格式整理與引用' },
    latex: { name: 'LaTeX', blurb: '在瀏覽器撰寫、編譯並預覽 LaTeX' },
    study: { name: '學習', blurb: '成績、單字卡與讀書小幫手' },
    calc: { name: '計算機', blurb: '數學、單位、百分比與日期計算' },
    dev: { name: '開發與資料', blurb: 'JSON、編碼、雜湊等開發工具' },
    color: { name: '色彩與設計', blurb: '選色、色彩轉換與對比檢查' },
    generate: { name: 'QR Code 與產生器', blurb: 'QR Code、發票與隨機抽選' },
    privacy: { name: '隱私與安全', blurb: '密碼與私密檔案工具' },
    time: { name: '時間與專注', blurb: '計時器、時區與筆記' },
  },
  tools: {
    'document-scanner': {
      name: '文件掃描',
      summary: '用相機掃描紙本文件：自動拉平、優化畫質，儲存成一個 PDF。',
      keywords: ['文件掃描', '手機掃描器', '掃描成pdf', '拍照轉pdf', '掃描收據'],
    },
    'speech-to-text': {
      name: '語音轉文字',
      summary: '把課程、語音備忘錄和影片轉成附時間戳記的文字，在你的裝置上執行。',
      keywords: ['音訊轉文字', '語音轉文字', '影片轉文字', '上課錄音轉逐字稿', '字幕產生器'],
    },
    'merge-pdf': {
      name: '合併 PDF',
      summary: '把多個 PDF 依你要的順序合成一個檔案。',
      keywords: ['pdf合併', '合併pdf', 'pdf 合併 免費', 'pdf 合成一個', 'pdf 結合'],
    },
    'split-pdf': {
      name: '分割 PDF',
      summary: '依頁數範圍、每 N 頁或逐頁把 PDF 拆開。',
      keywords: ['pdf分割', '拆分pdf', 'pdf 切割', 'pdf 拆頁', '分割pdf 免費'],
    },
    'organize-pdf': {
      name: '整理 PDF',
      summary: '在頁面縮圖上重排、旋轉、刪除與複製頁面。',
      keywords: ['pdf 頁面排序', 'pdf 整理頁面', 'pdf 調換頁面', 'pdf 重新排列'],
    },
    'reorder-pdf-pages': {
      name: '調整 PDF 頁面順序',
      summary: '拖曳 PDF 的頁面,排成新的順序。',
      keywords: ['pdf 換頁', 'pdf 頁面順序', 'pdf 頁面調換', 'pdf 調整頁序'],
    },
    'rotate-pdf': {
      name: '旋轉 PDF',
      summary: '把 PDF 全部或部分頁面轉 90、180 或 270 度。',
      keywords: ['pdf 旋轉', 'pdf 轉方向', 'pdf 頁面轉正', 'pdf 橫放變直放'],
    },
    'delete-pdf-pages': {
      name: '刪除 PDF 頁面',
      summary: '把 PDF 裡不要的頁面移除。',
      keywords: ['pdf 刪頁', 'pdf 刪除頁面', 'pdf 移除頁面', '刪掉pdf其中一頁'],
    },
    'extract-pdf-pages': {
      name: '擷取 PDF 頁面',
      summary: '只把你選的頁面另存成新的 PDF。',
      keywords: ['pdf 擷取頁面', 'pdf 取出某幾頁', 'pdf 抽頁', 'pdf 只留幾頁'],
    },
    'add-page-numbers-to-pdf': {
      name: 'PDF 加頁碼',
      summary: '在頁面任意位置加上 3 / 10、i、ii、iii 或 A、B、C 頁碼。',
      keywords: ['pdf 加頁碼', 'pdf 插入頁碼', 'pdf 編頁碼', 'pdf 頁碼'],
    },
    'watermark-pdf': {
      name: 'PDF 加浮水印',
      summary: '在頁面蓋上文字或標誌,可重複並調整透明度與角度。',
      keywords: ['pdf 浮水印', 'pdf 加浮水印', 'pdf 加文字浮水印', 'pdf 蓋章'],
    },
    'reverse-pdf-pages': {
      name: '反轉 PDF 頁面順序',
      summary: '把 PDF 頁面順序倒過來,最後一頁變第一頁。',
      keywords: ['pdf 倒序', 'pdf 頁面反轉', 'pdf 倒著排', 'pdf 頁序顛倒'],
    },
    'n-up-pdf': {
      name: 'PDF 一張多頁',
      summary: '把 2、4、6 或 9 頁 PDF 印在同一張紙上省紙。',
      keywords: ['pdf 一頁多版', 'pdf 多頁合一張', 'pdf 縮印', 'pdf 講義列印'],
    },
    'pdf-to-booklet': {
      name: 'PDF 轉小冊子',
      summary: '重排頁面,雙面列印後就能折成小冊子。',
      keywords: ['pdf 小冊子', 'pdf 騎馬釘', 'pdf 對折列印', 'pdf 手冊列印'],
    },
    'flatten-pdf': {
      name: 'PDF 平面化',
      summary: '把表單欄位變成一般內容,讓別人無法再編輯。',
      keywords: ['pdf 平面化', 'pdf 表單鎖定', 'pdf 取消表單填寫', 'pdf 展平'],
    },
    'split-pdf-odd-even': {
      name: 'PDF 分奇偶頁',
      summary: '把 PDF 的奇數頁和偶數頁分別存成兩個檔案。',
      keywords: ['pdf 奇數頁', 'pdf 偶數頁', 'pdf 分單雙頁', 'pdf 單面雙面'],
    },
    'bates-numbering-pdf': {
      name: 'PDF 貝茲編號',
      summary: '在每一頁蓋上 DOC-000123 這類連號文件編號。',
      keywords: ['pdf 貝茲編號', 'pdf 文件編號', 'pdf 流水號', 'pdf 編號章'],
    },
    'image-to-pdf': {
      name: '圖片轉 PDF',
      summary: '把 JPG、PNG 與 WebP 圖片合成一個 PDF。',
      keywords: ['圖片轉pdf', '照片轉pdf', '圖片合併成pdf', '圖檔轉pdf'],
    },
    'jpg-to-pdf': {
      name: 'JPG 轉 PDF',
      summary: '把 JPG 照片轉成 PDF,可設定頁面大小與邊界。',
      keywords: ['jpg轉pdf', 'jpeg轉pdf', '照片轉pdf', 'jpg 轉 pdf 免費'],
    },
    'png-to-pdf': {
      name: 'PNG 轉 PDF',
      summary: '把 PNG 圖片轉成 PDF,可設定頁面大小與邊界。',
      keywords: ['png轉pdf', '截圖轉pdf', 'png 轉 pdf 免費', 'png圖檔轉pdf'],
    },
    'pdf-to-jpg': {
      name: 'PDF 轉 JPG',
      summary: '把 PDF 每一頁存成 JPG 圖片,並打包成 ZIP。',
      keywords: ['pdf轉jpg', 'pdf轉jpeg', 'pdf轉圖片', 'pdf 轉 jpg 免費'],
    },
    'pdf-to-png': {
      name: 'PDF 轉 PNG',
      summary: '把 PDF 每一頁存成清晰的 PNG 圖片,並打包成 ZIP。',
      keywords: ['pdf轉png', 'pdf 轉圖片', 'pdf 截圖', 'pdf 轉 png 免費'],
    },
    'pdf-to-webp': {
      name: 'PDF 轉 WebP',
      summary: '把 PDF 每一頁存成小巧的 WebP 圖片,並打包成 ZIP。',
      keywords: ['pdf轉webp', 'pdf 轉圖片', 'pdf 轉 webp 免費', 'pdf 頁面轉圖檔'],
    },
    'unlock-pdf': {
      name: '解除 PDF 密碼',
      summary: '移除 PDF 的開啟密碼,或列印與複製限制。',
      keywords: ['pdf 解密碼', 'pdf 解除密碼', 'pdf 破解密碼', 'pdf 解除限制', 'pdf 取消加密'],
    },
    'protect-pdf': {
      name: 'PDF 加密',
      summary: '用 AES-256 加密並以密碼鎖住 PDF。',
      keywords: ['pdf 加密', 'pdf 設定密碼', 'pdf 加密碼', 'pdf 上鎖', 'pdf 密碼保護'],
    },
    'compress-pdf': {
      name: '壓縮 PDF',
      summary: '縮小 PDF 檔案:無損重新封裝、強力壓縮照片或壓到指定大小。',
      keywords: ['pdf壓縮', 'pdf 縮小', '壓縮pdf 免費', 'pdf 檔案太大', 'pdf 瘦身'],
    },
    'compress-pdf-to-1mb': {
      name: 'PDF 壓縮到 1MB',
      summary: '把 PDF 壓到 1 MB 以內,方便填表與上傳。',
      keywords: ['pdf 壓縮 1mb', 'pdf 縮小到1mb', 'pdf 1mb以下', 'pdf 上傳限制'],
    },
    'compress-pdf-to-200kb': {
      name: 'PDF 壓縮到 200KB',
      summary: '把 PDF 壓到 200 KB 以內,符合嚴格的上傳限制。',
      keywords: ['pdf 壓縮 200kb', 'pdf 縮小到200kb', 'pdf 200kb以下', '報名上傳pdf'],
    },
    'pdf-to-text': {
      name: 'PDF 轉文字',
      summary: '把 PDF 可選取的文字逐頁複製出來。',
      keywords: ['pdf轉文字', 'pdf 轉txt', 'pdf 複製文字', 'pdf 擷取文字', 'pdf 轉純文字'],
    },
    'sign-pdf': {
      name: 'PDF 簽名',
      summary: '手寫或上傳簽名,放到 PDF 的頁面上。',
      keywords: ['pdf簽名', 'pdf 電子簽名', 'pdf 加簽名', 'pdf 簽章', '線上簽名pdf'],
    },
    'edit-pdf-metadata': {
      name: '編輯 PDF 屬性',
      summary: '查看並修改 PDF 的標題、作者與主旨。',
      keywords: ['pdf 屬性', 'pdf 作者', 'pdf 標題修改', 'pdf 內容摘要', 'pdf 中繼資料'],
    },
    'remove-pdf-metadata': {
      name: '移除 PDF 中繼資料',
      summary: '分享前清除 PDF 的作者、軟體與日期資訊。',
      keywords: ['pdf 移除作者', 'pdf 清除屬性', 'pdf 去除個資', 'pdf 匿名', 'pdf 清除中繼資料'],
    },
    'pdf-page-counter': {
      name: 'PDF 頁數計算',
      summary: '計算 PDF 有幾頁,並顯示頁面大小。',
      keywords: ['pdf 幾頁', 'pdf 頁數', 'pdf 頁數計算', 'pdf 紙張大小'],
    },
    'pdf-to-word': {
      name: 'PDF 轉 Word',
      summary: '把 PDF 轉成可編輯的 Word 文件(文字與基本版面)。',
      keywords: ['pdf轉word', 'pdf轉docx', 'pdf 轉 word 免費', 'pdf 轉成可編輯', 'pdf轉文件'],
    },
    'word-to-pdf': {
      name: 'Word 轉 PDF',
      summary: '把 Word 文件轉成 PDF。',
      keywords: ['word轉pdf', 'docx轉pdf', 'doc轉pdf', 'word 轉 pdf 免費'],
    },
    'ocr-pdf': {
      name: 'PDF OCR 文字辨識',
      summary: '讓掃描的 PDF 能搜尋與複製,支援 17 種語言,在你的裝置上辨識。',
      keywords: ['pdf ocr', '掃描pdf轉文字', 'pdf 文字辨識', 'pdf 轉可搜尋', 'pdf 辨識文字'],
    },
    'pdf-editor': {
      name: 'PDF 編輯器',
      summary: '修改 PDF 文字、加註記、簽名、塗黑隱私內容與調整頁面順序。',
      keywords: ['pdf編輯', '編輯pdf', 'pdf 修改文字', 'pdf 線上編輯', 'pdf 編輯器 免費'],
    },
    'crop-pdf': {
      name: '裁切 PDF',
      summary: '裁掉 PDF 頁面的邊緣空白。',
      keywords: ['pdf裁切', 'pdf 裁邊', 'pdf 去白邊', 'pdf 剪裁'],
    },
    'redact-pdf': {
      name: 'PDF 塗黑',
      summary: '永久塗黑 PDF 中的隱私文字與區域。',
      keywords: ['pdf 塗黑', 'pdf 遮蔽文字', 'pdf 隱藏個資', 'pdf 去識別化', 'pdf 遮蓋'],
    },
    'compare-pdfs': {
      name: '比較 PDF',
      summary: '找出兩個版本 PDF 之間的字詞與頁面差異。',
      keywords: ['pdf比對', 'pdf 比較差異', 'pdf 版本比對', '兩個pdf差異'],
    },
    'image-converter': {
      name: '圖片轉檔',
      summary: '在 JPG、PNG、WebP、AVIF、BMP 與 ICO 之間轉換,不會上傳。',
      keywords: ['圖片轉檔', '圖片格式轉換', '圖檔轉換', '照片轉檔', '線上圖片轉檔'],
    },
    'heic-to-jpg': {
      name: 'HEIC 轉 JPG',
      summary: '把 iPhone 的 HEIC 照片轉成到處都能開的 JPG。',
      keywords: ['heic轉jpg', 'heic 轉 jpg 免費', 'iphone照片轉jpg', 'heic 轉檔', 'heif轉jpg'],
    },
    'heic-to-png': {
      name: 'HEIC 轉 PNG',
      summary: '把 iPhone 的 HEIC 照片轉成無損 PNG。',
      keywords: ['heic轉png', 'heif轉png', 'iphone照片轉png', 'heic 轉 png 免費'],
    },
    'png-to-jpg': {
      name: 'PNG 轉 JPG',
      summary: '把 PNG 轉成較小的 JPG,透明處會補上背景色。',
      keywords: ['png轉jpg', 'png轉jpeg', 'png 轉 jpg 免費', 'png 轉檔'],
    },
    'jpg-to-png': {
      name: 'JPG 轉 PNG',
      summary: '把 JPG 照片轉成無損 PNG。',
      keywords: ['jpg轉png', 'jpeg轉png', 'jpg 轉 png 免費', 'jpg 轉檔'],
    },
    'webp-to-jpg': {
      name: 'WebP 轉 JPG',
      summary: '把 WebP 圖片轉成每個軟體都能開的 JPG。',
      keywords: ['webp轉jpg', 'webp轉jpeg', 'webp 轉 jpg 免費', 'webp 圖片轉檔'],
    },
    'webp-to-png': {
      name: 'WebP 轉 PNG',
      summary: '把 WebP 圖片轉成 PNG 並保留透明。',
      keywords: ['webp轉png', 'webp 轉 png 免費', 'webp 轉檔', 'webp 圖片轉 png'],
    },
    'png-to-webp': {
      name: 'PNG 轉 WebP',
      summary: '把 PNG 轉成小很多的 WebP,並保留透明。',
      keywords: ['png轉webp', 'png 轉 webp 免費', 'png 縮小', 'png 轉檔 webp'],
    },
    'jpg-to-webp': {
      name: 'JPG 轉 WebP',
      summary: '把 JPG 照片轉成較小的 WebP 檔案。',
      keywords: ['jpg轉webp', 'jpeg轉webp', 'jpg 轉 webp 免費', 'jpg 縮小'],
    },
    'avif-to-jpg': {
      name: 'AVIF 轉 JPG',
      summary: '把 AVIF 圖片轉成到處都能開的 JPG。',
      keywords: ['avif轉jpg', 'avif轉jpeg', 'avif 轉 jpg 免費', 'avif 開不起來'],
    },
    'avif-to-png': {
      name: 'AVIF 轉 PNG',
      summary: '把 AVIF 圖片轉成 PNG。',
      keywords: ['avif轉png', 'avif 轉 png 免費', 'avif 轉檔', 'avif 圖片轉換'],
    },
    'jpg-to-avif': {
      name: 'JPG 轉 AVIF',
      summary: '用最小的網頁圖片格式 AVIF 縮小照片。',
      keywords: ['jpg轉avif', 'png轉avif', '轉avif', '圖片轉 avif 免費'],
    },
    'gif-to-png': {
      name: 'GIF 轉 PNG',
      summary: '把 GIF 的第一格存成 PNG。',
      keywords: ['gif轉png', 'gif轉jpg', 'gif 擷取畫面', 'gif 第一張'],
    },
    'bmp-to-png': {
      name: 'BMP 轉 PNG',
      summary: '把舊的 BMP 圖片轉成精簡的 PNG。',
      keywords: ['bmp轉png', 'bmp轉jpg', 'bmp 轉檔', '點陣圖轉png'],
    },
    'image-to-bmp': {
      name: '圖片轉 BMP',
      summary: '把任何圖片轉成 24 位元 BMP 檔。',
      keywords: ['png轉bmp', 'jpg轉bmp', '圖片轉bmp', 'bmp 轉檔'],
    },
    'image-to-ico': {
      name: '圖片轉 ICO',
      summary: '用任何圖片製作 Windows 或瀏覽器圖示 (ICO)。',
      keywords: ['png轉ico', 'jpg轉ico', '圖片轉ico', 'ico 製作', '圖示轉檔'],
    },
    'compress-image': {
      name: '圖片壓縮',
      summary: '縮小 JPG、PNG、WebP 與 AVIF,並顯示壓縮前後大小。',
      keywords: ['圖片壓縮', '照片壓縮', '圖片縮小', '圖片檔案太大', '壓縮圖片 免費'],
    },
    'batch-compress-images': {
      name: '批次壓縮圖片',
      summary: '一次縮小多張照片,並打包成 ZIP 下載。',
      keywords: ['批次壓縮圖片', '大量圖片壓縮', '多張照片壓縮', '圖片批量壓縮'],
    },
    'compress-jpg': {
      name: 'JPG 壓縮',
      summary: '用 MozJPEG 縮小 JPG 照片,畫面依然清晰。',
      keywords: ['jpg壓縮', 'jpeg壓縮', 'jpg 縮小', '壓縮jpg 免費', 'jpg 檔案太大'],
    },
    'compress-png': {
      name: 'PNG 壓縮',
      summary: '無損 PNG 最佳化:檔案更小,像素完全相同。',
      keywords: ['png壓縮', 'png 縮小', '壓縮png 免費', 'png 最佳化'],
    },
    'compress-webp': {
      name: 'WebP 壓縮',
      summary: '縮小 WebP 圖片並比較大小。',
      keywords: ['webp壓縮', 'webp 縮小', '壓縮webp 免費', 'webp 最佳化'],
    },
    'compress-image-to-100kb': {
      name: '圖片壓縮到 100KB',
      summary: '把圖片壓到 100 KB 以內,保留最佳畫質。',
      keywords: ['圖片壓縮100kb', '照片縮小到100kb', '圖片 100kb以下', '證件照 100kb'],
    },
    'compress-image-to-200kb': {
      name: '圖片壓縮到 200KB',
      summary: '把圖片壓到 200 KB 以內,保留最佳畫質。',
      keywords: ['圖片壓縮200kb', '照片縮小到200kb', '圖片 200kb以下', '報名照片 200kb'],
    },
    'resize-image': {
      name: '圖片縮放',
      summary: '依像素、百分比或預設尺寸調整照片大小,可一次處理多張。',
      keywords: ['圖片縮放', '調整圖片大小', '照片尺寸修改', '圖片尺寸調整', '縮小圖片'],
    },
    'batch-resize-images': {
      name: '批次縮放圖片',
      summary: '一次把多張照片調成同一尺寸,並打包成 ZIP。',
      keywords: ['批次縮放圖片', '大量圖片調整大小', '多張照片改尺寸', '圖片批量縮圖'],
    },
    'watermark-image': {
      name: '圖片加浮水印',
      summary: '在照片加上文字或標誌,可放角落或重複並調整透明度。',
      keywords: ['圖片浮水印', '照片加浮水印', '圖片加文字', '照片加logo', '加浮水印'],
    },
    'social-image-resizer': {
      name: '社群圖片尺寸調整',
      summary: '一鍵調成 Instagram、限時動態、YouTube、X 與 LinkedIn 的尺寸。',
      keywords: ['社群圖片尺寸', 'ig 圖片尺寸', 'youtube 縮圖尺寸', '限時動態尺寸'],
    },
    'crop-image': {
      name: '裁切圖片',
      summary: '把圖片裁成任意範圍或 1:1、4:5、16:9 等比例。',
      keywords: ['圖片裁切', '照片裁剪', '裁切照片', '圖片比例裁切', '線上裁圖'],
    },
    'passport-photo-maker': {
      name: '證件照製作',
      summary: '把照片裁成護照與簽證尺寸,可直接列印。',
      keywords: ['證件照製作', '護照照片尺寸', '簽證照片', '大頭照裁切', '證件照尺寸'],
    },
    'rotate-image': {
      name: '旋轉圖片',
      summary: '把圖片旋轉 90 度或任意角度。',
      keywords: ['圖片旋轉', '照片旋轉', '旋轉照片', '圖片轉方向'],
    },
    'flip-image': {
      name: '翻轉圖片',
      summary: '把圖片水平或垂直鏡射翻轉。',
      keywords: ['圖片翻轉', '圖片鏡射', '照片翻轉', '左右翻轉圖片'],
    },
    'exif-remover': {
      name: 'EXIF 移除',
      summary: '移除照片中的位置、相機等隱藏資料,不需重新儲存。',
      keywords: ['移除exif', '照片去除定位', '刪除照片gps', '圖片去除個資', '清除照片資訊'],
    },
    'exif-viewer': {
      name: 'EXIF 檢視',
      summary: '查看照片裡隱藏的相機、日期、設定與 GPS 位置。',
      keywords: ['exif 查看', '照片資訊查詢', '圖片 exif', '照片拍攝位置', '照片 gps 查詢'],
    },
    'svg-to-png': {
      name: 'SVG 轉 PNG',
      summary: '把 SVG 轉成任意尺寸的 PNG,保留透明。',
      keywords: ['svg轉png', 'svg 轉圖片', 'svg 轉 png 免費', '向量圖轉png'],
    },
    'svg-to-jpg': {
      name: 'SVG 轉 JPG',
      summary: '把 SVG 轉成任意尺寸的 JPG。',
      keywords: ['svg轉jpg', 'svg轉jpeg', 'svg 轉 jpg 免費', '向量圖轉jpg'],
    },
    'favicon-generator': {
      name: '網站圖示產生器',
      summary: '用一張圖片產生完整網站圖示組:ICO、PNG、manifest 與 HTML。',
      keywords: ['favicon 製作', '網站圖示製作', 'favicon 產生器', '網站小圖示', 'png轉favicon'],
    },
    'remove-background': {
      name: '圖片去背',
      summary: '用裝置上的 AI 去除照片背景,輸出透明 PNG、換色或模糊。',
      keywords: ['圖片去背', '照片去背', '去背 免費', '線上去背', '透明背景'],
    },
    'image-to-text': {
      name: '圖片轉文字 (OCR)',
      summary: '擷取照片與截圖中的文字,支援 17 種語言,在你的裝置上辨識。',
      keywords: ['圖片轉文字', 'ocr 辨識', '照片文字擷取', '截圖轉文字', '圖片文字辨識'],
    },
    'image-upscaler': {
      name: '圖片放大',
      summary: '用 AI 在你的裝置上把圖片放大 2 倍或 4 倍。',
      keywords: ['圖片放大', 'ai 圖片放大', '照片變清晰', '圖片提高解析度', '無損放大'],
    },
    'video-converter': {
      name: '影片轉檔',
      summary: '在瀏覽器中把影片轉成 MP4、WebM、MOV 或 MKV,不會上傳。',
      keywords: ['影片轉檔', '影片格式轉換', '影片轉mp4', '線上影片轉檔', '影片轉換'],
    },
    'mov-to-mp4': {
      name: 'MOV 轉 MP4',
      summary: '把 iPhone 與 QuickTime 的 MOV 影片轉成到處都能播的 MP4。',
      keywords: ['mov轉mp4', 'mov 轉 mp4 免費', 'iphone影片轉mp4', 'quicktime轉mp4'],
    },
    'mp4-to-webm': {
      name: 'MP4 轉 WebM',
      summary: '把 MP4 轉成專為網站設計的小檔案 WebM。',
      keywords: ['mp4轉webm', 'mp4 轉 webm 免費', '影片轉webm', '網頁影片轉檔'],
    },
    'webm-to-mp4': {
      name: 'WebM 轉 MP4',
      summary: '把 WebM 影片與螢幕錄影轉成任何播放器都能播的 MP4。',
      keywords: ['webm轉mp4', 'webm 轉 mp4 免費', '螢幕錄影轉mp4', 'webm 影片轉檔'],
    },
    'mkv-to-mp4': {
      name: 'MKV 轉 MP4',
      summary: '把 MKV 影片轉成手機與電視都能播的 MP4。',
      keywords: ['mkv轉mp4', 'mkv 轉 mp4 免費', 'mkv 手機播不了', 'mkv 轉檔'],
    },
    'mute-video': {
      name: '影片靜音',
      summary: '移除影片的聲音,畫面完全不變。',
      keywords: ['影片靜音', '影片去聲音', '影片消音', '移除影片聲音', '影片去除原聲'],
    },
    'extract-audio': {
      name: '影片擷取音訊',
      summary: '把影片的聲音存成 M4A、WAV 或 OGG。',
      keywords: ['影片轉音訊', '影片抽取音樂', 'mp4轉mp3', '影片提取音訊', '影片取出聲音'],
    },
    'mp4-to-wav': {
      name: 'MP4 轉 WAV',
      summary: '把 MP4 影片的聲音存成未壓縮的 WAV 檔。',
      keywords: ['mp4轉wav', '影片轉wav', 'mov轉wav', '影片擷取wav'],
    },
    'audio-converter': {
      name: '音訊轉檔',
      summary: '在 M4A、WAV、OGG 與 WebM 音訊之間轉換。',
      keywords: ['音訊轉檔', '音樂轉檔', '聲音格式轉換', '音檔轉換', 'wav轉檔'],
    },
    'm4a-to-wav': {
      name: 'M4A 轉 WAV',
      summary: '把 M4A 與 AAC 聲音轉成 WAV,方便剪輯。',
      keywords: ['m4a轉wav', 'aac轉wav', 'm4a 轉檔', 'm4a 轉 wav 免費'],
    },
    'wav-to-m4a': {
      name: 'WAV 轉 M4A',
      summary: '把 WAV 錄音壓成小巧的 M4A 檔。',
      keywords: ['wav轉m4a', 'wav轉aac', 'wav 壓縮', 'wav 檔案太大'],
    },
    'rotate-video': {
      name: '旋轉影片',
      summary: '直接在瀏覽器把影片轉 90、180 或 270 度,或翻轉。',
      keywords: ['影片旋轉', '影片轉方向', '影片翻轉', '直式影片轉正', '影片橫轉直'],
    },
    'crop-video': {
      name: '裁切影片',
      summary: '把影片裁成正方形、直式 9:16、16:9 或 4:5,方便發社群。',
      keywords: ['影片裁切', '影片裁剪', '影片裁成正方形', '影片 9:16', 'ig 影片裁切'],
    },
    'resize-video': {
      name: '影片縮放',
      summary: '把影片縮小成 1080p、720p 或 480p,讓檔案變小。',
      keywords: ['影片縮小', '影片解析度調整', '影片改尺寸', '影片降解析度'],
    },
    'change-video-speed': {
      name: '影片變速',
      summary: '把影片加速或放慢,從半速到 4 倍。',
      keywords: ['影片變速', '影片加速', '影片慢動作', '影片倍速', '影片速度調整'],
    },
    'normalize-audio': {
      name: '音訊標準化',
      summary: '平衡聲音或影片的音量,讓最大聲處剛好低於滿格。',
      keywords: ['音量標準化', '音量平衡', '聲音正規化', '音量一致', '聲音忽大忽小'],
    },
    'change-audio-volume': {
      name: '調整音量',
      summary: '把聲音或影片調大聲或小聲,最高可到 300%。',
      keywords: ['調整音量', '影片音量放大', '音量增強', '影片聲音太小', '聲音放大'],
    },
    'stereo-to-mono': {
      name: '立體聲轉單聲道',
      summary: '把立體聲混成單一聲道。',
      keywords: ['立體聲轉單聲道', '雙聲道轉單聲道', '單聲道轉換', '聲道合併'],
    },
    'compress-video': {
      name: '影片壓縮',
      summary: '直接在瀏覽器用品質預設大幅縮小影片。',
      keywords: ['影片壓縮', '壓縮影片', '影片縮小', '影片檔案太大', '影片瘦身'],
    },
    'compress-video-to-size': {
      name: '影片壓縮到指定大小',
      summary: '選定檔案大小,例如 25 MB,我們就把影片壓到不超過它。',
      keywords: ['影片壓縮指定大小', '影片壓到幾mb', '影片縮小到指定mb', '影片大小限制'],
    },
    'compress-video-to-10mb': {
      name: '影片壓縮到 10MB',
      summary: '把影片壓到 10 MB 以內,方便在聊天室與論壇傳送。',
      keywords: ['影片壓縮10mb', '影片縮小到10mb', '影片10mb以下', 'line影片太大'],
    },
    'compress-video-to-25mb': {
      name: '影片壓縮到 25MB',
      summary: '把影片壓到 25 MB 以內,可以直接放進電子郵件。',
      keywords: ['影片壓縮25mb', '影片縮小到25mb', '影片25mb以下', 'gmail影片附件'],
    },
    'trim-video': {
      name: '剪輯影片',
      summary: '剪掉影片的開頭與結尾,盡可能不損失畫質。',
      keywords: ['影片剪輯', '影片裁剪', '影片剪短', '剪影片', '影片切割'],
    },
    'video-to-gif': {
      name: '影片轉 GIF',
      summary: '把片段轉成動態 GIF,可選起點、長度、速度與大小。',
      keywords: ['影片轉gif', '影片做gif', 'gif 製作', '影片轉動圖', 'gif 轉換'],
    },
    'mp4-to-gif': {
      name: 'MP4 轉 GIF',
      summary: '直接在瀏覽器把 MP4 影片轉成動態 GIF。',
      keywords: ['mp4轉gif', 'mp4 轉 gif 免費', 'mp4做gif', '影片轉動態圖'],
    },
    'mov-to-gif': {
      name: 'MOV 轉 GIF',
      summary: '把 iPhone 的 MOV 片段轉成動態 GIF。',
      keywords: ['mov轉gif', 'iphone影片轉gif', 'mov 轉 gif 免費', 'mov 做 gif'],
    },
    'webm-to-gif': {
      name: 'WebM 轉 GIF',
      summary: '把 WebM 影片或螢幕錄影轉成動態 GIF。',
      keywords: ['webm轉gif', 'webm 轉 gif 免費', '螢幕錄影轉gif', 'webm 做 gif'],
    },
    'video-to-images': {
      name: '影片轉圖片',
      summary: '把影片的畫面存成 PNG、JPG 或 WebP:單張、多張或每隔幾秒一張。',
      keywords: ['影片轉圖片', '影片截圖', '影片擷取畫面', '影片轉jpg', '影片抽格'],
    },
    'audio-trimmer': {
      name: '音訊剪輯',
      summary: '在波形上剪聲音,並加上淡入淡出。不會上傳。',
      keywords: ['音訊剪輯', '音樂剪輯', '剪音樂', 'mp3 剪輯', '音檔剪切'],
    },
    'audio-fade': {
      name: '音訊淡入淡出',
      summary: '開頭淡入、結尾淡出,並以波形引導。',
      keywords: ['音樂淡出', '音訊淡入', '音樂淡入淡出', '聲音漸弱', '歌曲淡出'],
    },
    'voice-recorder': {
      name: '錄音機',
      summary: '用麥克風錄下你的聲音並下載。不會上傳。',
      keywords: ['線上錄音', '錄音', '麥克風錄音', '網頁錄音', '語音錄製'],
    },
    'screen-recorder': {
      name: '螢幕錄影',
      summary: '錄下整個螢幕、視窗或分頁,可選擇要不要錄聲音。',
      keywords: ['螢幕錄影', '螢幕錄製', '錄螢幕', '電腦錄影', '線上螢幕錄影'],
    },
    'webcam-recorder': {
      name: '網路攝影機錄影',
      summary: '用相機與麥克風錄影並下載。',
      keywords: ['網路攝影機錄影', '視訊鏡頭錄影', '線上錄影', '相機錄影', 'webcam 錄影'],
    },
    'zip-files': {
      name: '建立 ZIP 壓縮檔',
      summary: '直接在瀏覽器把檔案與資料夾打包成 ZIP。',
      keywords: ['zip 壓縮', '壓縮檔案', '打包zip', '線上壓縮', '檔案打包'],
    },
    'unzip-files': {
      name: '解壓縮 ZIP',
      summary: '開啟 ZIP,瀏覽內容,只存你要的檔案。',
      keywords: ['zip 解壓縮', '解壓縮', '解開zip', '線上解壓縮', '開啟zip'],
    },
    'gzip-compress': {
      name: 'Gzip 壓縮',
      summary: '用瀏覽器內建的 gzip 把任何檔案壓成 .gz。',
      keywords: ['gzip 壓縮', 'gz 壓縮', '線上gzip', '建立gz檔'],
    },
    'gunzip-file': {
      name: 'Gunzip 解壓縮 (.gz)',
      summary: '直接在瀏覽器解開 .gz 檔案。',
      keywords: ['gz 解壓縮', '解開gz', 'gunzip', '開啟gz檔'],
    },
    'word-counter': {
      name: '字數統計',
      summary: '邊打字邊統計字數、字元、句數與閱讀時間。',
      keywords: ['字數統計', '字數計算', '字數計算機', '線上字數統計', '算字數'],
    },
    'character-counter': {
      name: '字元計數',
      summary: '計算含空格與不含空格的字元數,並檢查各平台上限。',
      keywords: ['字元計算', '字元數統計', '字數限制', '貼文字數限制', '計算字元'],
    },
    'readability-score': {
      name: '可讀性分數',
      summary: '為你的文字計算 Flesch 易讀分數、年級程度與被動語態提示。',
      keywords: ['可讀性分析', '文章易讀度', 'flesch 可讀性', '英文文章難度'],
    },
    'keyword-density-checker': {
      name: '關鍵字密度檢查',
      summary: '查看文字中最常重複的字詞與詞組及次數。',
      keywords: ['關鍵字密度', '關鍵字計數', '字詞頻率', 'seo 關鍵字檢查'],
    },
    'reading-time-calculator': {
      name: '閱讀時間計算',
      summary: '計算文字默讀與朗讀各需要多久。',
      keywords: ['閱讀時間計算', '朗讀時間', '文章閱讀時間', '講稿時間', '演講稿長度'],
    },
    'case-converter': {
      name: '大小寫轉換',
      summary: '大寫、小寫、標題、句首、camelCase、snake_case 等一次搞定。',
      keywords: ['大小寫轉換', '英文大小寫轉換', '英文字母轉大寫', '英文轉大寫小寫', '文字轉換'],
    },
    'uppercase-converter': {
      name: '轉大寫',
      summary: '把任何文字轉成全部大寫。',
      keywords: ['英文轉大寫', '小寫轉大寫', '字母轉大寫', '全部大寫'],
    },
    'lowercase-converter': {
      name: '轉小寫',
      summary: '把任何文字轉成全部小寫。',
      keywords: ['英文轉小寫', '大寫轉小寫', '字母轉小寫', '全部小寫'],
    },
    'title-case-converter': {
      name: '標題大小寫轉換',
      summary: '依照格式規範的寫法,把標題轉成每個單字首字大寫。',
      keywords: ['英文標題大小寫', '標題首字大寫', '英文標題轉換', 'title case'],
    },
    'sentence-case-converter': {
      name: '句首大寫轉換',
      summary: '修正文字,讓每句只有第一個字大寫。',
      keywords: ['句首大寫', '英文句子大小寫', '修正大寫鎖定', '英文句首轉大寫'],
    },
    'camel-case-converter': {
      name: 'camelCase 轉換',
      summary: '把字詞或識別名稱轉成 camelCase。',
      keywords: ['駝峰式命名', 'camelcase 轉換', '變數命名轉換', '小駝峰'],
    },
    'snake-case-converter': {
      name: 'snake_case 轉換',
      summary: '把字詞或識別名稱轉成 snake_case 或 CONSTANT_CASE。',
      keywords: ['蛇形命名', 'snake_case 轉換', '底線命名', '變數命名轉換'],
    },
    'kebab-case-converter': {
      name: 'kebab-case 轉換',
      summary: '把字詞或識別名稱轉成 kebab-case。',
      keywords: ['kebab-case 轉換', '連字號命名', '烤肉串命名', '命名轉換'],
    },
    'text-diff-checker': {
      name: '文字比對',
      summary: '並排比較兩段文字,顯示每一行新增與刪除的內容。',
      keywords: ['文字比對', '文字差異', '文章比對', '兩段文字比較', '文字對照'],
    },
    'lorem-ipsum-generator': {
      name: 'Lorem Ipsum 假文產生器',
      summary: '一鍵產生佔位用的段落、句子、字詞或清單。',
      keywords: ['假文產生器', 'lorem ipsum', '假字產生', '版面假文', '排版假文'],
    },
    'markdown-editor': {
      name: 'Markdown 編輯器',
      summary: '撰寫 Markdown 並即時預覽,可複製或下載乾淨的 HTML。',
      keywords: ['markdown 編輯器', 'markdown 預覽', '線上 markdown', 'md 編輯器'],
    },
    'markdown-to-html': {
      name: 'Markdown 轉 HTML',
      summary: '把 Markdown 轉成安全乾淨的 HTML,可貼到任何地方。',
      keywords: ['markdown轉html', 'md轉html', 'markdown 轉換', 'markdown 轉網頁'],
    },
    'markdown-toc-generator': {
      name: 'Markdown 目錄產生器',
      summary: '用 Markdown 標題產生有連結的目錄。',
      keywords: ['markdown 目錄', 'toc 產生器', 'readme 目錄', 'markdown toc'],
    },
    'citation-generator': {
      name: '引用格式產生器',
      summary: '用 APA、MLA、Chicago 或 Harvard 格式引用書籍、網站、文章或影片。',
      keywords: ['引用格式產生器', '參考文獻產生器', '論文引用', '參考資料格式', '文獻引用'],
    },
    'apa-citation-generator': {
      name: 'APA 引用產生器',
      summary: '產生 APA 第 7 版參考文獻與內文引用。',
      keywords: ['apa 格式', 'apa 第七版', 'apa 參考文獻', 'apa 引用', '論文 apa'],
    },
    'mla-citation-generator': {
      name: 'MLA 引用產生器',
      summary: '產生 MLA 第 9 版引用書目與內文引用。',
      keywords: ['mla 格式', 'mla 第九版', 'mla 引用', 'mla 參考文獻'],
    },
    'chicago-citation-generator': {
      name: 'Chicago 引用產生器',
      summary: '產生 Chicago 第 17 版書目與註腳。',
      keywords: ['chicago 格式', '芝加哥格式引用', 'chicago 註腳', 'chicago 參考文獻'],
    },
    'harvard-referencing-generator': {
      name: 'Harvard 引用產生器',
      summary: '產生 Harvard 格式的參考文獻與內文引用。',
      keywords: ['harvard 格式', '哈佛引用格式', 'harvard 參考文獻', '哈佛格式'],
    },
    'bibliography-manager': {
      name: '參考文獻管理',
      summary: '在裝置上儲存引用、排序,並匯出 BibTeX 或 RIS。',
      keywords: ['參考文獻管理', '文獻管理工具', 'bibtex 匯出', 'ris 匯出', 'zotero 匯入'],
    },
    'remove-duplicate-lines': {
      name: '移除重複行',
      summary: '刪除清單中重複的行,每種只保留第一行。',
      keywords: ['刪除重複行', '去除重複', '文字去重', '清單去重複', '重複內容刪除'],
    },
    'sort-lines': {
      name: '行排序',
      summary: '把各行依 A 到 Z、數字或長度排序,可升冪或降冪。',
      keywords: ['文字排序', '清單排序', '按行排序', '文字行排序', '依字母排序'],
    },
    'shuffle-lines': {
      name: '隨機排列行',
      summary: '把清單的各行打亂成隨機順序。',
      keywords: ['清單隨機排序', '文字打亂', '隨機排列', '名單打亂', '隨機排序'],
    },
    'reverse-lines': {
      name: '反轉行順序',
      summary: '把清單上下顛倒,最後一行排到最前面。',
      keywords: ['文字行反轉', '清單倒序', '反轉順序', '行倒序'],
    },
    'remove-empty-lines': {
      name: '移除空白行',
      summary: '刪除任何文字中的空白行。',
      keywords: ['刪除空白行', '去除空行', '移除空行', '文字去空行'],
    },
    'add-line-numbers': {
      name: '加入行號',
      summary: '在每一行文字前面加上編號。',
      keywords: ['加行號', '文字加編號', '每行加數字', '行號產生'],
    },
    'find-and-replace': {
      name: '尋找與取代',
      summary: '大量取代文字,也可使用規則運算式。',
      keywords: ['尋找取代', '批次取代', '文字取代', '正規表達式取代', '大量取代'],
    },
    'text-cleaner': {
      name: '文字清理',
      summary: '移除多餘空格與空白行、去除 HTML,並修正彎引號。',
      keywords: ['文字清理', '清除多餘空格', '去除html標籤', '文字整理', '複製文字格式清除'],
    },
    'email-extractor': {
      name: '電子郵件擷取',
      summary: '從任何文字中擷取所有電子郵件地址。',
      keywords: ['擷取email', '提取電子郵件', 'email 擷取', '找出信箱'],
    },
    'url-extractor': {
      name: '網址擷取',
      summary: '從任何文字中擷取所有連結。',
      keywords: ['擷取網址', '提取連結', 'url 擷取', '找出網址'],
    },
    'number-extractor': {
      name: '數字擷取',
      summary: '從任何文字中擷取所有數字。',
      keywords: ['擷取數字', '提取數字', '找出數字', '文字中的數字'],
    },
    'hashtag-extractor': {
      name: '主題標籤擷取',
      summary: '從任何文字中擷取所有主題標籤。',
      keywords: ['擷取hashtag', '標籤擷取', '提取hashtag', '找出#標籤'],
    },
    'phone-number-extractor': {
      name: '電話號碼擷取',
      summary: '從任何文字中擷取所有電話號碼。',
      keywords: ['擷取電話', '提取電話號碼', '找出電話號碼', '手機號碼擷取'],
    },
    'fancy-text-generator': {
      name: '特殊字體產生器',
      summary: '用粗體、手寫體、圓圈等 Unicode 字體重新設計個人簡介文字。',
      keywords: ['特殊字體', '花式字體', 'ig 字體', 'unicode 字體', '好看的英文字體'],
    },
    'bold-text-generator': {
      name: '粗體文字產生器',
      summary: '產生可貼到任何簡介或貼文的粗體文字。',
      keywords: ['粗體字產生器', 'ig 粗體字', '英文粗體', 'unicode 粗體'],
    },
    'upside-down-text': {
      name: '倒轉文字',
      summary: '用 Unicode 字元把文字上下顛倒。',
      keywords: ['文字顛倒', '倒過來的字', '上下顛倒文字', '英文倒轉'],
    },
    'strikethrough-text-generator': {
      name: '刪除線文字產生器',
      summary: '產生到處都能使用的刪除線文字。',
      keywords: ['刪除線文字', '文字加刪除線', '刪除線產生器', '劃線字'],
    },
    'slug-generator': {
      name: '網址代稱產生器',
      summary: '把標題轉成乾淨的網址代稱 (slug)。',
      keywords: ['slug 產生器', '網址 slug', '網址別名', '永久連結產生'],
    },
    'number-to-words': {
      name: '數字轉英文',
      summary: '把任何數字寫成英文單字,也支援序數。',
      keywords: ['數字轉英文', '數字轉英文單字', '英文數字拼寫', '數字英文怎麼寫'],
    },
    'amount-in-words': {
      name: '金額轉英文大寫',
      summary: '把金額寫成英文,用於支票與發票。',
      keywords: ['金額轉英文', '英文金額大寫', '支票金額英文', '金額英文怎麼寫'],
    },
    'text-summarizer': {
      name: '文章摘要',
      summary: '不靠 AI,離線挑出長文的重點句子。',
      keywords: ['文章摘要', '文字摘要', '自動摘要', '長文摘要', '懶人包產生'],
    },
    'spell-checker': {
      name: '拼字與文法檢查',
      summary: '不用把文字傳出去,就能找出拼字與簡單的文法錯誤。',
      keywords: ['拼字檢查', '英文文法檢查', '英文拼字檢查', '英文校對'],
    },
    'text-to-handwriting': {
      name: '文字轉手寫',
      summary: '把打好的文字變成手寫筆記頁面,並存成 PDF。',
      keywords: ['文字轉手寫', '手寫字產生器', '手寫作業產生', '文字變手寫'],
    },
    'gpa-calculator': {
      name: 'GPA 計算機',
      summary: '用學分計算學期 GPA,支援 4.0、5.0 或英國制。',
      keywords: ['gpa 計算', 'gpa 計算機', '學期成績計算', '平均績點計算', 'gpa 怎麼算'],
    },
    'grade-calculator': {
      name: '成績計算機',
      summary: '依作業、小考與考試的加權計算課程成績。',
      keywords: ['成績計算', '加權成績計算', '學期成績計算機', '分數計算', '課程成績'],
    },
    'final-grade-calculator': {
      name: '期末考成績計算',
      summary: '算出期末考要考幾分,才能達到目標成績。',
      keywords: ['期末考計算', '期末考要幾分', '目標成績計算', '學期成績目標'],
    },
    'cumulative-gpa-calculator': {
      name: '累計 GPA 計算機',
      summary: '把之前的 GPA 和本學期合併,算出新的累計 GPA。',
      keywords: ['累計gpa', '總gpa計算', '累積平均成績', 'cgpa 計算', '歷年 gpa'],
    },
    'weighted-gpa-calculator': {
      name: '加權 GPA 計算機',
      summary: '以 5.0 制計入榮譽課程與 AP 課程。',
      keywords: ['加權gpa', 'ap gpa', '榮譽課程gpa', '5.0 gpa'],
    },
    'percentage-to-gpa-converter': {
      name: '百分制轉 GPA',
      summary: '把百分制分數轉成等第成績與 4.0 成績點數。',
      keywords: ['百分制轉gpa', '分數轉gpa', '成績換算gpa', '百分比轉等第'],
    },
    'cgpa-to-percentage-calculator': {
      name: 'CGPA 轉百分比',
      summary: '把 10 分制 CGPA 轉成百分比,也可反向換算。',
      keywords: ['cgpa轉百分比', 'cgpa 換算', '百分比轉cgpa', 'cbse cgpa'],
    },
    flashcards: {
      name: '單字卡',
      summary: '製作牌組並用間隔重複來學習。卡片只會留在你的裝置上。',
      keywords: ['單字卡', '記憶卡', '間隔重複', 'anki 替代', '背單字'],
    },
    'words-to-pages-calculator': {
      name: '字數轉頁數計算',
      summary: '依字型與行距,算出某個字數大約有幾頁。',
      keywords: ['字數轉頁數', '一千字幾頁', '論文字數頁數', '字數換算頁數'],
    },
    'typing-speed-test': {
      name: '打字速度測試',
      summary: '測量你每分鐘打幾個字,以及準確率。',
      keywords: ['打字速度測試', '打字測驗', '打字速度', 'wpm 測試', '打字練習'],
    },
    'resume-builder': {
      name: '履歷與自傳製作',
      summary: '用範本製作履歷,即時預覽並存成 PDF。',
      keywords: ['履歷製作', '履歷表製作', '線上履歷', '履歷範本', 'cv 製作'],
    },
    'latex-editor': {
      name: 'LaTeX 編輯器',
      summary: '撰寫 LaTeX，直接在瀏覽器產生真正的 PDF，不必上傳檔案。',
      keywords: ['latex 線上', 'overleaf 替代', 'latex 編譯', 'latex 編輯器', 'xelatex', '論文範本'],
    },
    'latex-equation-editor': {
      name: 'LaTeX 公式編輯器',
      summary: '撰寫公式並即時預覽,可匯出 PNG 或 SVG。',
      keywords: ['latex 公式編輯器', '數學公式編輯', '公式產生器', 'latex 預覽', 'katex'],
    },
    'class-timetable-maker': {
      name: '課表製作',
      summary: '排出每週課表,並匯出成圖片或 PDF。',
      keywords: ['課表製作', '課程表產生器', '線上課表', '每週課表', '大學課表'],
    },
    'assignment-tracker': {
      name: '作業與期限追蹤',
      summary: '在自己的裝置上追蹤待辦事項與繳交期限。',
      keywords: ['作業追蹤', '作業待辦', '學生行事曆', '截止日期提醒', '作業管理'],
    },
    'cover-letter-builder': {
      name: '求職信製作',
      summary: '填寫範本並把求職信存成 PDF。',
      keywords: ['求職信製作', '求職信範本', '自傳製作', '求職信產生器'],
    },
    'chemical-equation-balancer': {
      name: '化學方程式平衡',
      summary: '平衡化學方程式並計算莫耳質量。',
      keywords: ['化學方程式平衡', '化學式配平', '莫耳質量計算', '化學反應式'],
    },
    'periodic-table': {
      name: '元素週期表',
      summary: '互動式元素週期表,提供學生常查的資料。',
      keywords: ['元素週期表', '週期表', '原子量查詢', '化學元素表'],
    },
    'unit-converter': {
      name: '單位換算',
      summary: '換算長度、重量、溫度、面積、體積、速度、資料量等。',
      keywords: ['單位換算', '單位轉換', '公制英制換算', '換算計算機', '單位換算器'],
    },
    'length-converter': {
      name: '長度換算',
      summary: '在公尺、英尺、英吋、英里、公里等單位之間換算。',
      keywords: ['長度換算', '公分英吋換算', '英呎換算公尺', '公里英里換算', '長度單位轉換'],
    },
    'weight-converter': {
      name: '重量換算',
      summary: '在公斤、磅、盎司、英石與公噸之間換算。',
      keywords: ['重量換算', '公斤磅換算', '磅轉公斤', '公斤轉磅', '體重換算'],
    },
    'temperature-converter': {
      name: '溫度換算',
      summary: '在攝氏、華氏、克耳文與蘭氏溫標之間換算。',
      keywords: ['溫度換算', '攝氏華氏換算', '攝氏轉華氏', '華氏轉攝氏', '溫度轉換'],
    },
    'area-converter': {
      name: '面積換算',
      summary: '在平方公尺、英畝、公頃與平方英尺之間換算。',
      keywords: ['面積換算', '坪數換算', '平方公尺轉坪', '坪轉平方公尺', '公頃換算'],
    },
    'volume-converter': {
      name: '體積換算',
      summary: '在公升、加侖、杯、毫升等單位之間換算。',
      keywords: ['體積換算', '容量換算', '毫升換算', '加侖轉公升', '杯子換算毫升'],
    },
    'speed-converter': {
      name: '速度換算',
      summary: '在公里/小時、英里/小時、公尺/秒、節與馬赫之間換算。',
      keywords: ['速度換算', '時速換算', '公里轉英里時速', '節換算', '速度單位轉換'],
    },
    'data-size-converter': {
      name: '資料大小換算',
      summary: '換算位元、位元組、KB、MB、GB、TB 與二進位的 KiB、MiB、GiB。',
      keywords: ['檔案大小換算', 'mb轉gb', 'gb轉mb', '容量換算', '位元組換算'],
    },
    'pressure-converter': {
      name: '壓力換算',
      summary: '在帕斯卡、巴、psi、大氣壓與 mmHg 之間換算。',
      keywords: ['壓力換算', 'psi轉bar', 'bar轉psi', '大氣壓換算', '胎壓換算'],
    },
    'energy-converter': {
      name: '能量換算',
      summary: '在焦耳、卡路里、度(kWh)與 BTU 之間換算。',
      keywords: ['能量換算', '卡路里換算焦耳', '度數換算', 'kwh換算', '熱量換算'],
    },
    'time-converter': {
      name: '時間單位換算',
      summary: '在秒、分鐘、小時、天、週與年之間換算。',
      keywords: ['時間換算', '小時換算分鐘', '天數換算小時', '秒數換算', '時間單位轉換'],
    },
    'angle-converter': {
      name: '角度換算',
      summary: '在度、弧度、梯度與圈數之間換算。',
      keywords: ['角度換算', '度轉弧度', '弧度轉度', '角度轉換'],
    },
    'power-converter': {
      name: '功率換算',
      summary: '在瓦特、千瓦與馬力之間換算。',
      keywords: ['功率換算', '馬力換算千瓦', '千瓦轉馬力', 'hp轉kw', '瓦特換算'],
    },
    'scientific-calculator': {
      name: '工程計算機',
      summary: '三角函數、對數、次方與記憶功能,可直接打字輸入的計算機。',
      keywords: ['工程計算機', '科學計算機', '線上計算機', '三角函數計算機', 'sin cos tan'],
    },
    'graphing-calculator': {
      name: '函數繪圖計算機',
      summary: '繪製函數圖形、加入滑桿,並讀取圖上的數值。',
      keywords: ['函數繪圖', '函數圖形', '線上繪圖計算機', '畫函數', '方程式作圖'],
    },
    'percentage-calculator': {
      name: '百分比計算機',
      summary: 'X% 是多少、佔幾 %、百分比變化等,一頁搞定。',
      keywords: ['百分比計算', '百分比計算機', '%計算', '幾趴計算', '百分比怎麼算'],
    },
    'percentage-change-calculator': {
      name: '百分比變化計算',
      summary: '算出從一個數字到另一個數字增加或減少了幾 %。',
      keywords: ['百分比變化', '增減百分比', '漲幅計算', '成長率計算', '跌幅計算'],
    },
    'percentage-increase-calculator': {
      name: '百分比增加計算',
      summary: '把一個數字加上某個百分比。',
      keywords: ['增加百分比', '加幾%計算', '漲價計算', '成長百分比'],
    },
    'percentage-decrease-calculator': {
      name: '百分比減少計算',
      summary: '把一個數字扣掉某個百分比。',
      keywords: ['減少百分比', '減幾%計算', '折扣百分比', '降幅計算'],
    },
    'percentage-difference-calculator': {
      name: '百分比差異計算',
      summary: '算出兩個數字相差百分之幾。',
      keywords: ['百分比差異', '相差百分比', '兩數差距百分比', '差異百分比'],
    },
    'age-calculator': {
      name: '年齡計算機',
      summary: '算出你確切的年齡(幾年幾個月幾天)和下次生日。',
      keywords: ['年齡計算', '年齡計算機', '我幾歲', '生日計算', '虛歲計算'],
    },
    'date-difference-calculator': {
      name: '日期差計算',
      summary: '算出兩個日期之間相隔幾天、幾週、幾個月與幾年。',
      keywords: ['日期差計算', '日期計算', '兩個日期相差幾天', '天數計算', '倒數天數計算'],
    },
    'add-days-to-date': {
      name: '日期加減天數',
      summary: '把一個日期加上或減去幾天、幾週、幾個月或幾年。',
      keywords: ['日期加減', '幾天後是幾號', '日期推算', '天數加減日期', '90天後是哪天'],
    },
    'working-days-calculator': {
      name: '工作天計算',
      summary: '計算日期之間的工作天,或加上工作天,可扣除假日。',
      keywords: ['工作天計算', '工作日計算', '上班天數計算', '扣除假日天數', '工作日推算'],
    },
    'week-number-calculator': {
      name: '週數計算',
      summary: '查詢任何日期的 ISO 週數與一年中的第幾天。',
      keywords: ['週數計算', '今天第幾週', '一年第幾週', '第幾天計算', 'iso 週數'],
    },
    'bmi-calculator': {
      name: 'BMI 計算機',
      summary: '算出你的身體質量指數與你身高對應的健康體重範圍。',
      keywords: ['bmi計算', 'bmi計算機', '身體質量指數', '標準體重計算', '體重計算'],
    },
    'loan-calculator': {
      name: '貸款計算機',
      summary: '算出每月還款額、利息總額與完整的還款明細。',
      keywords: ['貸款計算', '貸款試算', '還款試算', '貸款利息計算', '信貸試算'],
    },
    'emi-calculator': {
      name: 'EMI 分期計算機',
      summary: '算出貸款每月分期金額,並看利息與本金的比例。',
      keywords: ['分期付款計算', '每月還款計算', '汽車貸款試算', 'emi 計算', '分期試算'],
    },
    'mortgage-calculator': {
      name: '房貸計算機',
      summary: '算出每月房貸還款,可含房屋稅、保險與費用。',
      keywords: ['房貸計算', '房貸試算', '房貸利率計算', '購屋貸款試算', '每月房貸'],
    },
    'compound-interest-calculator': {
      name: '複利計算機',
      summary: '看看存款加上利息與定期投入後會成長多少。',
      keywords: ['複利計算', '複利試算', '存款利息計算', '投資報酬試算', '利滾利計算'],
    },
    'discount-calculator': {
      name: '折扣計算機',
      summary: '算出折扣後的價格,需要時可加上稅金。',
      keywords: ['折扣計算', '折扣計算機', '打折計算', '幾折計算', '特價計算'],
    },
    'tip-calculator': {
      name: '小費計算機',
      summary: '算出小費並讓朋友分攤帳單。',
      keywords: ['小費計算', '分帳計算', '分攤帳單', '聚餐分帳', 'aa制計算'],
    },
    'salary-converter': {
      name: '薪資與時薪換算',
      summary: '時薪與年薪互相換算,並估算實領薪資。',
      keywords: ['時薪換算月薪', '時薪轉年薪', '月薪換算時薪', '薪資換算', '薪水計算'],
    },
    'profit-margin-calculator': {
      name: '毛利率計算機',
      summary: '用成本與售價算出獲利、毛利率與加成率。',
      keywords: ['毛利率計算', '利潤率計算', '加成率計算', '售價計算', '成本利潤計算'],
    },
    'break-even-calculator': {
      name: '損益平衡計算',
      summary: '算出要賣出多少件才能打平成本。',
      keywords: ['損益平衡計算', '損益兩平', '盈虧平衡點', '打平銷量'],
    },
    'roi-calculator': {
      name: '投資報酬率計算',
      summary: '以百分比算出投資報酬率。',
      keywords: ['roi計算', '投資報酬率', '報酬率計算', '投資回報率計算'],
    },
    'fraction-calculator': {
      name: '分數計算機',
      summary: '分數與帶分數的加減乘除。',
      keywords: ['分數計算', '分數計算機', '分數加減', '約分計算', '帶分數計算'],
    },
    'quadratic-equation-solver': {
      name: '一元二次方程式求解',
      summary: '逐步解 ax² + bx + c = 0,也能求出複數根。',
      keywords: ['一元二次方程式', '二次方程式求解', '公式解計算', '判別式計算', '解方程式'],
    },
    'linear-equation-solver': {
      name: '聯立方程式求解',
      summary: '解含 2 到 6 個未知數的聯立線性方程式。',
      keywords: ['聯立方程式', '聯立方程式計算機', '線性方程式', '解聯立'],
    },
    'matrix-calculator': {
      name: '矩陣計算機',
      summary: '矩陣的加法、乘法、轉置、反矩陣與行列式。',
      keywords: ['矩陣計算', '矩陣計算機', '行列式計算', '反矩陣計算', '矩陣乘法'],
    },
    'permutation-combination-calculator': {
      name: '排列組合計算機',
      summary: 'nPr、nCr 與階乘,任何大小都精確計算。',
      keywords: ['排列組合計算', '排列組合計算機', '階乘計算', 'ncr 計算', 'npr 計算'],
    },
    'prime-factorization-calculator': {
      name: '質因數分解計算',
      summary: '把數字拆成質因數,並檢查是否為質數。',
      keywords: ['質因數分解', '質數判斷', '是不是質數', '因數分解', '質數計算'],
    },
    'statistics-calculator': {
      name: '統計計算機',
      summary: '算出任何資料的平均數、中位數、眾數、四分位數與標準差。',
      keywords: ['統計計算', '平均數計算', '中位數計算', '眾數計算', '統計計算機'],
    },
    'standard-deviation-calculator': {
      name: '標準差計算機',
      summary: '計算樣本與母體的標準差和變異數,並附計算過程。',
      keywords: ['標準差計算', '變異數計算', '標準差計算機', '樣本標準差'],
    },
    'number-base-converter': {
      name: '進位轉換',
      summary: '在二進位、八進位、十進位、十六進位與最高 36 進位之間轉換。',
      keywords: ['進位轉換', '二進位轉十進位', '十六進位轉十進位', '十進位轉二進位', '進位換算'],
    },
    'currency-converter': {
      name: '匯率換算',
      summary: '用每日匯率換算貨幣,離線時也能使用快取資料。',
      keywords: ['匯率換算', '匯率計算', '外幣換算', '台幣換算', '貨幣轉換'],
    },
    'json-formatter': {
      name: 'JSON 格式化',
      summary: '美化 JSON,並指出錯誤所在的行與欄。',
      keywords: ['json格式化', 'json 美化', 'json 整理', 'json 排版', '線上json格式化'],
    },
    'json-validator': {
      name: 'JSON 驗證',
      summary: '檢查 JSON,並用白話說明哪裡出錯。',
      keywords: ['json驗證', 'json檢查', 'json 語法檢查', 'json 錯誤檢查', 'json 驗證器'],
    },
    'json-minifier': {
      name: 'JSON 壓縮',
      summary: '移除 JSON 的空白,讓它盡可能縮小。',
      keywords: ['json壓縮', 'json 縮小', 'json 最小化', 'json 去空白'],
    },
    'json-to-csv': {
      name: 'JSON 轉 CSV',
      summary: '把 JSON 清單轉成可用 Excel 或試算表開啟的 CSV。',
      keywords: ['json轉csv', 'json 轉 excel', 'json 轉試算表', 'json 轉 csv 免費'],
    },
    'csv-to-json': {
      name: 'CSV 轉 JSON',
      summary: '把 CSV 資料列轉成 JSON 陣列,並自動偵測分隔符號。',
      keywords: ['csv轉json', 'csv 轉 json 免費', 'excel 轉 json', 'tsv 轉 json'],
    },
    'json-to-yaml': {
      name: 'JSON 轉 YAML',
      summary: '一鍵把 JSON 轉成乾淨的 YAML。',
      keywords: ['json轉yaml', 'json 轉 yml', 'json yaml 轉換', 'json 轉 yaml 免費'],
    },
    'yaml-to-json': {
      name: 'YAML 轉 JSON',
      summary: '把 YAML(含多文件 YAML)轉成格式化的 JSON。',
      keywords: ['yaml轉json', 'yml轉json', 'yaml 轉 json 免費', 'yaml json 轉換'],
    },
    'json-to-typescript': {
      name: 'JSON 轉 TypeScript',
      summary: '用 JSON 範例產生 TypeScript 型別。',
      keywords: ['json轉typescript', 'json 轉 ts', 'json 產生 interface', 'json 轉型別'],
    },
    'json-sort-keys': {
      name: 'JSON 鍵名排序',
      summary: '把 JSON 中所有鍵名依字母排序。',
      keywords: ['json 排序', 'json 鍵排序', 'json key 排序', 'json 依字母排列'],
    },
    'base64-encode': {
      name: 'Base64 編碼',
      summary: '把文字或任何檔案編碼成 Base64,支援標準與 URL 安全格式。',
      keywords: ['base64編碼', 'base64 轉換', '圖片轉base64', 'base64 加密', 'base64 encode'],
    },
    'base64-decode': {
      name: 'Base64 解碼',
      summary: '把 Base64 解碼回文字,或下載成檔案。',
      keywords: ['base64解碼', 'base64 轉文字', 'base64 轉圖片', 'base64 轉檔案', 'base64 decode'],
    },
    'url-encode': {
      name: '網址編碼',
      summary: '把文字做百分比編碼,讓它能安全放進連結。',
      keywords: ['網址編碼', 'url編碼', 'urlencode', '中文網址編碼', '網址轉碼'],
    },
    'url-decode': {
      name: '網址解碼',
      summary: '解碼 %20 與其他百分比編碼的文字。',
      keywords: ['網址解碼', 'url解碼', 'urldecode', '網址亂碼還原', '%e4 解碼'],
    },
    'html-entities-encoder': {
      name: 'HTML 實體編碼',
      summary: '轉義 < > & 與引號,讓文字能安全放進 HTML。',
      keywords: ['html 實體編碼', 'html 轉義', 'html escape', 'html 特殊字元轉換'],
    },
    'html-entities-decoder': {
      name: 'HTML 實體解碼',
      summary: '把 &amp; &lt; &#39; 等實體還原成文字。',
      keywords: ['html 實體解碼', 'html 反轉義', 'html unescape', 'html 特殊字元還原'],
    },
    'jwt-decoder': {
      name: 'JWT 解碼',
      summary: '不用把權杖傳到任何地方,就能讀取 JWT 的標頭與內容。',
      keywords: ['jwt解碼', 'jwt 解析', 'jwt 查看', 'token 解碼', 'jwt decoder'],
    },
    'hash-generator': {
      name: '雜湊產生器',
      summary: '為任何文字產生 MD5、SHA-1、SHA-256、SHA-512、SHA-3 與 BLAKE3 雜湊值。',
      keywords: ['雜湊產生器', 'hash 計算', 'md5 計算', 'sha256 計算', '雜湊值產生'],
    },
    'md5-hash-generator': {
      name: 'MD5 雜湊產生器',
      summary: '取得文字或檔案的 MD5 雜湊值。',
      keywords: ['md5 計算', 'md5 加密', 'md5 檢查碼', 'md5 產生器'],
    },
    'sha256-hash-generator': {
      name: 'SHA-256 雜湊產生器',
      summary: '取得文字或檔案的 SHA-256 雜湊值。',
      keywords: ['sha256 計算', 'sha256 加密', 'sha-256 檢查碼', 'sha256 產生器'],
    },
    'hmac-generator': {
      name: 'HMAC 產生器',
      summary: '用密鑰以 HMAC-SHA256 等演算法簽署訊息。',
      keywords: ['hmac 產生器', 'hmac sha256 計算', 'hmac 簽章', 'hmac 計算'],
    },
    'file-checksum': {
      name: '檔案檢查碼',
      summary: '計算並驗證任何檔案的雜湊值,即使是數 GB 的大檔也行。',
      keywords: ['檔案檢查碼', '檔案雜湊值', '檔案 sha256', '驗證下載檔案', '檔案校驗'],
    },
    'uuid-generator': {
      name: 'UUID 產生器',
      summary: '產生 UUID v4 與 v7,一次一個或上千個。',
      keywords: ['uuid產生器', 'guid 產生', 'uuid v4', 'uuid v7', '產生uuid'],
    },
    'nanoid-generator': {
      name: 'NanoID 產生器',
      summary: '產生短小、URL 安全的隨機 ID,可自訂長度與字元集。',
      keywords: ['nanoid 產生器', '短 id 產生', '隨機字串產生', '隨機 id 產生'],
    },
    'ulid-generator': {
      name: 'ULID 產生器',
      summary: '產生可排序的 ULID,並讀出其中的時間。',
      keywords: ['ulid 產生器', '可排序 id', 'ulid 解析', '產生 ulid'],
    },
    'unix-timestamp-converter': {
      name: 'Unix 時間戳記轉換',
      summary: '在任何時區把 Unix 時間與日期互相轉換。',
      keywords: ['時間戳記轉換', 'unix 時間戳轉換', 'timestamp 轉日期', '時間戳轉換', 'epoch 轉換'],
    },
    'regex-tester': {
      name: '規則運算式測試',
      summary: '即時測試規則運算式,含群組、說明與取代。',
      keywords: ['正規表達式測試', 'regex 測試', '正規表示式', 'regex 線上測試', '規則運算式'],
    },
    'api-tester': {
      name: 'API 測試工具',
      summary: '傳送 HTTP 請求並查看回應，支援參數、標頭、內容、驗證和 cURL。',
      keywords: ['api 線上測試', 'http 請求工具', 'api 測試', 'rest 用戶端', 'curl 轉換'],
    },
    'cron-expression-explainer': {
      name: 'Cron 表達式解說',
      summary: '用白話解說 cron 排程,並列出接下來的執行時間。',
      keywords: ['cron 解說', 'crontab 解說', 'cron 表達式', 'cron 產生器', '排程時間計算'],
    },
    'xml-formatter': {
      name: 'XML 格式化',
      summary: '格式化並驗證 XML。',
      keywords: ['xml格式化', 'xml 美化', 'xml 驗證', 'xml 排版'],
    },
    'sql-formatter': {
      name: 'SQL 格式化',
      summary: '格式化與壓縮 SQL 查詢。',
      keywords: ['sql格式化', 'sql 美化', 'sql 排版', 'sql 整理', 'sql 壓縮'],
    },
    'code-beautifier': {
      name: 'HTML、CSS 與 JS 美化',
      summary: '格式化與壓縮 HTML、CSS 和 JavaScript。',
      keywords: ['html 格式化', 'css 格式化', 'js 壓縮', '程式碼美化', '程式碼排版'],
    },
    'csv-viewer': {
      name: 'CSV 檢視與編輯',
      summary: '開啟、排序、篩選並編輯 CSV 檔案。',
      keywords: ['csv 編輯', 'csv 檢視', 'csv 開啟', '線上 csv 編輯器', 'csv 亂碼'],
    },
    'csv-charts': {
      name: 'CSV 圖表',
      summary: '用 CSV 檔案快速畫出圖表。',
      keywords: ['csv 圖表', 'csv 畫圖', 'csv 轉圖表', 'csv 製圖'],
    },
    'mock-data-generator': {
      name: '假資料產生器',
      summary: '產生假姓名、地址與資料列,輸出成 JSON 或 CSV。',
      keywords: ['假資料產生器', '測試資料產生', '假資料', '隨機資料產生', 'faker'],
    },
    'http-status-codes': {
      name: 'HTTP 狀態碼',
      summary: '可搜尋的所有 HTTP 狀態碼速查表。',
      keywords: ['http 狀態碼', 'http 狀態碼查詢', '404 是什麼', '500 錯誤', 'http 錯誤碼'],
    },
    'curl-to-code': {
      name: 'cURL 轉程式碼',
      summary: '把 cURL 指令轉成 fetch、axios 或 Python 程式碼。',
      keywords: ['curl轉程式碼', 'curl 轉 fetch', 'curl 轉 python', 'curl 轉 axios'],
    },
    'color-picker': {
      name: '色彩選擇與轉換',
      summary: '選一個顏色,取得 HEX、RGB、HSL、OKLCH 等格式。',
      keywords: ['色彩轉換', '選色器', '顏色代碼', 'hex 轉 rgb', '顏色選擇器'],
    },
    'hex-to-rgb': {
      name: 'HEX 轉 RGB',
      summary: '把 HEX 色碼轉成 RGB。',
      keywords: ['hex轉rgb', '色碼轉rgb', '十六進位色碼轉rgb', 'hex 轉 rgb 免費'],
    },
    'rgb-to-hex': {
      name: 'RGB 轉 HEX',
      summary: '把 RGB 數值轉成 HEX 色碼。',
      keywords: ['rgb轉hex', 'rgb 轉色碼', 'rgb轉十六進位', 'rgb 轉 hex 免費'],
    },
    'hex-to-hsl': {
      name: 'HEX 轉 HSL',
      summary: '把 HEX 色碼轉成 HSL。',
      keywords: ['hex轉hsl', '色碼轉hsl', 'hsl 轉換', 'hex 轉 hsl 免費'],
    },
    'oklch-converter': {
      name: 'OKLCH 色彩轉換',
      summary: '把任何顏色轉成 OKLCH、OKLAB 與 LCH。',
      keywords: ['oklch 轉換', 'oklab 轉換', 'oklch 色彩', 'lch 色彩轉換'],
    },
    'palette-generator': {
      name: '調色盤產生器',
      summary: '用一個顏色產生搭配的調色盤。',
      keywords: ['調色盤產生', '配色產生器', '配色工具', '互補色', '配色方案'],
    },
    'color-palette-from-image': {
      name: '圖片取色調色盤',
      summary: '從任何照片擷取主要顏色。',
      keywords: ['圖片取色', '照片取色', '圖片配色', '擷取圖片顏色', '圖片色碼'],
    },
    'gradient-generator': {
      name: 'CSS 漸層產生器',
      summary: '設計線性、放射狀與圓錐漸層,並複製 CSS。',
      keywords: ['漸層產生器', 'css 漸層', '漸層色產生', '漸層背景', 'css gradient'],
    },
    'contrast-checker': {
      name: '對比度檢查',
      summary: '檢查文字與背景顏色是否符合 WCAG AA 與 AAA。',
      keywords: ['對比度檢查', '色彩對比檢查', 'wcag 對比', '無障礙配色', '文字對比'],
    },
    'color-shades-generator': {
      name: '色階產生器',
      summary: '用任何顏色產生 50 到 950 的色階。',
      keywords: ['色階產生', '顏色深淺', 'tailwind 色階', '顏色漸層色階', '色彩深淺'],
    },
    'random-color-generator': {
      name: '隨機顏色產生器',
      summary: '產生好看的隨機顏色。',
      keywords: ['隨機顏色', '隨機色碼', '隨機配色', '隨機 hex'],
    },
    'box-shadow-generator': {
      name: 'CSS 陰影產生器',
      summary: '製作多層次、柔和的陰影並複製 CSS。',
      keywords: ['css 陰影', 'box shadow 產生器', '陰影產生器', 'css 投影', '多層陰影'],
    },
    'glassmorphism-generator': {
      name: '毛玻璃 CSS 產生器',
      summary: '用背景模糊製作毛玻璃效果。',
      keywords: ['毛玻璃效果', 'glassmorphism', 'css 毛玻璃', 'backdrop filter', '玻璃擬態'],
    },
    'px-to-rem': {
      name: 'PX 轉 REM',
      summary: '像素與 rem 互相換算。',
      keywords: ['px轉rem', 'rem轉px', 'css 單位換算', 'px 轉 rem 免費', 'em 換算'],
    },
    'type-scale-calculator': {
      name: '字級比例計算',
      summary: '用基準字級與比例產生模組化的字級階層。',
      keywords: ['字級計算', '字體大小比例', '字級階層', '模組化字級', '字型大小規劃'],
    },
    'qr-code-generator': {
      name: 'QR Code 產生器',
      summary: '製作連結、文字、Wi-Fi、聯絡人等的 QR Code,可下載 SVG。',
      keywords: ['qr code 產生器', 'qrcode 製作', '產生qr code', 'qr code 製作', '二維碼產生器'],
    },
    'url-qr-code': {
      name: '網址 QR Code 產生器',
      summary: '把任何網址變成 QR Code。',
      keywords: ['網址轉qr code', '連結轉qr code', '網站qr code', 'url 轉 qrcode'],
    },
    'wifi-qr-code': {
      name: 'Wi-Fi QR Code 產生器',
      summary: '讓訪客掃描 QR Code 就能連上你的 Wi-Fi。',
      keywords: ['wifi qr code', 'wifi 密碼 qr code', '無線網路 qr code', 'wifi 分享 qrcode'],
    },
    'vcard-qr-code': {
      name: '名片 QR Code 產生器',
      summary: '用 QR Code 分享你的聯絡資料。',
      keywords: ['名片qr code', '聯絡人qr code', 'vcard qr code', '電子名片 qr code'],
    },
    'email-qr-code': {
      name: '電子郵件 QR Code 產生器',
      summary: '製作掃描後會開啟待寄郵件的 QR Code。',
      keywords: ['email qr code', '信箱 qr code', '郵件 qr code', 'mailto qr code'],
    },
    'sms-qr-code': {
      name: '簡訊 QR Code 產生器',
      summary: '製作掃描後會開啟簡訊的 QR Code。',
      keywords: ['簡訊 qr code', 'sms qr code', '傳簡訊 qr code', '訊息 qr code'],
    },
    'qr-code-scanner': {
      name: 'QR Code 掃描器',
      summary: '用相機或圖片掃描 QR Code。',
      keywords: ['qr code 掃描', '掃描qr code', 'qr code 讀取', 'qrcode 圖片掃描', '線上掃描qr'],
    },
    'invoice-generator': {
      name: '發票產生器',
      summary: '製作含稅金與折扣的明細發票,只儲存在你的裝置上。',
      keywords: ['發票製作', '發票產生器', '請款單製作', '線上開發票', '報價單製作'],
    },
    'receipt-generator': {
      name: '收據產生器',
      summary: '製作簡單的收據。',
      keywords: ['收據製作', '收據產生器', '線上收據', '開收據'],
    },
    'wheel-spinner': {
      name: '轉盤抽籤',
      summary: '轉動寫著名字或選項的轉盤,公平抽出隨機結果。',
      keywords: ['轉盤抽籤', '抽籤轉盤', '隨機轉盤', '線上轉盤', '選擇困難轉盤'],
    },
    'random-name-picker': {
      name: '隨機抽名字',
      summary: '從清單中隨機抽出一個或多個名字。',
      keywords: ['隨機抽名字', '抽籤', '隨機點名', '抽獎工具', '抽簽'],
    },
    'random-number-generator': {
      name: '隨機數字產生器',
      summary: '在任何範圍內產生隨機數字,可選擇是否重複。',
      keywords: ['隨機數字', '亂數產生器', '隨機取數', '亂數', '隨機號碼'],
    },
    'dice-roller': {
      name: '擲骰子',
      summary: '擲 d6、d20 或 3d8+2 這類任何骰子。',
      keywords: ['擲骰子', '線上骰子', '骰子模擬器', 'd20 骰子', '跑團骰子'],
    },
    'coin-flip': {
      name: '擲硬幣',
      summary: '公平地擲一次或多次硬幣。',
      keywords: ['擲硬幣', '丟硬幣', '擲銅板', '正反面', '線上擲硬幣'],
    },
    'team-generator': {
      name: '隨機分組',
      summary: '把名單公平地隨機分成幾組。',
      keywords: ['隨機分組', '分組工具', '自動分組', '分組器', '隨機分隊'],
    },
    'utm-link-builder': {
      name: 'UTM 連結產生器',
      summary: '為任何連結加上 UTM 追蹤參數。',
      keywords: ['utm 產生器', 'utm 連結', '行銷活動網址', '追蹤連結產生', 'utm 參數'],
    },
    'tracking-link-cleaner': {
      name: '追蹤連結清理',
      summary: '移除連結中的 utm_、fbclid 與 gclid 追蹤參數。',
      keywords: ['移除utm', '清除追蹤參數', '網址去追蹤', '去除fbclid', '乾淨網址'],
    },
    'calendar-event-generator': {
      name: '行事曆活動 (ICS) 產生器',
      summary: '建立 .ics 檔案,把活動加入任何行事曆。',
      keywords: ['ics 檔案產生', '加入行事曆', '行事曆活動', 'ics 製作', '匯入 google 日曆'],
    },
    'barcode-generator': {
      name: '條碼產生器',
      summary: '製作 Code 128、EAN 與 UPC 條碼。',
      keywords: ['條碼產生器', '條碼製作', 'ean 條碼', 'upc 條碼', '商品條碼'],
    },
    'signature-maker': {
      name: '簽名製作',
      summary: '手寫或輸入簽名,下載透明背景的 PNG。',
      keywords: ['簽名製作', '電子簽名產生器', '手寫簽名', '簽名檔製作', '簽名去背'],
    },
    'password-generator': {
      name: '密碼產生器',
      summary: '用瀏覽器的安全亂數產生器建立高強度隨機密碼。',
      keywords: ['密碼產生器', '隨機密碼', '強密碼產生', '密碼生成', '安全密碼'],
    },
    'password-strength-checker': {
      name: '密碼強度檢查',
      summary: '查看一組密碼能撐多久,密碼不會傳到任何地方。',
      keywords: ['密碼強度檢查', '密碼強度測試', '密碼安全檢查', '密碼測試', '密碼夠不夠強'],
    },
    'passphrase-generator': {
      name: '通關密語產生器',
      summary: '用隨機單字產生好記的通關密語。',
      keywords: ['通關密語產生', '密語產生器', 'diceware', '好記密碼', '單字密碼'],
    },
    'api-key-generator': {
      name: 'API 金鑰與密鑰產生器',
      summary: '產生十六進位、Base64 或英數字的隨機權杖。',
      keywords: ['api 金鑰產生', 'token 產生器', '密鑰產生', '隨機金鑰', 'secret key 產生'],
    },
    'text-encryptor': {
      name: '文字加密與解密',
      summary: '用密碼以 AES-256 加密訊息,不會經過網路傳送。',
      keywords: ['文字加密', 'aes 加密', '文字解密', '訊息加密', '線上加密'],
    },
    'file-encryptor': {
      name: '檔案加密與解密',
      summary: '直接在瀏覽器用密碼以 AES-256 鎖住任何檔案。',
      keywords: ['檔案加密', '檔案加密碼', '檔案解密', 'aes 檔案加密', '檔案上鎖'],
    },
    'metadata-cleaner': {
      name: '中繼資料清除',
      summary: '清除圖片、PDF 與 Office 檔案中的隱藏中繼資料。',
      keywords: ['清除中繼資料', '移除檔案資訊', '檔案去個資', '清除檔案屬性', '移除metadata'],
    },
    'browser-privacy-check': {
      name: '瀏覽器隱私檢查',
      summary: '看看你的瀏覽器洩漏了哪些關於你的資訊。',
      keywords: ['瀏覽器隱私檢查', '瀏覽器指紋', '我的瀏覽器資訊', '隱私檢測', '瀏覽器資訊查詢'],
    },
    'network-proof-badge': {
      name: '網路傳輸證明',
      summary: '即時證明你使用工具時沒有上傳任何內容。',
      keywords: ['沒有上傳證明', '隱私證明', '不上傳檔案', '網路流量檢查'],
    },
    'pomodoro-timer': {
      name: '番茄鐘',
      summary: '在瀏覽器中進行專注與休息循環,每段結束都會有提示音。',
      keywords: ['番茄鐘', '番茄工作法', '番茄鐘計時器', '讀書計時器', '專注計時器'],
    },
    'countdown-timer': {
      name: '倒數計時器',
      summary: '倒數到某個日期,並分享附有活動名稱的連結。',
      keywords: ['倒數計時', '倒數計時器', '日期倒數', '倒數天數', '活動倒數'],
    },
    'online-timer': {
      name: '線上計時器',
      summary: '設定分鐘或小時的計時,可暫停並有鬧鈴。',
      keywords: ['計時器', '線上計時器', '倒數計時器', '廚房計時器', '鬧鐘計時'],
    },
    'world-clock': {
      name: '世界時鐘',
      summary: '同時並排查看任何城市的目前時間。',
      keywords: ['世界時鐘', '各國時間', '各城市時間', '世界時間查詢', '時差查詢'],
    },
    'time-zone-converter': {
      name: '時區轉換',
      summary: '把某個時區的時間換算成另一個時區,並處理日光節約時間。',
      keywords: ['時區轉換', '時差換算', '時區換算', '台灣時間轉換', '時區計算'],
    },
    'meeting-planner': {
      name: '會議時間規劃',
      summary: '找出跨時區大家都方便的時段。',
      keywords: ['會議時間規劃', '跨時區開會', '時區會議時間', '找開會時間', '時區重疊'],
    },
    stopwatch: {
      name: '碼表',
      summary: '有計圈功能的碼表,在背景也會持續計時。',
      keywords: ['碼表', '線上碼表', '計時碼表', '馬表', '計圈碼表'],
    },
    'scratchpad-notes': {
      name: '便條筆記',
      summary: '隨打隨存的筆記,支援 Markdown,內容不會離開你的裝置。',
      keywords: ['線上筆記', '便條紙', '快速筆記', '記事本', '線上記事本'],
    },
    'todo-kanban-board': {
      name: '待辦與看板',
      summary: '在存放於你裝置上的看板中,把任務移到不同欄位。',
      keywords: ['看板', '待辦事項', 'kanban', '任務看板', '待辦清單'],
    },
    'ambient-sounds': {
      name: '專注環境音',
      summary: '雨聲、白噪音與雙耳節拍,幫助你集中精神。',
      keywords: ['白噪音', '雨聲', '專注音樂', '讀書背景音', '環境音'],
    },
  },
}
