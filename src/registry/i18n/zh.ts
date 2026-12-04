import type { RegistryTranslation } from './types'

export const zh: RegistryTranslation = {
  categories: {
    pdf: { name: 'PDF', blurb: '合并、拆分、压缩和签名 PDF' },
    image: { name: '图片', blurb: '转换、压缩、调整和处理照片' },
    media: { name: '视频和音频', blurb: '剪切、转换和压缩视频与声音' },
    convert: { name: '格式转换和压缩包', blurb: '转换文件格式，压缩和解压 ZIP' },
    writing: { name: '写作', blurb: '统计、对比、整理和引用文字' },
    latex: { name: 'LaTeX', blurb: '在浏览器里编写、编译并预览 LaTeX' },
    study: { name: '学习', blurb: '绩点、记忆卡片和学习小帮手' },
    calc: { name: '计算器', blurb: '数学、单位、百分比和日期计算' },
    dev: { name: '开发和数据', blurb: 'JSON、编码、哈希等工具' },
    color: { name: '颜色和设计', blurb: '取色、转换和检查颜色' },
    generate: { name: '二维码和生成器', blurb: '二维码、发票和随机抽签' },
    privacy: { name: '隐私和安全', blurb: '密码和私密文件' },
    time: { name: '时间和专注', blurb: '计时器、时区和笔记' },
  },
  tools: {
    // pdf
    'document-scanner': {
      name: '文档扫描',
      summary: '用摄像头扫描纸质文件：自动拉平、优化画质，保存为一个 PDF。',
      keywords: ['文档扫描', '手机扫描仪', '扫描成pdf', '拍照转pdf', '扫描全能王', '扫描收据'],
    },
    'merge-pdf': {
      name: 'PDF合并',
      summary: '把多个 PDF 按你想要的顺序合成一个文件。',
      keywords: ['pdf合并在线', '合并pdf免费', 'pdf拼接', '多个pdf合成一个', 'pdf合成'],
    },
    'split-pdf': {
      name: 'PDF拆分',
      summary: '按页码范围、每 N 页或每页一个文件来拆分 PDF。',
      keywords: ['pdf分割', 'pdf拆分在线', '拆分pdf免费', 'pdf按页拆分', 'pdf切割'],
    },
    'organize-pdf': {
      name: 'PDF整理',
      summary: '在页面网格上调整顺序、旋转、删除和复制页面。',
      keywords: ['pdf页面整理', 'pdf页面排序', 'pdf调整页面顺序', 'pdf页面编辑', 'pdf复制页面'],
    },
    'reorder-pdf-pages': {
      name: 'PDF页面排序',
      summary: '拖动 PDF 页面，排成新的顺序。',
      keywords: ['pdf页面调换', 'pdf调整页码顺序', 'pdf页面移动', 'pdf重新排序'],
    },
    'rotate-pdf': {
      name: 'PDF旋转',
      summary: '把 PDF 的全部或部分页面旋转 90、180 或 270 度。',
      keywords: ['pdf页面旋转', 'pdf旋转保存', 'pdf横竖转换', 'pdf倒了怎么转正', 'pdf方向调整'],
    },
    'delete-pdf-pages': {
      name: 'PDF删除页面',
      summary: '从 PDF 中删掉不需要的页面。',
      keywords: ['pdf删除页', '删除pdf指定页', 'pdf去掉几页', 'pdf页面删除在线'],
    },
    'extract-pdf-pages': {
      name: 'PDF提取页面',
      summary: '只把你选的页面另存为新的 PDF。',
      keywords: ['pdf提取指定页', 'pdf截取页面', 'pdf取出几页', 'pdf页面提取在线', 'pdf摘取页面'],
    },
    'add-page-numbers-to-pdf': {
      name: 'PDF添加页码',
      summary: '给 PDF 页面加上 3 / 10、i、ii、iii 或 A、B、C 样式的页码，位置随意。',
      keywords: ['pdf加页码', 'pdf插入页码', 'pdf页码添加', '给pdf编页码', 'pdf页眉页脚页码'],
    },
    'watermark-pdf': {
      name: 'PDF加水印',
      summary: '在 PDF 页面上盖文字或标志：可单个或平铺，可调透明度和角度。',
      keywords: ['pdf添加水印', 'pdf水印在线', 'pdf加文字水印', 'pdf加图片水印', 'pdf盖章'],
    },
    'reverse-pdf-pages': {
      name: 'PDF页面倒序',
      summary: '把 PDF 的页面顺序倒过来，最后一页排到最前。',
      keywords: ['pdf倒序', 'pdf页面反转', 'pdf逆序排列', 'pdf从后往前排'],
    },
    'n-up-pdf': {
      name: 'PDF多页合一（每张纸多页）',
      summary: '把 2、4、6 或 9 页 PDF 排在一张纸上打印，节省纸张。',
      keywords: ['pdf一页多版', 'pdf一张打印多页', 'pdf缩印', 'pdf2合1', 'pdf4合1打印'],
    },
    'pdf-to-booklet': {
      name: 'PDF转小册子',
      summary: '重新排列页面，让双面打印后可以折成小册子。',
      keywords: ['pdf小册子打印', 'pdf骑马钉', 'pdf折页打印', 'pdf拼版', 'pdf册子排版'],
    },
    'flatten-pdf': {
      name: 'PDF扁平化',
      summary: '把表单域变成普通页面内容，别人就无法再修改。',
      keywords: ['pdf表单扁平化', 'pdf锁定表单', 'pdf去除可填写', 'pdf表单固定', 'pdf拼合'],
    },
    'split-pdf-odd-even': {
      name: 'PDF奇偶页拆分',
      summary: '把 PDF 的奇数页和偶数页分别存成两个文件。',
      keywords: ['pdf奇数页', 'pdf偶数页', 'pdf提取奇数页', 'pdf提取偶数页', 'pdf双面扫描合并'],
    },
    'bates-numbering-pdf': {
      name: 'PDF贝茨编号',
      summary: '在每页盖上 DOC-000123 这样连续的文件编号。',
      keywords: ['pdf贝茨码', 'pdf文件编号', 'pdf连续编号', 'pdf证据编号', 'pdf页面编码'],
    },
    'image-to-pdf': {
      name: '图片转PDF',
      summary: '把 JPG、PNG 和 WebP 图片合成一个 PDF。',
      keywords: ['图片合成pdf', '照片转pdf', '多张图片转pdf', '图片转pdf在线', '图片生成pdf'],
    },
    'jpg-to-pdf': {
      name: 'JPG转PDF',
      summary: '把 JPG 照片转成 PDF，可设置页面大小和页边距。',
      keywords: ['jpg转pdf在线', 'jpeg转pdf', '照片转pdf', 'jpg图片转pdf免费'],
    },
    'png-to-pdf': {
      name: 'PNG转PDF',
      summary: '把 PNG 图片转成 PDF，可设置页面大小和页边距。',
      keywords: ['png转pdf在线', '截图转pdf', 'png图片转pdf', 'png转pdf免费'],
    },
    'pdf-to-jpg': {
      name: 'PDF转JPG',
      summary: '把 PDF 的每一页存成 JPG 图片，打包为 ZIP。',
      keywords: ['pdf转jpg在线', 'pdf转图片', 'pdf转jpeg', 'pdf转成图片免费', 'pdf每页转图片'],
    },
    'pdf-to-png': {
      name: 'PDF转PNG',
      summary: '把 PDF 的每一页存成清晰的 PNG 图片，打包为 ZIP。',
      keywords: ['pdf转png在线', 'pdf转图片', 'pdf截图', 'pdf转高清图片', 'pdf转png免费'],
    },
    'pdf-to-webp': {
      name: 'PDF转WebP',
      summary: '把 PDF 的每一页存成体积小的 WebP 图片，打包为 ZIP。',
      keywords: ['pdf转webp在线', 'pdf转图片', 'pdf转成webp', 'pdf转webp免费'],
    },
    'unlock-pdf': {
      name: 'PDF解锁',
      summary: '去掉 PDF 的密码，或解除打印和复制限制。',
      keywords: ['pdf解除密码', 'pdf去除密码', 'pdf解密', 'pdf解除限制', 'pdf破解密码'],
    },
    'protect-pdf': {
      name: 'PDF加密',
      summary: '用 AES-256 加密，给 PDF 设置打开密码。',
      keywords: ['pdf设置密码', 'pdf加密码', 'pdf加密在线', 'pdf密码保护', 'pdf上锁'],
    },
    'compress-pdf': {
      name: 'PDF压缩',
      summary: '缩小 PDF 体积：无损重新打包、强力压缩照片，或压到指定大小。',
      keywords: ['pdf压缩在线', 'pdf压缩免费', 'pdf文件变小', 'pdf减小体积', 'pdf瘦身', '压缩pdf大小'],
    },
    'compress-pdf-to-1mb': {
      name: 'PDF压缩到1MB',
      summary: '把 PDF 压到 1 MB 以内，适合表单和上传。',
      keywords: ['pdf压缩到1m以内', 'pdf压缩1mb', 'pdf小于1mb', 'pdf上传限制1m', 'pdf压缩到指定大小'],
    },
    'compress-pdf-to-200kb': {
      name: 'PDF压缩到200KB',
      summary: '把 PDF 压到 200 KB 以内，适合上传限制严格的场合。',
      keywords: ['pdf压缩到200k以内', 'pdf压缩200kb', 'pdf小于200kb', '报名pdf压缩', 'pdf压缩到指定大小'],
    },
    'pdf-to-text': {
      name: 'PDF转文字',
      summary: '逐页复制 PDF 里可选中的文字。',
      keywords: ['pdf提取文字', 'pdf转txt', 'pdf复制文字', 'pdf转文本', 'pdf文字提取在线'],
    },
    'sign-pdf': {
      name: 'PDF签名',
      summary: '手写或上传你的签名，放到 PDF 页面上。',
      keywords: ['pdf电子签名', 'pdf手写签名', 'pdf添加签名', 'pdf签字', '在线签名pdf'],
    },
    'edit-pdf-metadata': {
      name: 'PDF属性编辑',
      summary: '查看并修改 PDF 的标题、作者和主题。',
      keywords: ['pdf属性修改', 'pdf修改作者', 'pdf修改标题', 'pdf文档信息', 'pdf元数据编辑'],
    },
    'remove-pdf-metadata': {
      name: 'PDF清除元数据',
      summary: '分享 PDF 之前，清除作者、软件和日期信息。',
      keywords: ['pdf去除作者信息', 'pdf清除属性', 'pdf隐私清理', 'pdf匿名化', 'pdf删除元数据'],
    },
    'pdf-page-counter': {
      name: 'PDF页数统计',
      summary: '统计 PDF 的页数，并查看页面大小。',
      keywords: ['pdf有多少页', 'pdf页数查询', 'pdf页数统计', 'pdf页面尺寸', 'pdf信息查看'],
    },
    'pdf-to-word': {
      name: 'PDF转Word',
      summary: '把 PDF 转成可编辑的 Word 文档（文字和基本版式）。',
      keywords: ['pdf转word在线', 'pdf转docx', 'pdf转word免费', 'pdf转word可编辑', 'pdf转文档'],
    },
    'word-to-pdf': {
      name: 'Word转PDF',
      summary: '把 Word 文档转成 PDF。',
      keywords: ['word转pdf在线', 'docx转pdf', 'doc转pdf', 'word文档转pdf免费'],
    },
    'ocr-pdf': {
      name: 'PDF OCR',
      summary: '让扫描版 PDF 可以搜索和复制，在你的设备上识别 17 种语言。',
      keywords: [
        'pdf文字识别',
        '扫描件转可搜索pdf',
        '图片转文字',
        'pdf ocr在线',
        '扫描pdf转文字',
        'pdf识别文字',
      ],
    },
    'pdf-editor': {
      name: 'PDF编辑器',
      summary: '修改 PDF 里的文字，添加批注、签名，涂黑隐私内容，调整页面顺序。',
      keywords: ['pdf在线编辑', '编辑pdf文字', 'pdf批注', 'pdf高亮', 'pdf涂鸦', 'pdf添加文字'],
    },
    'crop-pdf': {
      name: 'PDF裁剪',
      summary: '裁掉 PDF 页面的边距。',
      keywords: ['pdf裁剪页边距', 'pdf裁边', 'pdf页面裁剪', 'pdf去白边', 'pdf剪切'],
    },
    'redact-pdf': {
      name: 'PDF涂黑',
      summary: '永久涂黑 PDF 中的隐私文字和区域。',
      keywords: ['pdf打码', 'pdf隐藏文字', 'pdf涂黑隐私', 'pdf脱敏', 'pdf删除文字'],
    },
    'compare-pdfs': {
      name: 'PDF对比',
      summary: '找出两个版本 PDF 之间文字和页面的差异。',
      keywords: ['pdf对比差异', '两个pdf比较', 'pdf文件比对', 'pdf版本对比', 'pdf差异'],
    },
    // image
    'image-converter': {
      name: '图片格式转换',
      summary: '在 JPG、PNG、WebP、AVIF、BMP 和 ICO 之间转换，不上传任何内容。',
      keywords: ['图片格式转换在线', '图片转换格式', '照片格式转换', '图片转jpg', '图片转png', '图片转webp'],
    },
    'heic-to-jpg': {
      name: 'HEIC转JPG',
      summary: '把 iPhone 的 HEIC 照片转成哪里都能打开的 JPG。',
      keywords: ['heic转jpg在线', '苹果照片转jpg', 'heic转jpeg', 'heic格式转换', 'heif转jpg'],
    },
    'heic-to-png': {
      name: 'HEIC转PNG',
      summary: '把 iPhone 的 HEIC 照片转成无损 PNG。',
      keywords: ['heic转png在线', '苹果照片转png', 'heif转png', 'heic转png免费'],
    },
    'png-to-jpg': {
      name: 'PNG转JPG',
      summary: '把 PNG 转成体积更小的 JPG，透明部分会填上背景色。',
      keywords: ['png转jpg在线', 'png转jpeg', 'png图片转jpg', 'png转jpg免费'],
    },
    'jpg-to-png': {
      name: 'JPG转PNG',
      summary: '把 JPG 照片转成无损 PNG。',
      keywords: ['jpg转png在线', 'jpeg转png', 'jpg图片转png', 'jpg转png免费'],
    },
    'webp-to-jpg': {
      name: 'WebP转JPG',
      summary: '把 WebP 图片转成所有应用都能打开的 JPG。',
      keywords: ['webp转jpg在线', 'webp转jpeg', 'webp图片转jpg', 'webp转jpg免费'],
    },
    'webp-to-png': {
      name: 'WebP转PNG',
      summary: '把 WebP 图片转成 PNG，并保留透明。',
      keywords: ['webp转png在线', 'webp图片转png', 'webp转png免费', 'webp转透明png'],
    },
    'png-to-webp': {
      name: 'PNG转WebP',
      summary: '把 PNG 转成 WebP，体积小很多，并保留透明。',
      keywords: ['png转webp在线', 'png图片转webp', 'png变小', 'png转webp免费'],
    },
    'jpg-to-webp': {
      name: 'JPG转WebP',
      summary: '把 JPG 照片转成体积更小的 WebP。',
      keywords: ['jpg转webp在线', 'jpeg转webp', 'jpg图片转webp', 'jpg转webp免费'],
    },
    'avif-to-jpg': {
      name: 'AVIF转JPG',
      summary: '把 AVIF 图片转成到处都能打开的 JPG。',
      keywords: ['avif转jpg在线', 'avif转jpeg', 'avif图片转jpg', 'avif转jpg免费'],
    },
    'avif-to-png': {
      name: 'AVIF转PNG',
      summary: '把 AVIF 图片转成 PNG。',
      keywords: ['avif转png在线', 'avif图片转png', 'avif转png免费'],
    },
    'jpg-to-avif': {
      name: 'JPG转AVIF',
      summary: '用 AVIF 压缩照片，它是体积最小的网页图片格式。',
      keywords: ['jpg转avif在线', 'png转avif', '图片转avif', 'avif压缩图片'],
    },
    'gif-to-png': {
      name: 'GIF转PNG',
      summary: '把 GIF 的第一帧存成 PNG。',
      keywords: ['gif转png在线', 'gif转jpg', 'gif截取帧', 'gif第一帧保存'],
    },
    'bmp-to-png': {
      name: 'BMP转PNG',
      summary: '把老旧的 BMP 图片转成小巧的 PNG。',
      keywords: ['bmp转png在线', 'bmp转jpg', '位图转png', 'bmp图片转换'],
    },
    'image-to-bmp': {
      name: '图片转BMP',
      summary: '把任何图片转成 24 位 BMP 文件。',
      keywords: ['png转bmp', 'jpg转bmp', '图片转bmp在线', '图片转位图'],
    },
    'image-to-ico': {
      name: '图片转ICO',
      summary: '用任意图片制作 Windows 或浏览器图标（ICO）。',
      keywords: ['png转ico', 'jpg转ico', 'ico图标制作', '图片转ico在线', '在线制作ico'],
    },
    'compress-image': {
      name: '图片压缩',
      summary: '压缩 JPG、PNG、WebP 和 AVIF，并显示压缩前后的大小。',
      keywords: ['图片压缩在线', '图片压缩免费', '照片压缩', '图片变小', '压缩图片大小', '图片瘦身'],
    },
    'batch-compress-images': {
      name: '批量压缩图片',
      summary: '一次压缩多张照片，再打包成 ZIP 下载。',
      keywords: ['批量图片压缩', '批量压缩照片', '多张图片压缩', '图片批量压缩在线', '批量缩小图片'],
    },
    'compress-jpg': {
      name: 'JPG压缩',
      summary: '用 MozJPEG 压缩 JPG 照片，保持清晰。',
      keywords: ['jpg压缩在线', 'jpeg压缩', 'jpg图片压缩', 'jpg变小', 'jpg压缩免费'],
    },
    'compress-png': {
      name: 'PNG压缩',
      summary: '无损 PNG 优化：文件更小，像素完全一致。',
      keywords: ['png压缩在线', 'png图片压缩', 'png变小', 'png无损压缩', 'png压缩免费'],
    },
    'compress-webp': {
      name: 'WebP压缩',
      summary: '压缩 WebP 图片并对比大小。',
      keywords: ['webp压缩在线', 'webp图片压缩', 'webp变小', 'webp压缩免费'],
    },
    'compress-image-to-100kb': {
      name: '图片压缩到100KB',
      summary: '把图片压到 100 KB 以内，并保持符合大小的最佳画质。',
      keywords: ['图片压缩到100k以内', '图片压缩100kb', '照片压缩到100kb', '图片小于100kb', '报名照片压缩'],
    },
    'compress-image-to-200kb': {
      name: '图片压缩到200KB',
      summary: '把图片压到 200 KB 以内，并保持符合大小的最佳画质。',
      keywords: ['图片压缩到200k以内', '图片压缩200kb', '照片压缩到200kb', '图片小于200kb', '证件照压缩'],
    },
    'resize-image': {
      name: '图片尺寸调整',
      summary: '按像素、百分比或预设调整照片大小，可单张或批量。',
      keywords: ['图片改尺寸', '修改图片大小', '图片缩放', '调整照片尺寸', '图片尺寸修改在线'],
    },
    'batch-resize-images': {
      name: '批量调整图片尺寸',
      summary: '一次把多张照片调整为同一尺寸，再打包成 ZIP 下载。',
      keywords: ['批量改图片尺寸', '批量缩放图片', '批量修改照片大小', '图片批量调整大小', '批量压缩尺寸'],
    },
    'watermark-image': {
      name: '图片加水印',
      summary: '给照片添加文字或标志，可放在角落或平铺，可调透明度。',
      keywords: ['图片添加水印', '照片加水印在线', '图片加文字', '图片加logo', '批量加水印', '图片盖章'],
    },
    'social-image-resizer': {
      name: '社交媒体图片尺寸',
      summary: '一键调整为 Instagram、快拍、YouTube、X 和 LinkedIn 的尺寸。',
      keywords: ['社交媒体图片尺寸', '封面图尺寸调整', '朋友圈图片尺寸', '视频封面尺寸', '分享图尺寸'],
    },
    'crop-image': {
      name: '图片裁剪',
      summary: '把图片裁成任意区域或 1:1、4:5、16:9 等比例。',
      keywords: ['图片裁剪在线', '照片裁剪', '图片按比例裁剪', '裁剪图片尺寸', '图片剪切'],
    },
    'passport-photo-maker': {
      name: '证件照制作',
      summary: '把照片裁成护照和签证尺寸，可直接打印。',
      keywords: ['证件照在线制作', '证件照尺寸', '护照照片', '签证照片', '一寸照二寸照'],
    },
    'rotate-image': {
      name: '图片旋转',
      summary: '把图片旋转 90 度或任意角度。',
      keywords: ['图片旋转在线', '照片旋转', '图片转正', '图片翻转角度', '图片横竖转换'],
    },
    'flip-image': {
      name: '图片翻转',
      summary: '把图片水平或垂直镜像翻转。',
      keywords: ['图片镜像', '图片水平翻转', '图片垂直翻转', '照片镜像翻转', '图片左右翻转'],
    },
    'exif-remover': {
      name: 'EXIF清除',
      summary: '不重新保存，直接清除照片里的位置、相机等隐藏信息。',
      keywords: [
        '清除照片exif',
        '删除照片位置信息',
        '照片去除gps',
        '图片元数据清除',
        '照片隐私清理',
        '去除照片拍摄信息',
      ],
    },
    'exif-viewer': {
      name: 'EXIF查看',
      summary: '查看照片里隐藏的相机、日期、参数和 GPS 位置。',
      keywords: ['照片exif查看', '图片信息查看', '照片拍摄参数', '照片gps位置查询', '照片在哪拍的'],
    },
    'svg-to-png': {
      name: 'SVG转PNG',
      summary: '把 SVG 转成任意尺寸的 PNG，并保留透明。',
      keywords: ['svg转png在线', 'svg转图片', 'svg转位图', 'svg转png免费', 'svg格式转换'],
    },
    'svg-to-jpg': {
      name: 'SVG转JPG',
      summary: '把 SVG 转成任意尺寸的 JPG。',
      keywords: ['svg转jpg在线', 'svg转jpeg', 'svg转图片', 'svg转jpg免费'],
    },
    'favicon-generator': {
      name: '网站图标生成',
      summary: '用一张图片生成完整的网站图标：ICO、PNG、清单文件和 HTML 代码。',
      keywords: [
        'favicon制作',
        'favicon在线生成',
        '网站图标制作',
        '图片转favicon',
        'favicon.ico生成',
        '苹果触摸图标',
      ],
    },
    'remove-background': {
      name: '抠图去背景',
      summary: '用设备端 AI 去除照片背景，可得到透明 PNG、换底色或虚化背景。',
      keywords: ['在线抠图', '图片去背景', '一键抠图', '透明背景', '换背景', '证件照换底色'],
    },
    'image-to-text': {
      name: '图片转文字 (OCR)',
      summary: '识别照片和截图里的文字并复制，支持 17 种语言，在你的设备上完成。',
      keywords: ['图片文字识别', '图片提取文字', '截图转文字', '图片ocr', '照片转文字', '手写识别'],
    },
    'image-upscaler': {
      name: '图片放大',
      summary: '用设备端 AI 把图片放大 2 倍或 4 倍。',
      keywords: [
        '图片无损放大',
        'ai图片放大',
        '图片变清晰',
        '照片高清修复',
        '图片放大在线',
        '提高图片分辨率',
      ],
    },
    // media
    'speech-to-text': {
      name: '语音转文字',
      summary: '把课程、语音备忘和视频转成带时间戳的文字，在你的设备上运行。',
      keywords: ['音频转文字', '语音转文字', '视频转文字', '课堂录音转文字', '字幕生成'],
    },
    'video-converter': {
      name: '视频格式转换',
      summary: '在浏览器里把视频转成 MP4、WebM、MOV 或 MKV，不上传任何内容。',
      keywords: [
        '视频格式转换在线',
        '视频转换器',
        '视频转mp4',
        '视频格式转换免费',
        '转换视频格式',
        '视频转码',
      ],
    },
    'mov-to-mp4': {
      name: 'MOV转MP4',
      summary: '把 iPhone 和 QuickTime 的 MOV 视频转成到处都能播放的 MP4。',
      keywords: ['mov转mp4在线', '苹果视频转mp4', 'quicktime转mp4', 'mov转mp4免费', 'iphone视频转换'],
    },
    'mp4-to-webm': {
      name: 'MP4转WebM',
      summary: '把 MP4 转成 WebM，一种专为网站设计的小体积视频格式。',
      keywords: ['mp4转webm在线', 'webm转换器', 'mp4转webm免费', '视频转webm'],
    },
    'webm-to-mp4': {
      name: 'WebM转MP4',
      summary: '把 WebM 视频和录屏转成任何播放器都能播的 MP4。',
      keywords: ['webm转mp4在线', 'webm转换mp4', 'webm视频转mp4', 'webm转mp4免费'],
    },
    'mkv-to-mp4': {
      name: 'MKV转MP4',
      summary: '把 MKV 视频转成 MP4，手机和电视都能播放。',
      keywords: ['mkv转mp4在线', 'mkv转换mp4', 'mkv视频转mp4', 'mkv转mp4免费'],
    },
    'mute-video': {
      name: '视频静音',
      summary: '去掉视频里的声音，画面保持不变。',
      keywords: ['视频去声音', '视频消音', '去除视频原声', '视频去掉音频', '视频静音在线'],
    },
    'extract-audio': {
      name: '视频提取音频',
      summary: '把视频里的声音保存为 M4A、WAV 或 OGG。',
      keywords: ['视频提取音频', '视频转音频', 'mp4转mp3', '提取视频声音', '视频转音乐', '视频抽取音频'],
    },
    'mp4-to-wav': {
      name: 'MP4转WAV',
      summary: '把 MP4 视频的声音保存为无压缩的 WAV 文件。',
      keywords: ['mp4转wav在线', '视频转wav', '提取wav', 'mov转wav'],
    },
    'audio-converter': {
      name: '音频格式转换',
      summary: '在 M4A、WAV、OGG 和 WebM 音频之间转换。',
      keywords: ['音频格式转换在线', '音频转换器', '音频转换格式', 'wav转换', '声音格式转换'],
    },
    'm4a-to-wav': {
      name: 'M4A转WAV',
      summary: '把 M4A 和 AAC 音频转成可用于剪辑的 WAV。',
      keywords: ['m4a转wav在线', 'aac转wav', 'm4a转换wav', 'm4a转wav免费'],
    },
    'wav-to-m4a': {
      name: 'WAV转M4A',
      summary: '把 WAV 录音压缩成小体积的 M4A 文件。',
      keywords: ['wav转m4a在线', 'wav压缩', 'wav转aac', 'wav转m4a免费'],
    },
    'rotate-video': {
      name: '视频旋转',
      summary: '在浏览器里把视频旋转 90、180 或 270 度，或翻转画面。',
      keywords: ['视频旋转在线', '视频翻转', '横屏视频转竖屏', '视频方向调整', '视频镜像', '视频旋转90度'],
    },
    'crop-video': {
      name: '视频裁剪',
      summary: '把视频裁成方形、竖版 9:16、16:9 或 4:5，用于社交平台发布。',
      keywords: [
        '视频画面裁剪',
        '视频裁剪在线',
        '视频裁成正方形',
        '竖屏视频裁剪',
        '视频比例裁剪',
        '视频9比16',
      ],
    },
    'resize-video': {
      name: '视频尺寸调整',
      summary: '把视频缩小到 1080p、720p 或 480p，让文件更小。',
      keywords: ['视频分辨率修改', '视频改尺寸', '视频缩小', '视频降分辨率', '视频720p', '视频1080p'],
    },
    'change-video-speed': {
      name: '视频变速',
      summary: '把视频加速或放慢，从半速到 4 倍速。',
      keywords: ['视频加速', '视频慢放', '视频倍速调整', '视频变速在线', '视频快放', '慢动作视频'],
    },
    'normalize-audio': {
      name: '音频标准化',
      summary: '统一声音或视频的响度，让峰值刚好低于满刻度。',
      keywords: ['音频标准化在线', '音频增大音量', '响度标准化', '音量均衡', '声音峰值标准化'],
    },
    'change-audio-volume': {
      name: '音量调节',
      summary: '把声音或视频调大或调小，范围从静音到 300%。',
      keywords: ['视频音量调大', '音频音量调整', '声音放大', '音量增大', '视频调小音量', '音量增强'],
    },
    'stereo-to-mono': {
      name: '立体声转单声道',
      summary: '把立体声混合成单声道。',
      keywords: ['立体声转单声道在线', '双声道转单声道', '单声道音频', '声道合并'],
    },
    'compress-video': {
      name: '视频压缩',
      summary: '在浏览器里用质量预设把视频压小很多。',
      keywords: ['视频压缩在线', '视频压缩免费', '视频变小', '压缩视频大小', '视频瘦身', '视频体积压缩'],
    },
    'compress-video-to-size': {
      name: '视频压缩到指定大小',
      summary: '选一个文件大小，比如 25 MB，我们就把视频压到这个大小以内。',
      keywords: [
        '视频压缩到指定大小',
        '视频压缩到多少兆',
        '视频压缩到固定大小',
        '视频限制大小压缩',
        '视频压缩到mb',
      ],
    },
    'compress-video-to-10mb': {
      name: '视频压缩到10MB',
      summary: '把视频压到 10 MB 以内，方便在聊天和论坛发送。',
      keywords: ['视频压缩到10m以内', '视频压缩10mb', '视频小于10mb', '视频压缩到10兆', '发送视频压缩'],
    },
    'compress-video-to-25mb': {
      name: '视频压缩到25MB',
      summary: '把视频压到 25 MB 以内，可以作为邮件附件发送。',
      keywords: ['视频压缩到25m以内', '视频压缩25mb', '邮件视频压缩', '视频小于25mb', '视频压缩到25兆'],
    },
    'trim-video': {
      name: '视频剪切',
      summary: '剪掉视频的开头和结尾，尽可能不损失画质。',
      keywords: ['视频剪切在线', '视频裁剪时长', '视频截取片段', '视频剪辑', '视频掐头去尾', '视频分割'],
    },
    'video-to-gif': {
      name: '视频转GIF',
      summary: '把一段视频转成 GIF 动图，可选起点、时长、速度和尺寸。',
      keywords: ['视频转gif在线', 'gif制作', '视频转动图', '制作gif动图', '视频生成gif'],
    },
    'mp4-to-gif': {
      name: 'MP4转GIF',
      summary: '在浏览器里把 MP4 视频转成 GIF 动图。',
      keywords: ['mp4转gif在线', 'mp4转动图', 'mp4制作gif', 'mp4转gif免费'],
    },
    'mov-to-gif': {
      name: 'MOV转GIF',
      summary: '把 iPhone 的 MOV 短片转成 GIF 动图。',
      keywords: ['mov转gif在线', '苹果视频转gif', 'mov转动图', 'mov转gif免费'],
    },
    'webm-to-gif': {
      name: 'WebM转GIF',
      summary: '把 WebM 视频或录屏转成 GIF 动图。',
      keywords: ['webm转gif在线', 'webm转动图', 'webm转gif免费', '录屏转gif'],
    },
    'video-to-images': {
      name: '视频转图片',
      summary: '把视频帧存成 PNG、JPG 或 WebP：单张、多张，或每隔几秒一张。',
      keywords: ['视频截图', '视频提取帧', '视频转jpg', '视频逐帧截图', '视频抽帧', '视频转png'],
    },
    'audio-trimmer': {
      name: '音频剪切',
      summary: '在波形上剪切声音，并添加淡入淡出。不上传任何内容。',
      keywords: ['音频剪切在线', '音乐剪切', 'mp3剪切', '剪切音频', '铃声制作', '音频裁剪'],
    },
    'audio-fade': {
      name: '音频淡入淡出',
      summary: '给声音的开头加淡入，结尾加淡出，波形图帮你定位。',
      keywords: ['音频淡出', '音乐淡入淡出', '音频渐弱', '声音渐入渐出', '音频淡入'],
    },
    'voice-recorder': {
      name: '在线录音',
      summary: '用麦克风录下你的声音并下载。不上传任何内容。',
      keywords: ['在线录音机', '网页录音', '录音在线', '麦克风录音', '手机录音转文件', '语音录制'],
    },
    'screen-recorder': {
      name: '在线录屏',
      summary: '录制屏幕、窗口或标签页，可选择是否带声音。',
      keywords: ['在线录屏', '网页录屏', '屏幕录制', '电脑录屏', '录制浏览器标签页', '屏幕录像'],
    },
    'webcam-recorder': {
      name: '摄像头录像',
      summary: '用摄像头和麦克风录制视频并下载。',
      keywords: ['在线摄像头录像', '网页录像', '摄像头录制', '在线录视频', '电脑摄像头录像'],
    },
    // convert
    'zip-files': {
      name: 'ZIP压缩',
      summary: '在浏览器里把文件和文件夹打包成 ZIP。',
      keywords: ['zip压缩在线', '文件打包压缩', '在线压缩文件', '文件夹压缩', '制作zip', '压缩包制作'],
    },
    'unzip-files': {
      name: 'ZIP解压',
      summary: '打开 ZIP，浏览里面的内容，只保存你需要的文件。',
      keywords: ['zip解压在线', '在线解压', '解压zip文件', '压缩包解压', 'zip查看', '打开zip'],
    },
    'gzip-compress': {
      name: 'Gzip压缩',
      summary: '用浏览器自带的 gzip 把任意文件压缩成 .gz。',
      keywords: ['gzip在线压缩', 'gz压缩', '生成gz文件', '文件转gz'],
    },
    'gunzip-file': {
      name: 'Gzip解压（.gz）',
      summary: '在浏览器里解开 .gz 文件。',
      keywords: ['gz解压在线', '打开gz文件', 'gunzip', 'gz转文件'],
    },
    // writing
    'word-counter': {
      name: '字数统计',
      summary: '边输入边统计字数、字符、句子和阅读时间。',
      keywords: ['字数统计在线', '字数统计工具', '在线数字数', '文章字数统计', '统计字数', '段落统计'],
    },
    'character-counter': {
      name: '字符统计',
      summary: '统计含空格和不含空格的字符数，并检查各平台的字数限制。',
      keywords: ['字符数统计', '字符计数器', '在线字符统计', '微博字数限制', '短信字数统计', '标题字数检测'],
    },
    'readability-score': {
      name: '可读性评分',
      summary: '为你的文字给出弗莱施易读性、年级水平和被动语态提示。',
      keywords: [
        '文章可读性检测',
        '弗莱施易读性',
        '英文可读性',
        '阅读难度分析',
        '英语文章难度',
        '文本难度评估',
      ],
    },
    'keyword-density-checker': {
      name: '关键词密度检测',
      summary: '查看文字中重复最多的词和短语，以及出现次数。',
      keywords: ['关键词密度查询', '关键词统计', '词频统计', '文章词频分析', 'seo关键词密度', '高频词统计'],
    },
    'reading-time-calculator': {
      name: '阅读时长计算',
      summary: '计算你的文字默读和朗读各需要多长时间。',
      keywords: ['阅读时间计算', '朗读时间计算', '演讲时长计算', '稿子多长时间', '演讲稿时长'],
    },
    'case-converter': {
      name: '大小写转换',
      summary: '大写、小写、标题式、句首式、驼峰、下划线等一站搞定。',
      keywords: ['英文大小写转换', '字母大小写转换', '在线大小写转换', '英文首字母大写', '大小写互转'],
    },
    'uppercase-converter': {
      name: '转大写',
      summary: '把任意文字转成全部大写字母。',
      keywords: ['英文转大写', '小写转大写', '字母转大写在线', '全部大写'],
    },
    'lowercase-converter': {
      name: '转小写',
      summary: '把任意文字转成全部小写字母。',
      keywords: ['英文转小写', '大写转小写', '字母转小写在线', '全部小写'],
    },
    'title-case-converter': {
      name: '标题式大小写',
      summary: '按格式规范，把标题写成每个词首字母大写。',
      keywords: ['英文标题大写', '标题首字母大写', '英文标题格式', '标题大小写转换', '英文单词首字母大写'],
    },
    'sentence-case-converter': {
      name: '句首大写转换',
      summary: '修正文字，只让每句话的第一个词首字母大写。',
      keywords: ['英文句首大写', '大写锁定修正', '句子首字母大写', '英文句子格式'],
    },
    'camel-case-converter': {
      name: '驼峰命名转换',
      summary: '把单词或标识符转成驼峰命名 camelCase。',
      keywords: ['驼峰命名转换', '小驼峰转换', '大驼峰转换', '变量命名转换', 'camelcase在线'],
    },
    'snake-case-converter': {
      name: '下划线命名转换',
      summary: '把单词或标识符转成 snake_case 或 CONSTANT_CASE。',
      keywords: ['下划线命名转换', '蛇形命名转换', '常量命名转换', '变量名转下划线', 'snake_case在线'],
    },
    'kebab-case-converter': {
      name: '短横线命名转换',
      summary: '把单词或标识符转成 kebab-case。',
      keywords: ['短横线命名转换', '连字符命名', '烤串命名转换', 'kebab-case在线'],
    },
    'text-diff-checker': {
      name: '文本对比',
      summary: '并排对比两段文字，找出每一行新增和删除的内容。',
      keywords: ['文本对比在线', '文字比对', '文本差异对比', '两段文字对比', '文档对比', '找不同'],
    },
    'lorem-ipsum-generator': {
      name: '占位文本生成',
      summary: '一键生成占位用的段落、句子、单词或列表。',
      keywords: ['lorem ipsum生成', '乱数假文', '占位文字生成', '随机文本生成', '假文生成器'],
    },
    'markdown-editor': {
      name: 'Markdown编辑器',
      summary: '边写 Markdown 边实时预览，可复制或下载干净的 HTML。',
      keywords: ['markdown在线编辑', 'markdown预览', 'md编辑器', 'markdown在线预览', '在线markdown'],
    },
    'markdown-to-html': {
      name: 'Markdown转HTML',
      summary: '把 Markdown 转成安全、干净、可随处粘贴的 HTML。',
      keywords: ['markdown转html在线', 'md转html', 'markdown转换', 'markdown生成html'],
    },
    'markdown-toc-generator': {
      name: 'Markdown目录生成',
      summary: '根据 Markdown 标题生成带链接的目录。',
      keywords: ['markdown目录生成', 'md目录', 'readme目录生成', 'markdown生成toc', '文档目录生成'],
    },
    'citation-generator': {
      name: '参考文献生成',
      summary: '按 APA、MLA、芝加哥或哈佛格式引用图书、网站、文章或视频。',
      keywords: [
        '参考文献生成器',
        '引用格式生成',
        '参考文献格式',
        '文献引用生成',
        '论文引用格式',
        '在线生成参考文献',
      ],
    },
    'apa-citation-generator': {
      name: 'APA引用生成',
      summary: '生成 APA 第 7 版的参考文献和文内引用。',
      keywords: ['apa格式生成', 'apa第七版', 'apa参考文献', 'apa引用格式', 'apa在线生成'],
    },
    'mla-citation-generator': {
      name: 'MLA引用生成',
      summary: '生成 MLA 第 9 版的引用条目和文内引用。',
      keywords: ['mla格式生成', 'mla第九版', 'mla参考文献', 'mla引用格式', 'mla在线生成'],
    },
    'chicago-citation-generator': {
      name: '芝加哥引用生成',
      summary: '生成芝加哥第 17 版的参考书目和注释。',
      keywords: ['芝加哥格式引用', '芝加哥引用格式', '芝加哥注释', '芝加哥参考文献', 'chicago格式'],
    },
    'harvard-referencing-generator': {
      name: '哈佛引用生成',
      summary: '生成哈佛格式的参考文献和文内引用。',
      keywords: ['哈佛引用格式', '哈佛参考文献生成', '哈佛格式在线', 'harvard引用', '哈佛referencing'],
    },
    'bibliography-manager': {
      name: '文献管理',
      summary: '把引用保存在你的设备上，排序，并导出 BibTeX 或 RIS。',
      keywords: ['文献管理工具', '参考文献管理', 'bibtex导出', 'ris导出', '文献列表整理', '导入zotero'],
    },
    'remove-duplicate-lines': {
      name: '删除重复行',
      summary: '删除列表中重复的行，每行只保留第一个。',
      keywords: ['文本去重', '在线去重', '删除重复行', '去除重复内容', '列表去重', '重复行删除'],
    },
    'sort-lines': {
      name: '行排序',
      summary: '按字母、数字或长度，升序或降序排列文本行。',
      keywords: ['文本排序', '在线排序', '按行排序', '文字排序', '列表排序', '按字母排序'],
    },
    'shuffle-lines': {
      name: '行随机打乱',
      summary: '把列表中的行打乱成随机顺序。',
      keywords: ['随机打乱顺序', '文本随机排序', '列表随机排列', '乱序工具', '行随机排序'],
    },
    'reverse-lines': {
      name: '行倒序',
      summary: '把列表倒过来，最后一行排到最前面。',
      keywords: ['文本倒序', '行倒序排列', '列表倒序', '文字顺序反转', '倒序排列'],
    },
    'remove-empty-lines': {
      name: '删除空行',
      summary: '删除任意文字中的空白行。',
      keywords: ['在线删除空行', '去除空行', '删除空白行', '文本去空行', '批量删除空行'],
    },
    'add-line-numbers': {
      name: '添加行号',
      summary: '在每一行文字前面加上编号。',
      keywords: ['文本加行号', '在线添加行号', '给文字编号', '文本编号', '行号添加'],
    },
    'find-and-replace': {
      name: '查找替换',
      summary: '批量替换文字，可选用正则表达式。',
      keywords: ['在线查找替换', '文本批量替换', '正则替换', '批量替换文字', '文字替换工具'],
    },
    'text-cleaner': {
      name: '文本清理',
      summary: '删除多余空格和空行、去掉 HTML 标签、修正弯引号。',
      keywords: [
        '文本清理在线',
        '去除多余空格',
        '去除html标签',
        '文本格式清理',
        '清除空白字符',
        '文字格式整理',
      ],
    },
    'email-extractor': {
      name: '邮箱提取',
      summary: '从任意文字中提取所有邮箱地址。',
      keywords: ['提取邮箱地址', '邮箱提取工具', '从文本提取邮箱', '批量提取邮箱', '邮箱抓取'],
    },
    'url-extractor': {
      name: '链接提取',
      summary: '从任意文字中提取所有链接。',
      keywords: ['提取网址', '提取链接', 'url提取工具', '从文本提取网址', '批量提取链接'],
    },
    'number-extractor': {
      name: '数字提取',
      summary: '从任意文字中提取所有数字。',
      keywords: ['提取数字', '文本提取数字', '从文字中提取数字', '数字提取工具', '批量提取数字'],
    },
    'hashtag-extractor': {
      name: '话题标签提取',
      summary: '从任意文字中提取所有话题标签。',
      keywords: ['提取话题标签', '提取hashtag', '标签提取工具', '提取井号标签', '话题提取'],
    },
    'phone-number-extractor': {
      name: '手机号提取',
      summary: '从任意文字中提取所有电话号码。',
      keywords: ['提取手机号', '提取电话号码', '手机号提取工具', '从文本提取号码', '批量提取手机号'],
    },
    'fancy-text-generator': {
      name: '花式字体生成',
      summary: '用粗体、手写体、气泡字等 Unicode 字体美化文字，适合个人简介。',
      keywords: ['花式字体生成器', '特殊字体生成', '个性字体', 'ins字体', '花体字生成', '艺术字生成'],
    },
    'bold-text-generator': {
      name: '粗体文字生成',
      summary: '生成可粘贴到任何简介或帖子里的粗体文字。',
      keywords: ['粗体字生成', '加粗文字生成', 'unicode粗体', '粗体字符', 'ins粗体字'],
    },
    'upside-down-text': {
      name: '倒置文字',
      summary: '用 Unicode 字符把文字上下颠倒。',
      keywords: ['文字倒过来', '倒置文字生成', '文字上下颠倒', '颠倒字生成', '翻转文字'],
    },
    'strikethrough-text-generator': {
      name: '删除线文字生成',
      summary: '给文字加上随处可用的删除线。',
      keywords: ['删除线文字', '文字加删除线', '划线文字生成', '删除线生成器', '删除线符号'],
    },
    'slug-generator': {
      name: 'Slug生成',
      summary: '把标题转成干净的网址 slug。',
      keywords: ['slug生成器', 'url别名生成', '网址别名', '文章链接生成', '链接slug'],
    },
    'number-to-words': {
      name: '数字转英文',
      summary: '把任意数字写成英文单词，也支持序数。',
      keywords: ['数字转英文单词', '数字英文读法', '数字转英文在线', '英文数字拼写', '数字转文字'],
    },
    'amount-in-words': {
      name: '金额转大写',
      summary: '把金额写成文字，用于支票和发票。',
      keywords: [
        '金额转大写',
        '人民币大写转换',
        '金额大写在线',
        '数字转大写金额',
        '英文金额大写',
        '支票金额',
      ],
    },
    'text-summarizer': {
      name: '文章摘要',
      summary: '从长文中挑出关键句，离线完成，不使用 AI。',
      keywords: ['文章摘要生成', '文本摘要在线', '自动摘要', '长文总结', '文章提炼', '摘要提取'],
    },
    'spell-checker': {
      name: '拼写和语法检查',
      summary: '找出拼写错误和简单的语法失误，文字不会发送到任何地方。',
      keywords: ['英文拼写检查', '英语语法检查', '在线校对', '拼写检查在线', '英文纠错', '作文检查'],
    },
    'text-to-handwriting': {
      name: '文字转手写',
      summary: '把打出来的文字变成手写笔记页，并保存为 PDF。',
      keywords: ['文字转手写在线', '手写字体生成', '作业手写生成', '打字转手写', '手写笔记生成', '电子手写'],
    },
    // study
    'gpa-calculator': {
      name: 'GPA计算器',
      summary: '按学分计算本学期 GPA，支持 4.0、5.0 和英国评分制。',
      keywords: ['绩点计算器', 'gpa计算', '平均绩点计算', '学期绩点计算', '大学gpa计算', '在线计算绩点'],
    },
    'grade-calculator': {
      name: '成绩计算器',
      summary: '根据加权的作业、测验和考试，算出课程总成绩。',
      keywords: ['加权成绩计算', '课程成绩计算', '加权平均分计算', '平时成绩计算', '总评成绩计算'],
    },
    'final-grade-calculator': {
      name: '期末成绩计算器',
      summary: '算出期末考试要考多少分，才能达到你的目标成绩。',
      keywords: ['期末考试需要多少分', '期末成绩计算', '期末目标分数', '总评成绩反推', '考多少分及格'],
    },
    'cumulative-gpa-calculator': {
      name: '累计GPA计算器',
      summary: '把之前的 GPA 和本学期合并，得出新的累计 GPA。',
      keywords: ['累计绩点计算', '总绩点计算', '总gpa计算', 'cgpa计算', '整体绩点计算'],
    },
    'weighted-gpa-calculator': {
      name: '加权GPA计算器',
      summary: '按 5.0 制计入荣誉课程和 AP 课程。',
      keywords: ['加权绩点计算', 'ap课程gpa', '荣誉课程gpa', '5.0制gpa', 'ap加权gpa'],
    },
    'percentage-to-gpa-converter': {
      name: '百分制转GPA',
      summary: '把百分制分数转成等级成绩和 4.0 制绩点。',
      keywords: ['百分制转绩点', '分数转gpa', '百分制转4.0', '成绩换算gpa', '分数换算绩点'],
    },
    'cgpa-to-percentage-calculator': {
      name: 'CGPA转百分制',
      summary: '把 10 分制 CGPA 转成百分制，也可以反向换算。',
      keywords: ['cgpa转百分制', '绩点转百分制', '百分制转cgpa', '10分制绩点换算', '绩点换算分数'],
    },
    flashcards: {
      name: '记忆卡片',
      summary: '制作卡组，用间隔重复来学习。卡片留在你的设备上。',
      keywords: ['间隔重复', 'anki替代', '单词卡片', '背单词卡片', '记忆卡', '在线闪卡'],
    },
    'words-to-pages-calculator': {
      name: '字数转页数',
      summary: '按字体和行距，算出一定字数能排满几页。',
      keywords: ['字数换算页数', '1000字几页', '论文页数计算', '字数页数换算', '作业字数页数'],
    },
    'typing-speed-test': {
      name: '打字速度测试',
      summary: '测一测你的打字速度（每分钟字数）和准确率。',
      keywords: ['打字测试', '打字速度测试在线', '打字练习', '打字速度测试英文', '测打字速度'],
    },
    'resume-builder': {
      name: '简历制作',
      summary: '用模板制作简历，实时预览，并保存为 PDF。',
      keywords: ['简历制作在线', '简历模板', '在线做简历', '免费简历生成', '个人简历制作', '简历生成器'],
    },
    'latex-editor': {
      name: 'LaTeX 编辑器',
      summary: '编写 LaTeX，直接在浏览器生成真正的 PDF，无需上传文件。',
      keywords: ['latex 在线', 'overleaf 替代', 'latex 编译', 'latex 编辑器', 'xelatex', '论文模板'],
    },
    'latex-equation-editor': {
      name: 'LaTeX公式编辑器',
      summary: '边写公式边实时预览，可导出 PNG 或 SVG。',
      keywords: ['latex公式在线', '公式编辑器', '数学公式编辑', 'latex在线预览', 'katex公式', '公式转图片'],
    },
    'class-timetable-maker': {
      name: '课程表制作',
      summary: '排好你的每周课程安排，并导出为图片或 PDF。',
      keywords: ['课程表制作', '在线课程表', '课表生成', '做课程表', '课程表模板', '每周课表'],
    },
    'assignment-tracker': {
      name: '作业和截止日期管理',
      summary: '在你自己的设备上记录任务和截止日期。',
      keywords: ['作业管理', '作业提醒', '学习计划表', '截止日期提醒', '待办作业记录'],
    },
    'cover-letter-builder': {
      name: '求职信制作',
      summary: '套用模板填写内容，把求职信保存为 PDF。',
      keywords: ['求职信模板', '求职信生成', '求职信在线制作', '自荐信', '英文求职信'],
    },
    'chemical-equation-balancer': {
      name: '化学方程式配平',
      summary: '配平化学方程式并计算摩尔质量。',
      keywords: ['化学方程式配平', '配平化学方程式在线', '摩尔质量计算', '方程式配平器', '化学计量'],
    },
    'periodic-table': {
      name: '元素周期表',
      summary: '交互式元素周期表，包含学生常查的元素信息。',
      keywords: ['元素周期表在线', '周期表查询', '原子质量查询', '化学元素表', '元素周期表高清'],
    },
    // calc
    'unit-converter': {
      name: '单位换算',
      summary: '换算长度、重量、温度、面积、体积、速度、数据大小等。',
      keywords: ['单位换算器', '单位转换', '公制英制换算', '在线单位换算', '度量衡换算'],
    },
    'length-converter': {
      name: '长度换算',
      summary: '在米、英尺、英寸、英里、公里等之间换算。',
      keywords: ['长度单位换算', '公里转英里', '英尺转米', '厘米转英寸', '米转英尺', '距离换算'],
    },
    'weight-converter': {
      name: '重量换算',
      summary: '在千克、磅、盎司、英石和吨之间换算。',
      keywords: ['重量单位换算', '公斤转磅', '磅转公斤', '质量单位换算', '斤公斤换算', '克转盎司'],
    },
    'temperature-converter': {
      name: '温度换算',
      summary: '在摄氏度、华氏度、开尔文和兰金度之间换算。',
      keywords: ['摄氏度转华氏度', '华氏度转摄氏度', '温度单位换算', '开尔文转摄氏度', '温度转换'],
    },
    'area-converter': {
      name: '面积换算',
      summary: '在平方米、英亩、公顷和平方英尺之间换算。',
      keywords: ['面积单位换算', '平方米转平方英尺', '亩转平方米', '公顷转亩', '平方米换算'],
    },
    'volume-converter': {
      name: '体积换算',
      summary: '在升、加仑、杯、毫升等之间换算。',
      keywords: ['体积单位换算', '升转毫升', '加仑转升', '杯转毫升', '容积换算', '烹饪单位换算'],
    },
    'speed-converter': {
      name: '速度换算',
      summary: '在 km/h、mph、m/s、节和马赫之间换算。',
      keywords: ['速度单位换算', '公里每小时转英里', '米每秒转公里每小时', '时速换算', '节转公里'],
    },
    'data-size-converter': {
      name: '数据大小换算',
      summary: '在比特、字节、KB、MB、GB、TB 以及二进制的 KiB、MiB、GiB 之间换算。',
      keywords: ['mb转gb', 'gb转mb', '文件大小换算', '存储单位换算', '流量单位换算', '字节换算'],
    },
    'pressure-converter': {
      name: '压强换算',
      summary: '在帕斯卡、巴、psi、标准大气压和 mmHg 之间换算。',
      keywords: ['压强单位换算', '压力单位换算', 'psi转bar', '帕转千帕', '大气压换算'],
    },
    'energy-converter': {
      name: '能量换算',
      summary: '在焦耳、卡路里、千瓦时和 BTU 之间换算。',
      keywords: ['能量单位换算', '卡路里转焦耳', '千瓦时转焦耳', '大卡千焦换算', '热量换算'],
    },
    'time-converter': {
      name: '时间单位换算',
      summary: '在秒、分钟、小时、天、周和年之间换算。',
      keywords: ['时间单位换算', '小时转分钟', '天转小时', '秒转分钟', '时间换算器'],
    },
    'angle-converter': {
      name: '角度换算',
      summary: '在度、弧度、百分度和圈之间换算。',
      keywords: ['角度弧度转换', '度转弧度', '弧度转度', '角度单位换算', '角度换算在线'],
    },
    'power-converter': {
      name: '功率换算',
      summary: '在瓦、千瓦和马力之间换算。',
      keywords: ['功率单位换算', '马力转千瓦', '千瓦转马力', '瓦转千瓦', '功率换算'],
    },
    'scientific-calculator': {
      name: '科学计算器',
      summary: '三角函数、对数、幂运算和记忆功能，可以直接用键盘输入。',
      keywords: [
        '在线科学计算器',
        '函数计算器',
        '三角函数计算',
        '科学计算器在线',
        '数学计算器',
        '工程计算器',
      ],
    },
    'graphing-calculator': {
      name: '函数图像计算器',
      summary: '绘制函数图像，添加滑块，并从图上读取数值。',
      keywords: ['函数图像绘制', '在线画函数图像', '函数绘图', '方程图像', '函数作图', '类似desmos'],
    },
    'percentage-calculator': {
      name: '百分比计算器',
      summary: 'X 的 Y%、占百分之几、百分比变化等，一页搞定。',
      keywords: ['百分比计算', '百分数计算器', '百分比怎么算', '求百分比', '百分之几计算'],
    },
    'percentage-change-calculator': {
      name: '百分比变化计算器',
      summary: '算出从一个数到另一个数的增长或下降百分比。',
      keywords: ['增长率计算', '涨幅计算', '变化率计算', '增长百分比', '下降百分比计算'],
    },
    'percentage-increase-calculator': {
      name: '百分比增加计算器',
      summary: '给一个数加上一定百分比。',
      keywords: ['增加百分比计算', '加百分之几', '涨价计算', '增加百分比在线', '上浮百分比计算'],
    },
    'percentage-decrease-calculator': {
      name: '百分比减少计算器',
      summary: '从一个数里减去一定百分比。',
      keywords: ['减少百分比计算', '减百分之几', '降价计算', '下调百分比计算', '减去百分比'],
    },
    'percentage-difference-calculator': {
      name: '百分比差异计算器',
      summary: '以百分比算出两个数相差多少。',
      keywords: ['百分比差异计算', '相差百分比', '两个数相差百分之几', '相对差异计算', '差异率计算'],
    },
    'age-calculator': {
      name: '年龄计算器',
      summary: '算出你精确到年、月、日的年龄，以及下一个生日。',
      keywords: ['年龄计算', '周岁计算', '虚岁计算', '出生日期算年龄', '生日倒计时', '我几岁了'],
    },
    'date-difference-calculator': {
      name: '日期差计算器',
      summary: '计算两个日期之间相差的天数、周数、月数和年数。',
      keywords: [
        '日期计算器',
        '两个日期相差几天',
        '天数计算',
        '日期天数计算',
        '距离某天还有多少天',
        '日期间隔计算',
      ],
    },
    'add-days-to-date': {
      name: '日期加减天数',
      summary: '在某个日期上加或减若干天、周、月或年。',
      keywords: ['日期加减计算', '日期推算', '多少天后是几号', '日期加天数', '日期倒推', '推算日期'],
    },
    'working-days-calculator': {
      name: '工作日计算器',
      summary: '计算日期之间的工作日，或加上工作日，可扣除节假日。',
      keywords: ['工作日计算', '工作日天数计算', '工作日推算', '上班天数计算', '工作日加减'],
    },
    'week-number-calculator': {
      name: '周数计算器',
      summary: '查询任意日期的 ISO 周数和这是一年中的第几天。',
      keywords: ['第几周查询', '今天第几周', '周数查询', '一年第几天', 'iso周数'],
    },
    'bmi-calculator': {
      name: 'BMI计算器',
      summary: '算出你的身体质量指数，以及你身高对应的健康体重范围。',
      keywords: ['bmi计算', '体质指数计算', '身体质量指数', '标准体重计算', '体重指数计算器'],
    },
    'loan-calculator': {
      name: '贷款计算器',
      summary: '计算每月还款额、总利息，并生成完整的还款计划。',
      keywords: ['贷款计算', '贷款月供计算', '还款计算器', '等额本息计算', '贷款利息计算', '还款计划表'],
    },
    'emi-calculator': {
      name: '月供计算器',
      summary: '算出贷款的每月还款额，并查看利息占比。',
      keywords: ['月供计算', '车贷月供', '房贷月供计算', '每月还款额', '分期还款计算'],
    },
    'mortgage-calculator': {
      name: '房贷计算器',
      summary: '计算每月房贷还款额，可计入房产税、保险和其他费用。',
      keywords: ['房贷计算', '房贷月供', '房贷利息计算', '商贷计算器', '买房贷款计算', '按揭计算'],
    },
    'compound-interest-calculator': {
      name: '复利计算器',
      summary: '查看存款在利息和定期存入下如何增长。',
      keywords: ['复利计算', '复利计算在线', '存款增长计算', '理财复利', '投资收益计算', '利息计算'],
    },
    'discount-calculator': {
      name: '折扣计算器',
      summary: '算出打折后的价格，需要时可加上税。',
      keywords: ['打折计算', '折后价计算', '折扣怎么算', '打几折计算', '优惠价计算'],
    },
    'tip-calculator': {
      name: '小费计算器',
      summary: '算出小费，并在朋友之间分摊账单。',
      keywords: ['aa制计算', '分摊账单', '聚餐分账', '小费怎么算', '平摊费用计算'],
    },
    'salary-converter': {
      name: '工资和时薪换算',
      summary: '把时薪换算成年薪，或反过来，并估算到手工资。',
      keywords: ['时薪换算年薪', '年薪换算月薪', '月薪换算时薪', '税后工资计算', '工资换算'],
    },
    'profit-margin-calculator': {
      name: '利润率计算器',
      summary: '根据成本和售价算出利润、利润率和加价率。',
      keywords: ['利润率计算', '毛利率计算', '加价率计算', '售价计算', '利润计算器'],
    },
    'break-even-calculator': {
      name: '盈亏平衡计算器',
      summary: '算出需要卖出多少件，才能收回成本。',
      keywords: ['盈亏平衡点计算', '保本点计算', '保本销量计算', '盈亏平衡分析', '盈亏平衡'],
    },
    'roi-calculator': {
      name: '投资回报率计算器',
      summary: '以百分比算出投资回报率。',
      keywords: ['投资回报率计算', 'roi计算', '投资收益率', '回报率计算', '投资回报计算'],
    },
    'fraction-calculator': {
      name: '分数计算器',
      summary: '对分数和带分数进行加、减、乘、除。',
      keywords: ['分数计算', '分数加减乘除', '分数化简', '带分数计算', '分数转小数', '分数运算'],
    },
    'quadratic-equation-solver': {
      name: '一元二次方程求解',
      summary: '一步步求解 ax² + bx + c = 0，也支持复数根。',
      keywords: ['一元二次方程计算', '二次方程求根', '求根公式', '判别式计算', '抛物线顶点', '解二次方程'],
    },
    'linear-equation-solver': {
      name: '线性方程组求解',
      summary: '求解含 2 到 6 个未知数的线性方程组。',
      keywords: ['二元一次方程组', '方程组求解', '解方程组在线', '多元一次方程组', '联立方程'],
    },
    'matrix-calculator': {
      name: '矩阵计算器',
      summary: '对矩阵做加法、乘法、转置、求逆和求行列式。',
      keywords: ['矩阵计算', '矩阵乘法', '逆矩阵计算', '行列式计算', '矩阵转置', '矩阵运算在线'],
    },
    'permutation-combination-calculator': {
      name: '排列组合计算器',
      summary: '计算 nPr、nCr 和阶乘，任意大小都精确。',
      keywords: ['排列组合计算', '组合数计算', '排列数计算', '阶乘计算', 'cnm计算', '排列组合公式'],
    },
    'prime-factorization-calculator': {
      name: '质因数分解',
      summary: '把一个数分解成质因数，并判断它是不是质数。',
      keywords: ['质因数分解', '分解质因数', '质数判断', '素数判断', '判断是否质数', '因式分解'],
    },
    'statistics-calculator': {
      name: '统计计算器',
      summary: '对任意数据求平均数、中位数、众数、四分位数和标准差。',
      keywords: ['统计计算', '平均数计算', '中位数计算', '众数计算', '描述统计', '极差计算'],
    },
    'standard-deviation-calculator': {
      name: '标准差计算器',
      summary: '计算样本和总体的标准差与方差，并展示计算过程。',
      keywords: ['标准差计算', '方差计算', '标准差在线计算', '样本标准差', '总体标准差'],
    },
    'number-base-converter': {
      name: '进制转换',
      summary: '在二进制、八进制、十进制、十六进制以及最高 36 的任意进制之间转换。',
      keywords: [
        '二进制转十进制',
        '十六进制转十进制',
        '十进制转二进制',
        '进制转换器',
        '进制转换在线',
        '二进制转换',
      ],
    },
    'currency-converter': {
      name: '汇率换算',
      summary: '用每日汇率换算货币，汇率会缓存，离线也能用。',
      keywords: ['汇率换算', '汇率查询', '货币兑换计算', '外币换算', '人民币汇率', '货币转换'],
    },
    // dev
    'json-formatter': {
      name: 'JSON格式化',
      summary: '美化 JSON，并指出错误所在的准确行和列。',
      keywords: ['json格式化在线', 'json美化', 'json在线格式化', 'json解析', 'json校验格式化', 'json查看器'],
    },
    'json-validator': {
      name: 'JSON校验',
      summary: '检查 JSON，用通俗的话告诉你错在哪里。',
      keywords: ['json校验在线', 'json语法检查', 'json格式校验', 'json验证', 'json报错检查'],
    },
    'json-minifier': {
      name: 'JSON压缩',
      summary: '去掉 JSON 中的空白，压缩到尽可能小。',
      keywords: ['json压缩在线', 'json去空格', 'json精简', 'json压缩工具', 'json一行显示'],
    },
    'json-to-csv': {
      name: 'JSON转CSV',
      summary: '把 JSON 列表转成能在 Excel 或表格里打开的 CSV 文件。',
      keywords: ['json转csv在线', 'json转excel', 'json转表格', 'json转csv免费', 'json数组转csv'],
    },
    'csv-to-json': {
      name: 'CSV转JSON',
      summary: '把 CSV 的每一行转成 JSON 数组，自动识别分隔符。',
      keywords: ['csv转json在线', 'excel转json', 'tsv转json', 'csv转json免费', '表格转json'],
    },
    'json-to-yaml': {
      name: 'JSON转YAML',
      summary: '一键把 JSON 转成整洁的 YAML。',
      keywords: ['json转yaml在线', 'json转yml', 'json转yaml免费', 'json格式转yaml'],
    },
    'yaml-to-json': {
      name: 'YAML转JSON',
      summary: '把 YAML（含多文档 YAML）转成格式化的 JSON。',
      keywords: ['yaml转json在线', 'yml转json', 'yaml转json免费', 'yaml格式转json'],
    },
    'json-to-typescript': {
      name: 'JSON转TypeScript',
      summary: '根据 JSON 示例生成 TypeScript 类型。',
      keywords: ['json转ts', 'json转typescript接口', 'json生成interface', 'json转ts类型', 'json转实体类'],
    },
    'json-sort-keys': {
      name: 'JSON键排序',
      summary: '把 JSON 文件中的每个键按字母顺序排序。',
      keywords: ['json排序', 'json按key排序', 'json键名排序', 'json字母排序', 'json字段排序'],
    },
    'base64-encode': {
      name: 'Base64编码',
      summary: '把文字或任意文件编码成 Base64，标准或 URL 安全格式均可。',
      keywords: [
        'base64编码在线',
        'base64加密',
        '图片转base64',
        '文件转base64',
        'base64转换',
        'base64编码器',
      ],
    },
    'base64-decode': {
      name: 'Base64解码',
      summary: '把 Base64 解码回文字，或下载为文件。',
      keywords: [
        'base64解码在线',
        'base64解密',
        'base64转图片',
        'base64转文字',
        'base64转文件',
        'base64解码器',
      ],
    },
    'url-encode': {
      name: 'URL编码',
      summary: '对文字做百分号编码，让它能安全放进链接里。',
      keywords: ['url编码在线', 'urlencode', '网址编码', 'url转义', '链接编码', '中文url编码'],
    },
    'url-decode': {
      name: 'URL解码',
      summary: '解码 %20 等百分号编码的文字。',
      keywords: ['url解码在线', 'urldecode', '网址解码', 'url反转义', '链接解码', '中文url解码'],
    },
    'html-entities-encoder': {
      name: 'HTML实体编码',
      summary: '转义 < > & 和引号，让文字能安全放进 HTML。',
      keywords: ['html转义', 'html实体编码在线', 'html特殊字符转义', 'html编码', '特殊字符转义'],
    },
    'html-entities-decoder': {
      name: 'HTML实体解码',
      summary: '把 &amp; &lt; &#39; 等实体还原成文字。',
      keywords: ['html反转义', 'html实体解码在线', 'html解码', '实体字符转换', 'html特殊字符还原'],
    },
    'jwt-decoder': {
      name: 'JWT解码',
      summary: '读取 JSON Web Token 的头部和载荷，不会把它发送到任何地方。',
      keywords: ['jwt解析', 'jwt在线解码', 'token解析', 'jwt解密', 'jwt查看器', 'jwt载荷查看'],
    },
    'hash-generator': {
      name: '哈希生成',
      summary: '生成任意文字的 MD5、SHA-1、SHA-256、SHA-512、SHA-3 和 BLAKE3 哈希值。',
      keywords: ['哈希值计算', '在线哈希', 'md5加密', 'sha256计算', '哈希生成器', '摘要算法'],
    },
    'md5-hash-generator': {
      name: 'MD5生成',
      summary: '获取文字或文件的 MD5 哈希值。',
      keywords: ['md5加密在线', 'md5计算', 'md5校验', '文件md5', 'md5值查询'],
    },
    'sha256-hash-generator': {
      name: 'SHA-256生成',
      summary: '获取文字或文件的 SHA-256 哈希值。',
      keywords: ['sha256加密在线', 'sha256计算', 'sha256校验', '文件sha256', 'sha-256生成'],
    },
    'hmac-generator': {
      name: 'HMAC生成',
      summary: '用密钥通过 HMAC-SHA256 等算法给消息签名。',
      keywords: ['hmac计算在线', 'hmac sha256', 'hmac签名', 'hmac加密', '带密钥哈希'],
    },
    'file-checksum': {
      name: '文件校验',
      summary: '计算并校验任意文件的哈希值，几个 GB 的大文件也可以。',
      keywords: ['文件校验在线', '文件md5校验', '文件sha256校验', '下载文件校验', '文件哈希值计算', '校验和'],
    },
    'uuid-generator': {
      name: 'UUID生成',
      summary: '一次生成一个或上千个 UUID v4 和 v7。',
      keywords: ['uuid在线生成', 'guid生成', 'uuid v4', '批量生成uuid', '随机uuid'],
    },
    'nanoid-generator': {
      name: 'NanoID生成',
      summary: '按你设定的长度和字符集，生成简短、URL 安全的随机 ID。',
      keywords: ['nanoid在线生成', '短id生成', '随机字符串生成', '随机id生成', 'nano id'],
    },
    'ulid-generator': {
      name: 'ULID生成',
      summary: '生成可排序的 ULID，并读取其中包含的时间。',
      keywords: ['ulid在线生成', 'ulid解析', '可排序id', 'ulid生成器'],
    },
    'unix-timestamp-converter': {
      name: '时间戳转换',
      summary: '在 Unix 时间戳和日期之间互相转换，支持任意时区。',
      keywords: [
        '时间戳转换在线',
        'unix时间戳转换',
        '时间戳转日期',
        '日期转时间戳',
        '毫秒时间戳',
        '时间戳在线',
      ],
    },
    'regex-tester': {
      name: '正则表达式测试',
      summary: '实时测试正则表达式，带分组、解释和替换功能。',
      keywords: ['正则表达式在线测试', '正则测试', '正则校验', '正则表达式验证', '正则匹配在线', '正则解释'],
    },
    'api-tester': {
      name: 'API 测试工具',
      summary: '发送 HTTP 请求并查看响应，支持参数、请求头、请求体、认证和 cURL。',
      keywords: ['api 在线测试', 'http 请求工具', '接口测试', 'rest 客户端', 'curl 转换'],
    },
    'cron-expression-explainer': {
      name: 'Cron表达式解析',
      summary: '用文字解释 Cron 计划，并列出接下来的运行时间。',
      keywords: ['cron表达式在线解析', 'cron在线生成', 'crontab表达式', '定时任务表达式', 'cron在线工具'],
    },
    'xml-formatter': {
      name: 'XML格式化',
      summary: '格式化并校验 XML。',
      keywords: ['xml格式化在线', 'xml美化', 'xml校验', 'xml在线格式化', 'xml解析'],
    },
    'sql-formatter': {
      name: 'SQL格式化',
      summary: '格式化和压缩 SQL 查询语句。',
      keywords: ['sql格式化在线', 'sql美化', 'sql在线格式化', 'sql压缩', 'sql语句格式化'],
    },
    'code-beautifier': {
      name: 'HTML、CSS和JS格式化',
      summary: '格式化和压缩 HTML、CSS 与 JavaScript。',
      keywords: ['代码格式化在线', 'html格式化', 'css格式化', 'js格式化', 'js压缩', '代码美化'],
    },
    'csv-viewer': {
      name: 'CSV查看编辑器',
      summary: '打开、排序、筛选和编辑 CSV 文件。',
      keywords: ['csv在线查看', 'csv在线编辑', 'csv打开', 'csv文件查看器', 'csv清洗'],
    },
    'csv-charts': {
      name: 'CSV图表',
      summary: '用 CSV 文件快速生成图表。',
      keywords: ['csv生成图表', 'csv转图表', 'csv画图', 'csv数据可视化', 'csv绘制折线图'],
    },
    'mock-data-generator': {
      name: '模拟数据生成',
      summary: '生成假的姓名、地址和数据行，输出为 JSON 或 CSV。',
      keywords: [
        '模拟数据生成',
        '随机数据生成',
        '测试数据生成',
        '假数据生成',
        'mock数据在线',
        '随机姓名生成',
      ],
    },
    'http-status-codes': {
      name: 'HTTP状态码查询',
      summary: '可搜索的所有 HTTP 状态码速查表。',
      keywords: ['http状态码查询', 'http状态码大全', '404错误', '500错误', '状态码含义'],
    },
    'curl-to-code': {
      name: 'cURL转代码',
      summary: '把 cURL 命令转成 fetch、axios 或 Python 代码。',
      keywords: ['curl转代码', 'curl转python', 'curl转fetch', 'curl命令转换', 'curl转axios'],
    },
    // color
    'color-picker': {
      name: '取色器和颜色转换',
      summary: '选一个颜色，得到 HEX、RGB、HSL、OKLCH 等多种格式。',
      keywords: ['在线取色器', '颜色转换', '颜色代码转换', '屏幕取色', '十六进制颜色', '颜色选择器'],
    },
    'hex-to-rgb': {
      name: 'HEX转RGB',
      summary: '把 HEX 颜色代码转成 RGB。',
      keywords: ['hex转rgb在线', '十六进制转rgb', '颜色代码转rgb', '色值转换', 'hex颜色转rgb'],
    },
    'rgb-to-hex': {
      name: 'RGB转HEX',
      summary: '把 RGB 数值转成 HEX 颜色代码。',
      keywords: ['rgb转hex在线', 'rgb转十六进制', 'rgb转颜色代码', '色值转换', 'rgb颜色转hex'],
    },
    'hex-to-hsl': {
      name: 'HEX转HSL',
      summary: '把 HEX 颜色代码转成 HSL。',
      keywords: ['hex转hsl在线', '十六进制转hsl', '颜色代码转hsl', 'hsl颜色转换'],
    },
    'oklch-converter': {
      name: 'OKLCH颜色转换',
      summary: '把任意颜色转成 OKLCH、OKLAB 和 LCH。',
      keywords: ['oklch转换', 'oklab转换', 'oklch在线', 'lch颜色转换', 'css颜色转换'],
    },
    'palette-generator': {
      name: '配色方案生成',
      summary: '根据一个颜色生成协调的配色方案。',
      keywords: ['在线配色', '配色方案生成器', '配色工具', '互补色查询', '邻近色', '三色配色'],
    },
    'color-palette-from-image': {
      name: '图片提取配色',
      summary: '提取任何照片中的主要颜色。',
      keywords: ['图片取色', '图片提取颜色', '图片配色提取', '图片主色提取', '在线图片取色'],
    },
    'gradient-generator': {
      name: 'CSS渐变生成',
      summary: '设计线性、径向和锥形渐变，并复制 CSS 代码。',
      keywords: ['css渐变生成器', '渐变色生成', '渐变背景代码', '线性渐变', 'css渐变在线', '渐变色代码'],
    },
    'contrast-checker': {
      name: '对比度检查',
      summary: '按 WCAG AA 和 AAA 检查文字与背景颜色的对比度。',
      keywords: ['颜色对比度检测', 'wcag对比度', '对比度计算', '无障碍对比度', '文字背景对比度'],
    },
    'color-shades-generator': {
      name: '色阶生成',
      summary: '用任意颜色生成 50 到 950 的色阶。',
      keywords: ['色阶生成器', '颜色深浅生成', 'tailwind色阶', '颜色渐变色阶', '同色系配色'],
    },
    'random-color-generator': {
      name: '随机颜色生成',
      summary: '生成好看的随机颜色。',
      keywords: ['随机颜色', '随机配色', '随机hex颜色', '随机取色', '随机色生成器'],
    },
    'box-shadow-generator': {
      name: 'CSS阴影生成',
      summary: '生成分层、柔和的盒子阴影，并复制 CSS 代码。',
      keywords: ['box-shadow生成器', 'css阴影在线', '阴影代码生成', 'css投影', '多层阴影'],
    },
    'glassmorphism-generator': {
      name: '毛玻璃效果生成',
      summary: '用背景模糊制作磨砂玻璃效果的 CSS。',
      keywords: ['毛玻璃css', '玻璃拟态生成器', '磨砂玻璃效果', 'backdrop-filter', '毛玻璃效果代码'],
    },
    'px-to-rem': {
      name: 'PX转REM',
      summary: '把像素转成 rem，也可以把 rem 转回像素。',
      keywords: ['px转rem在线', 'rem转px', 'px转rem计算器', 'css单位换算', '像素转rem'],
    },
    'type-scale-calculator': {
      name: '字号比例计算',
      summary: '根据基础字号和比例，生成一套成比例的字号。',
      keywords: ['字号比例', '字体大小比例', '排版比例计算', '模块化字号', '字阶计算'],
    },
    // generate
    'qr-code-generator': {
      name: '二维码生成',
      summary: '为链接、文字、Wi-Fi、联系人等生成二维码，可下载为 SVG。',
      keywords: [
        '二维码生成器',
        '在线生成二维码',
        '二维码制作',
        '免费二维码生成',
        '生成二维码',
        '文字转二维码',
      ],
    },
    'url-qr-code': {
      name: '网址二维码生成',
      summary: '把任意网址转成二维码。',
      keywords: ['网址生成二维码', '链接转二维码', '网站二维码', '网址二维码在线', '链接二维码制作'],
    },
    'wifi-qr-code': {
      name: 'Wi-Fi二维码生成',
      summary: '让客人扫一扫二维码就能连上你的 Wi-Fi。',
      keywords: ['wifi二维码生成', '无线网二维码', 'wifi密码二维码', '扫码连wifi', 'wifi分享二维码'],
    },
    'vcard-qr-code': {
      name: '名片二维码生成',
      summary: '用二维码分享你的联系方式。',
      keywords: ['名片二维码', '联系人二维码', '电子名片生成', 'vcard二维码', '通讯录二维码'],
    },
    'email-qr-code': {
      name: '邮件二维码生成',
      summary: '生成一个扫码就能打开写好的邮件的二维码。',
      keywords: ['邮箱二维码', '邮件二维码在线', '电子邮件二维码', '邮箱地址二维码', 'mailto二维码'],
    },
    'sms-qr-code': {
      name: '短信二维码生成',
      summary: '生成一个扫码就能打开短信的二维码。',
      keywords: ['短信二维码', '短信二维码在线', '发短信二维码', '手机短信二维码', 'sms二维码'],
    },
    'qr-code-scanner': {
      name: '二维码扫描',
      summary: '用摄像头或从图片中扫描二维码。',
      keywords: ['二维码识别', '在线扫码', '二维码扫描在线', '图片二维码识别', '扫描二维码', '二维码解析'],
    },
    'invoice-generator': {
      name: '发票生成',
      summary: '生成含税和折扣的明细发票，只保存在你的设备上。',
      keywords: ['发票生成器', '在线开发票', '发票制作', '免费发票模板', '账单生成', '英文发票模板'],
    },
    'receipt-generator': {
      name: '收据生成',
      summary: '制作一张简单的收据。',
      keywords: ['收据生成器', '收据制作在线', '收据模板', '在线开收据', '收款收据'],
    },
    'wheel-spinner': {
      name: '转盘抽签',
      summary: '转动写有姓名或选项的转盘，公平地随机抽出一个结果。',
      keywords: ['随机转盘', '在线转盘抽奖', '转盘选择器', '大转盘抽签', '随机抽签转盘', '做决定转盘'],
    },
    'random-name-picker': {
      name: '随机点名',
      summary: '从名单中随机抽取一个或多个名字。',
      keywords: ['随机点名器', '随机抽人', '抽奖工具', '随机抽取名字', '在线抽签', '课堂点名'],
    },
    'random-number-generator': {
      name: '随机数生成',
      summary: '在任意范围内生成随机数，可选是否允许重复。',
      keywords: ['随机数生成器', '随机数在线', '随机整数', '随机数字生成', '彩票号码生成', '随机抽数'],
    },
    'dice-roller': {
      name: '掷骰子',
      summary: '掷 d6、d20 或 3d8+2 这样的任意骰子。',
      keywords: ['在线骰子', '掷骰子在线', '骰子模拟器', '跑团骰子', 'd20骰子', '摇骰子'],
    },
    'coin-flip': {
      name: '抛硬币',
      summary: '公平地抛一次或多次硬币。',
      keywords: ['在线抛硬币', '抛硬币决定', '掷硬币', '正反面抛硬币', '抛硬币在线'],
    },
    'team-generator': {
      name: '随机分组',
      summary: '把名单公平地随机分成几个小组。',
      keywords: ['随机分组工具', '在线分组', '随机分组器', '分组抽签', '随机分队', '课堂分组'],
    },
    'utm-link-builder': {
      name: 'UTM链接生成',
      summary: '给任意链接加上 UTM 追踪参数。',
      keywords: ['utm生成器', 'utm参数生成', '追踪链接生成', '活动链接生成', 'utm链接在线', 'utm追踪码'],
    },
    'tracking-link-cleaner': {
      name: '追踪参数清理',
      summary: '去掉链接里的 utm_、fbclid 和 gclid 追踪参数。',
      keywords: ['去除utm参数', '链接清理', '去除追踪参数', '网址净化', '链接去追踪', '清理url参数'],
    },
    'calendar-event-generator': {
      name: '日历日程生成（ICS）',
      summary: '生成 .ics 文件，把日程添加到任何日历。',
      keywords: ['ics文件生成', '添加到日历', '日历文件生成', 'icalendar生成', '日程文件制作'],
    },
    'barcode-generator': {
      name: '条形码生成',
      summary: '生成 Code 128、EAN 和 UPC 条形码。',
      keywords: [
        '条形码生成器',
        '在线生成条形码',
        '条码制作',
        'ean13条形码',
        '商品条形码生成',
        'code128生成',
      ],
    },
    'signature-maker': {
      name: '签名制作',
      summary: '手写或输入签名，下载透明背景的 PNG。',
      keywords: ['电子签名制作', '手写签名生成', '在线签名', '艺术签名生成', '签名生成器', '透明签名'],
    },
    // privacy
    'password-generator': {
      name: '密码生成器',
      summary: '用浏览器的安全随机数生成器创建高强度随机密码。',
      keywords: [
        '随机密码生成',
        '强密码生成器',
        '在线密码生成',
        '安全密码生成',
        '密码生成在线',
        '复杂密码生成',
      ],
    },
    'password-strength-checker': {
      name: '密码强度检测',
      summary: '测一测一个密码能撑多久，不会把它发送到任何地方。',
      keywords: ['密码强度测试', '密码强度检查', '密码安全检测', '密码多久能破解', '密码测试在线'],
    },
    'passphrase-generator': {
      name: '密码短语生成',
      summary: '用随机单词生成好记的密码短语。',
      keywords: ['助记密码生成', '单词密码生成', 'diceware', '好记的密码', '随机单词密码'],
    },
    'api-key-generator': {
      name: 'API密钥生成',
      summary: '生成十六进制、Base64 或字母数字的随机令牌。',
      keywords: [
        'api密钥生成',
        'token生成器',
        '随机密钥生成',
        '随机十六进制',
        '密钥生成在线',
        'api token生成',
      ],
    },
    'text-encryptor': {
      name: '文本加密解密',
      summary: '用密码通过 AES-256 加密一段消息，不会联网发送。',
      keywords: ['文本加密在线', '文字加密解密', 'aes加密在线', '文本解密', '加密文字', '消息加密'],
    },
    'file-encryptor': {
      name: '文件加密解密',
      summary: '在浏览器里用密码通过 AES-256 给任意文件加锁。',
      keywords: ['文件加密在线', '文件加密解密', '文件设置密码', '文件解密', '加密文件', 'aes文件加密'],
    },
    'metadata-cleaner': {
      name: '元数据清理',
      summary: '清除图片、PDF 和 Office 文件中的隐藏元数据。',
      keywords: [
        '文件元数据清除',
        '去除文件属性',
        '文件隐私清理',
        '清除文档信息',
        '元数据删除',
        '图片pdf元数据清理',
      ],
    },
    'browser-privacy-check': {
      name: '浏览器隐私检测',
      summary: '看看你的浏览器暴露了哪些关于你的信息。',
      keywords: ['浏览器指纹检测', '浏览器隐私测试', '我的浏览器信息', '浏览器信息查询', '隐私泄露检测'],
    },
    'network-proof-badge': {
      name: '网络验证',
      summary: '实时证明你使用工具时没有上传任何内容。',
      keywords: ['不上传验证', '隐私证明', '无上传证明', '本地处理验证', '网络请求监控'],
    },
    // time
    'pomodoro-timer': {
      name: '番茄钟',
      summary: '专注与休息交替的循环，每段结束都有提示音，在浏览器里运行。',
      keywords: ['番茄钟在线', '番茄工作法', '学习计时器', '专注计时', '25分钟计时', '番茄钟学习'],
    },
    'countdown-timer': {
      name: '倒计时',
      summary: '倒数到某个日期，可给事件起名，并分享链接。',
      keywords: ['倒计时在线', '日期倒计时', '距离某天还有几天', '事件倒计时', '考试倒计时', '春节倒计时'],
    },
    'online-timer': {
      name: '在线计时器',
      summary: '设置分钟或小时的计时器，可暂停，时间到会响铃。',
      keywords: ['在线计时器', '计时器在线', '倒计时器', '闹钟计时', '在线定时器', '厨房计时器'],
    },
    'world-clock': {
      name: '世界时钟',
      summary: '同时并排查看任意城市的当前时间。',
      keywords: ['世界时间查询', '各国时间', '世界时钟在线', '城市时间查询', '全球时间对照'],
    },
    'time-zone-converter': {
      name: '时区转换',
      summary: '把一个时区的时间换算成另一个时区，自动处理夏令时。',
      keywords: ['时区转换器', '时差计算', '时区换算', '北京时间转换', '国际时间转换', '时区时间转换'],
    },
    'meeting-planner': {
      name: '会议时间规划',
      summary: '找出跨时区下对所有人都合适的时间段。',
      keywords: ['跨时区会议安排', '会议时间协调', '时区会议时间', '最佳开会时间', '跨国会议时间'],
    },
    stopwatch: {
      name: '秒表',
      summary: '带分段记录的秒表，切到后台也会继续计时。',
      keywords: ['在线秒表', '秒表计时', '计时秒表在线', '分段计时', '在线计时', '跑步秒表'],
    },
    'scratchpad-notes': {
      name: '便签笔记',
      summary: '边输入边自动保存的笔记，支持 Markdown，内容不会离开你的设备。',
      keywords: ['在线便签', '在线记事本', '网页笔记', '快速记笔记', '临时记事本', '在线笔记'],
    },
    'todo-kanban-board': {
      name: '待办和看板',
      summary: '在只存在于你设备上的看板里，把任务在各列之间移动。',
      keywords: ['看板在线', '待办清单', '任务看板', '在线待办事项', '看板工具', 'trello替代'],
    },
    'ambient-sounds': {
      name: '专注白噪音',
      summary: '雨声、噪音和双耳节拍，帮你集中注意力。',
      keywords: ['白噪音', '雨声', '专注音乐', '学习白噪音', '双耳节拍', '助眠白噪音'],
    },
  },
}
