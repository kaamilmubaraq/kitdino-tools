import type { RegistryTranslation } from './types'

export const az: RegistryTranslation = {
  categories: {
    pdf: { name: 'PDF', blurb: 'PDF birləşdir, böl, sıxışdır və imzala' },
    image: { name: 'Şəkil', blurb: 'Fotoları çevir, sıxışdır, ölçüsünü dəyiş və təmizlə' },
    media: { name: 'Video və səs', blurb: 'Video və səsi kəs, çevir və sıxışdır' },
    convert: { name: 'Çevir və arxivlə', blurb: 'Formatı dəyiş, faylları zip et və ya zipdən çıxar' },
    writing: { name: 'Yazı', blurb: 'Mətni say, müqayisə et, formatla və mənbə göstər' },
    latex: { name: 'LaTeX', blurb: 'LaTeX-i brauzerdə yaz, tərtib et və önizlə' },
    study: { name: 'Təhsil', blurb: 'Qiymətlər, flaş kartlar və dərs köməkçiləri' },
    calc: { name: 'Kalkulyatorlar', blurb: 'Riyaziyyat, ölçü vahidləri, faizlər və tarixlər' },
    dev: { name: 'Developer və data', blurb: 'JSON, kodlaşdırıcılar, heşlər və daha çoxu' },
    color: { name: 'Rəng və dizayn', blurb: 'Rəngləri seç, çevir və yoxla' },
    generate: { name: 'QR və generatorlar', blurb: 'QR kodlar, hesab-fakturalar və təsadüfi seçicilər' },
    privacy: { name: 'Məxfilik və təhlükəsizlik', blurb: 'Parollar və məxfi fayllar' },
    time: { name: 'Vaxt və diqqət', blurb: 'Taymerlər, saat qurşaqları və qeydlər' },
  },
  tools: {
    // PDF
    'merge-pdf': {
      name: 'PDF birləşdir',
      summary: 'Bir neçə PDF-i istədiyiniz ardıcıllıqla tək fayla birləşdirin.',
      keywords: [
        'pdf birləşdirmə',
        'pdf birlesdir',
        'pdf faylları birləşdir',
        'pdf-ləri bir et',
        'pdf merge',
      ],
    },
    'split-pdf': {
      name: 'PDF böl',
      summary: 'PDF-i səhifə aralığına, hər N səhifəyə və ya hər səhifəni ayrıca fayla bölün.',
      keywords: ['pdf bölmək', 'pdf bol', 'pdf ayır', 'pdf kəs', 'pdf split'],
    },
    'organize-pdf': {
      name: 'PDF səhifələrini təşkil et',
      summary: 'Səhifə şəbəkəsində səhifələrin yerini dəyişin, döndərin, silin və təkrarlayın.',
      keywords: [
        'pdf səhifə sırası',
        'pdf səhifələri düzənlə',
        'səhifə yerini dəyiş',
        'pdf səhifəni kopyala',
      ],
    },
    'reorder-pdf-pages': {
      name: 'PDF səhifələrinin sırasını dəyiş',
      summary: 'PDF səhifələrini sürüşdürərək yeni ardıcıllığa salın.',
      keywords: [
        'pdf səhifə sırası',
        'səhifələrin yerini dəyiş',
        'pdf səhifə yerini dəyiş',
        'pdf sirasi deyis',
      ],
    },
    'rotate-pdf': {
      name: 'PDF döndər',
      summary: 'PDF-in bütün və ya bəzi səhifələrini 90, 180 və ya 270 dərəcə döndərin.',
      keywords: ['pdf çevir', 'pdf səhifəni döndər', 'pdf dondur', 'yan düşmüş pdf', 'tərs pdf'],
    },
    'delete-pdf-pages': {
      name: 'PDF səhifələrini sil',
      summary: 'PDF-dən lazım olmayan səhifələri silin.',
      keywords: ['pdf səhifə sil', 'pdf-dən səhifə çıxar', 'pdf sehife sil', 'artıq səhifələri sil'],
    },
    'extract-pdf-pages': {
      name: 'PDF səhifələrini çıxar',
      summary: 'Seçdiyiniz səhifələri yeni PDF kimi saxlayın.',
      keywords: ['pdf-dən səhifə çıxar', 'pdf səhifə seç', 'pdf səhifə ayır', 'pdf sehife cixar'],
    },
    'add-page-numbers-to-pdf': {
      name: 'PDF-ə səhifə nömrəsi əlavə et',
      summary: 'PDF səhifələrini 3 / 10, i, ii, iii və ya A, B, C kimi nömrələyin, yeri özünüz seçin.',
      keywords: [
        'pdf nömrələ',
        'pdf səhifə nömrəsi',
        'səhifə nömrəsi əlavə et',
        'pdf nomrele',
        'pdf səhifələmə',
      ],
    },
    'watermark-pdf': {
      name: 'PDF-ə su nişanı əlavə et',
      summary: 'PDF səhifələrinə mətn və ya loqo vurun: bir dəfə və ya təkrarlayın, şəffaflıq və bucaqla.',
      keywords: ['pdf su nişanı', 'pdf watermark', 'pdf loqo əlavə et', 'pdf-ə yazı əlavə et', 'gizli qeyd'],
    },
    'reverse-pdf-pages': {
      name: 'PDF səhifələrini tərsinə çevir',
      summary: 'PDF-in səhifə sırasını tərsinə çevirin, sonuncu səhifə birinci olsun.',
      keywords: ['pdf tərs sıra', 'səhifələri tərsinə çevir', 'pdf sondan əvvələ', 'pdf ters sira'],
    },
    'n-up-pdf': {
      name: 'PDF bir vərəqdə bir neçə səhifə',
      summary: 'Kağıza qənaət üçün bir vərəqdə 2, 4, 6 və ya 9 PDF səhifəsi çap edin.',
      keywords: ['pdf bir vərəqdə bir neçə səhifə', 'pdf çap qənaət', '2 səhifə bir vərəqdə', 'pdf n-up'],
    },
    'pdf-to-booklet': {
      name: 'PDF-i kitabçaya çevir',
      summary: 'Səhifələri elə düzün ki, ikitərəfli çap qatlanıb kitabça olsun.',
      keywords: ['pdf kitabça', 'kitabça çapı', 'pdf booklet', 'qatlanan çap'],
    },
    'flatten-pdf': {
      name: 'PDF-i düzləşdir',
      summary: 'Forma sahələrini adi səhifə məzmununa çevirin ki, kimsə dəyişə bilməsin.',
      keywords: ['pdf formanı kilidlə', 'pdf düzləşdir', 'doldurulan sahələri sil', 'pdf flatten'],
    },
    'split-pdf-odd-even': {
      name: 'PDF-i tək və cüt səhifələrə böl',
      summary: 'PDF-in tək və cüt səhifələrini iki ayrı fayl kimi saxlayın.',
      keywords: ['pdf tək səhifələr', 'pdf cüt səhifələr', 'tək cüt səhifə', 'ikitərəfli çap'],
    },
    'bates-numbering-pdf': {
      name: 'PDF üçün Bates nömrələmə',
      summary: 'Hər səhifəyə DOC-000123 kimi ardıcıl sənəd nömrəsi vurun.',
      keywords: ['bates nömrələmə', 'sənəd nömrəsi', 'hüquqi nömrələmə', 'bates stamp', 'pdf sənəd nömrəsi'],
    },
    'image-to-pdf': {
      name: 'Şəkli PDF-ə çevir',
      summary: 'JPG, PNG və WebP şəkillərini tək PDF-ə çevirin.',
      keywords: ['şəkildən pdf', 'foto pdf', 'şəkil pdf çevir', 'seklden pdf', 'şəkilləri pdf et'],
    },
    'jpg-to-pdf': {
      name: 'JPG PDF-ə çevir',
      summary: 'JPG fotoları səhifə ölçüsü və kənar boşluqla PDF-ə çevirin.',
      keywords: ['jpg pdf', 'jpeg pdf', 'jpg-dən pdf', 'foto pdf et', 'jpg to pdf'],
    },
    'png-to-pdf': {
      name: 'PNG PDF-ə çevir',
      summary: 'PNG şəkillərini səhifə ölçüsü və kənar boşluqla PDF-ə çevirin.',
      keywords: ['png pdf', 'png-dən pdf', 'skrinşot pdf', 'png to pdf'],
    },
    'pdf-to-jpg': {
      name: 'PDF JPG-ə çevir',
      summary: 'PDF-in hər səhifəsini JPG şəkli kimi ZIP-də saxlayın.',
      keywords: ['pdf jpg', 'pdf jpeg', 'pdf-dən şəkil', 'pdf şəklə çevir', 'pdf to jpg'],
    },
    'pdf-to-png': {
      name: 'PDF PNG-yə çevir',
      summary: 'PDF-in hər səhifəsini kəskin PNG şəkli kimi ZIP-də saxlayın.',
      keywords: ['pdf png', 'pdf-dən png', 'pdf skrinşot', 'pdf şəklə çevir', 'pdf to png'],
    },
    'pdf-to-webp': {
      name: 'PDF WebP-yə çevir',
      summary: 'PDF-in hər səhifəsini kiçik WebP şəkli kimi ZIP-də saxlayın.',
      keywords: ['pdf webp', 'pdf-dən webp', 'pdf şəklə çevir', 'pdf to webp'],
    },
    'unlock-pdf': {
      name: 'PDF kilidini aç',
      summary: 'PDF parolunu və ya çap və kopyalama məhdudiyyətlərini götürün.',
      keywords: [
        'pdf parolunu sil',
        'pdf şifrəsini aç',
        'pdf məhdudiyyəti götür',
        'qorunan pdf aç',
        'pdf parol sil',
      ],
    },
    'protect-pdf': {
      name: 'PDF-i parolla qoru',
      summary: 'PDF-i AES-256 şifrələmə ilə parolla kilidləyin.',
      keywords: ['pdf parol qoy', 'pdf şifrələ', 'pdf kilidlə', 'pdf qoru', 'pdf sifrele'],
    },
    'compress-pdf': {
      name: 'PDF sıxışdır',
      summary: 'PDF-i kiçiltin: itkisiz sıxma, güclü foto kiçiltmə və ya istədiyiniz ölçüyə.',
      keywords: [
        'pdf sixisdir',
        'pdf həcmini azalt',
        'pdf kiçilt',
        'pdf ölçüsünü azalt',
        'pdf compress',
        'pdf həcm azalt',
      ],
    },
    'compress-pdf-to-1mb': {
      name: 'PDF-i 1 MB-a sıxışdır',
      summary: 'PDF-i 1 MB-dan aşağı salana qədər kiçiltin, formalar və yükləmələr üçün.',
      keywords: [
        'pdf 1mb',
        'pdf 1 mb-a endir',
        'pdf 1mb-dan kiçik et',
        'pdf yükləmə limiti',
        'pdf 1 mb sixisdir',
      ],
    },
    'compress-pdf-to-200kb': {
      name: 'PDF-i 200 KB-a sıxışdır',
      summary: 'PDF-i 200 KB-dan aşağı salana qədər kiçiltin, sərt yükləmə limitləri üçün.',
      keywords: [
        'pdf 200kb',
        'pdf 200 kb-a endir',
        'pdf 200kb-dan kiçik et',
        'müraciət üçün pdf',
        'pdf 200 kb sixisdir',
      ],
    },
    'pdf-to-text': {
      name: 'PDF mətnə çevir',
      summary: 'PDF-dəki seçilə bilən mətni səhifə-səhifə kopyalayın.',
      keywords: ['pdf txt', 'pdf-dən mətn çıxar', 'pdf mətn kopyala', 'pdf oxu', 'pdf to text'],
    },
    'sign-pdf': {
      name: 'PDF imzala',
      summary: 'İmzanızı çəkin və ya yükləyin, PDF səhifəsinə yerləşdirin.',
      keywords: ['pdf imza', 'pdf-ə imza əlavə et', 'onlayn imza', 'elektron imza', 'sənədi imzala'],
    },
    'edit-pdf-metadata': {
      name: 'PDF metadata redaktəsi',
      summary: 'PDF-in başlıq, müəllif və mövzusunu görün və dəyişin.',
      keywords: ['pdf xüsusiyyətləri', 'pdf müəllif', 'pdf başlıq', 'sənəd məlumatı', 'pdf metadata'],
    },
    'remove-pdf-metadata': {
      name: 'PDF metadatasını sil',
      summary: 'Paylaşmazdan əvvəl PDF-dən müəllif, proqram və tarixləri silin.',
      keywords: [
        'metadata sil',
        'pdf məlumatlarını təmizlə',
        'pdf anonim et',
        'məxfilik',
        'pdf metadata sil',
      ],
    },
    'pdf-page-counter': {
      name: 'PDF səhifə sayğacı',
      summary: 'PDF-in səhifələrini sayın və səhifə ölçüsünü görün.',
      keywords: ['pdf neçə səhifədir', 'pdf səhifə sayı', 'pdf ölçüsü', 'pdf məlumatı', 'səhifə say'],
    },
    'pdf-to-word': {
      name: 'PDF Word-ə çevir',
      summary: 'PDF-i redaktə edilə bilən Word sənədinə çevirin (mətn və sadə düzən).',
      keywords: ['pdf word', 'pdf docx', 'pdf-dən word', 'pdf redaktə et', 'pdf to word'],
    },
    'word-to-pdf': {
      name: 'Word PDF-ə çevir',
      summary: 'Word sənədini başlıq, siyahı, cədvəl və şəkilləri ilə PDF-ə çevirin.',
      keywords: ['word pdf', 'docx pdf', 'doc pdf', 'word-dən pdf', 'wordu pdf et', 'word to pdf'],
    },
    'document-scanner': {
      name: 'Sənəd skaneri',
      summary: 'Kağızı kameranızla skan edin: səhifələri düzəltin, təmizləyin, tək PDF saxlayın.',
      keywords: ['sənəd skan et', 'kamera skaner', 'telefonla skan', 'skan pdf', 'qəbz skan et', 'skaner'],
    },
    'ocr-pdf': {
      name: 'PDF OCR',
      summary: 'Skan edilmiş PDF-i axtarıla və kopyalana bilən edin. Cihazınızda 17 dil oxuyur.',
      keywords: [
        'axtarıla bilən pdf',
        'skan pdf mətn',
        'şəkildən mətn',
        'mətn tanıma',
        'ocr',
        'skandan mətn çıxar',
      ],
    },
    'pdf-editor': {
      name: 'PDF redaktor',
      summary: 'PDF mətnini redaktə edin, qeyd əlavə edin, imzalayın və məxfi hissələri gizlədin.',
      keywords: [
        'pdf redaktə',
        'pdf mətn redaktə',
        'pdf-ə yaz',
        'pdf qeyd',
        'pdf-ə şəkil əlavə et',
        'pdf redaktor online',
      ],
    },
    'crop-pdf': {
      name: 'PDF kəs',
      summary: 'PDF səhifələrinin kənar boşluqlarını kəsin.',
      keywords: ['pdf kənarları kəs', 'pdf kəsmə', 'pdf boşluq kəs', 'pdf crop', 'pdf ölçüsünü dəyiş'],
    },
    'redact-pdf': {
      name: 'PDF-də məxfi məlumatı gizlət',
      summary: 'PDF-dəki məxfi mətn və sahələri həmişəlik qara ilə örtün.',
      keywords: [
        'pdf redact',
        'pdf mətn gizlət',
        'pdf senzura',
        'pdf məxfi məlumat sil',
        'pdf-də mətni qara ilə ört',
      ],
    },
    'compare-pdfs': {
      name: 'PDF müqayisə et',
      summary: 'PDF-in iki versiyası arasındakı söz və səhifə fərqlərini tapın.',
      keywords: ['pdf fərqi', 'iki pdf müqayisə', 'pdf dəyişikliklər', 'pdf müqayisə', 'pdf diff'],
    },
    // Image
    'image-converter': {
      name: 'Şəkil çevirici',
      summary: 'JPG, PNG, WebP, AVIF, BMP və ICO arasında çevirin. Heç nə yüklənmir.',
      keywords: ['şəkil formatını dəyiş', 'şəkil çevir', 'foto çevirici', 'sekil cevirici', 'jpeg png webp'],
    },
    'heic-to-jpg': {
      name: 'HEIC JPG-ə çevir',
      summary: 'iPhone HEIC fotolarını hər yerdə açılan JPG-ə çevirin.',
      keywords: ['heic jpg', 'heic to jpeg', 'iphone foto', 'heif', 'heic çevir'],
    },
    'heic-to-png': {
      name: 'HEIC PNG-yə çevir',
      summary: 'iPhone HEIC fotolarını itkisiz PNG-yə çevirin.',
      keywords: ['heic png', 'heif png', 'iphone foto', 'heic to png'],
    },
    'png-to-jpg': {
      name: 'PNG JPG-ə çevir',
      summary: 'PNG-ni daha kiçik JPG-ə çevirin, şəffaflıq üçün fon seçin.',
      keywords: ['png jpg', 'png jpeg', 'png-dən jpg', 'png to jpg', 'png çevir'],
    },
    'jpg-to-png': {
      name: 'JPG PNG-yə çevir',
      summary: 'JPG fotoları itkisiz PNG-yə çevirin.',
      keywords: ['jpg png', 'jpeg png', 'jpg-dən png', 'jpg to png', 'jpg çevir'],
    },
    'webp-to-jpg': {
      name: 'WebP JPG-ə çevir',
      summary: 'WebP şəkillərini hər proqramda işləyən JPG-ə çevirin.',
      keywords: ['webp jpg', 'webp jpeg', 'webp-dən jpg', 'webp to jpg', 'webp çevir'],
    },
    'webp-to-png': {
      name: 'WebP PNG-yə çevir',
      summary: 'WebP şəkillərini şəffaflığı saxlayaraq PNG-yə çevirin.',
      keywords: ['webp png', 'webp-dən png', 'webp to png', 'webp çevir'],
    },
    'png-to-webp': {
      name: 'PNG WebP-yə çevir',
      summary: 'PNG fayllarını şəffaflığı saxlayıb WebP ilə xeyli kiçiltin.',
      keywords: ['png webp', 'png-dən webp', 'png to webp', 'png kiçilt'],
    },
    'jpg-to-webp': {
      name: 'JPG WebP-yə çevir',
      summary: 'JPG fotoları daha kiçik WebP fayllarına çevirin.',
      keywords: ['jpg webp', 'jpeg webp', 'jpg-dən webp', 'jpg to webp'],
    },
    'avif-to-jpg': {
      name: 'AVIF JPG-ə çevir',
      summary: 'AVIF şəkillərini hər yerdə açılan JPG-ə çevirin.',
      keywords: ['avif jpg', 'avif jpeg', 'avif-dən jpg', 'avif to jpg'],
    },
    'avif-to-png': {
      name: 'AVIF PNG-yə çevir',
      summary: 'AVIF şəkillərini PNG-yə çevirin.',
      keywords: ['avif png', 'avif-dən png', 'avif to png', 'avif çevir'],
    },
    'jpg-to-avif': {
      name: 'JPG AVIF-ə çevir',
      summary: 'Fotoları ən kiçik veb şəkil formatı olan AVIF ilə kiçiltin.',
      keywords: ['jpg avif', 'png avif', 'avif çevir', 'jpg to avif', 'şəkli avif et'],
    },
    'gif-to-png': {
      name: 'GIF PNG-yə çevir',
      summary: 'GIF-in ilk kadrını PNG kimi saxlayın.',
      keywords: ['gif png', 'gif jpg', 'gif kadr', 'gif to png'],
    },
    'bmp-to-png': {
      name: 'BMP PNG-yə çevir',
      summary: 'Köhnə BMP şəkillərini yığcam PNG-yə çevirin.',
      keywords: ['bmp png', 'bmp jpg', 'bitmap', 'bmp to png'],
    },
    'image-to-bmp': {
      name: 'Şəkli BMP-yə çevir',
      summary: 'İstənilən şəkli 24 bitlik BMP faylına çevirin.',
      keywords: ['png bmp', 'jpg bmp', 'şəkil bmp', 'bmp çevir'],
    },
    'image-to-ico': {
      name: 'Şəkli ICO-ya çevir',
      summary: 'İstənilən şəkildən Windows və ya brauzer ikonu (ICO) düzəltin.',
      keywords: ['png ico', 'jpg ico', 'ikon düzəlt', 'ico çevir', 'ikon yaradıcı'],
    },
    'compress-image': {
      name: 'Şəkil sıxışdır',
      summary: 'JPG, PNG, WebP və AVIF fayllarını kiçiltin, əvvəl və sonrakı ölçünü görün.',
      keywords: [
        'şəkil sixisdir',
        'şəkil həcmini azalt',
        'şəkil kiçilt',
        'foto sıxışdır',
        'şəkil optimallaşdır',
      ],
    },
    'batch-compress-images': {
      name: 'Şəkilləri toplu sıxışdır',
      summary: 'Çoxlu fotonu birdən kiçiltin və ZIP kimi birlikdə endirin.',
      keywords: [
        'toplu şəkil sıxışdır',
        'çox şəkil sıxışdır',
        'fotoları toplu kiçilt',
        'şəkilləri birdən sıxışdır',
      ],
    },
    'compress-jpg': {
      name: 'JPG sıxışdır',
      summary: 'JPG fotoları MozJPEG ilə kəskinliyini itirmədən kiçiltin.',
      keywords: ['jpg sixisdir', 'jpeg sıxışdır', 'jpg həcmini azalt', 'jpg kiçilt', 'jpg compress'],
    },
    'compress-png': {
      name: 'PNG sıxışdır',
      summary: 'İtkisiz PNG optimallaşdırıcı: fayl kiçik, piksellər eyni.',
      keywords: ['png sixisdir', 'png həcmini azalt', 'png kiçilt', 'png optimallaşdır', 'png compress'],
    },
    'compress-webp': {
      name: 'WebP sıxışdır',
      summary: 'WebP şəkillərini kiçiltin və ölçünü müqayisə edin.',
      keywords: ['webp sıxışdır', 'webp həcmini azalt', 'webp kiçilt', 'webp compress'],
    },
    'compress-image-to-100kb': {
      name: 'Şəkli 100 KB-a sıxışdır',
      summary: 'Şəkli 100 KB-dan aşağı salıb sığan ən yaxşı keyfiyyəti saxlayın.',
      keywords: [
        'şəkil 100kb',
        'foto 100 kb-a endir',
        '100 kb-dan kiçik şəkil',
        'şəkil kb-a sıxışdır',
        '100 kb sixisdir',
      ],
    },
    'compress-image-to-200kb': {
      name: 'Şəkli 200 KB-a sıxışdır',
      summary: 'Şəkli 200 KB-dan aşağı salıb sığan ən yaxşı keyfiyyəti saxlayın.',
      keywords: ['şəkil 200kb', 'foto 200 kb-a endir', '200 kb-dan kiçik şəkil', '200 kb sixisdir'],
    },
    'resize-image': {
      name: 'Şəklin ölçüsünü dəyiş',
      summary: 'Fotoların ölçüsünü piksel, faiz və ya hazır ölçü ilə dəyişin, birini və ya çoxunu.',
      keywords: [
        'şəkil ölçüsünü dəyiş',
        'şəkil kiçilt',
        'şəkil böyüt',
        'şəkil ölçüsü',
        'foto ölçüsü',
        'sekil olcusu deyis',
      ],
    },
    'batch-resize-images': {
      name: 'Şəkillərin ölçüsünü toplu dəyiş',
      summary: 'Çoxlu fotonu birdən bir ölçüyə salın və ZIP kimi endirin.',
      keywords: [
        'toplu ölçü dəyiş',
        'çox şəklin ölçüsünü dəyiş',
        'fotoların ölçüsünü dəyiş',
        'şəkilləri birdən kiçilt',
      ],
    },
    'watermark-image': {
      name: 'Şəklə su nişanı əlavə et',
      summary: 'Fotolara mətn və ya loqo əlavə edin: küncdə və ya təkrarlayın, şəffaflıqla.',
      keywords: ['foto su nişanı', 'şəkilə loqo qoy', 'şəkilə yazı əlavə et', 'watermark', 'şəkil watermark'],
    },
    'social-image-resizer': {
      name: 'Sosial şəbəkə şəkil ölçüsü',
      summary: 'Instagram, Story, YouTube, X və LinkedIn ölçülərinə bir kliklə salın.',
      keywords: [
        'instagram şəkil ölçüsü',
        'youtube önizləmə ölçüsü',
        'story ölçüsü',
        'sosial şəbəkə ölçüsü',
        'instagram ölçü',
      ],
    },
    'crop-image': {
      name: 'Şəkli kəs',
      summary: 'Şəkli istənilən sahəyə və ya 1:1, 4:5, 16:9 kimi nisbətə kəsin.',
      keywords: ['şəkil kəs', 'foto kəs', 'şəkil kəsmə', 'crop', 'şəkil nisbəti'],
    },
    'passport-photo-maker': {
      name: 'Pasport şəkli hazırla',
      summary: 'Fotonu pasport və viza ölçülərinə kəsin, çapa hazır.',
      keywords: [
        'pasport şəkli',
        '3x4 şəkil',
        'sənəd şəkli',
        'viza şəkli',
        'şəxsiyyət vəsiqəsi şəkli',
        'pasport foto ölçüsü',
      ],
    },
    'rotate-image': {
      name: 'Şəkli döndər',
      summary: 'Şəkli 90 dərəcə və ya istənilən bucaqla döndərin.',
      keywords: ['şəkil döndər', 'foto döndər', 'şəkli çevir', 'sekil dondur'],
    },
    'flip-image': {
      name: 'Şəkli güzgülə',
      summary: 'Şəkli üfüqi və ya şaquli güzgüdəki kimi çevirin.',
      keywords: ['şəkil güzgü', 'foto güzgüləmə', 'şəkli tərsinə çevir', 'güzgü effekti'],
    },
    'exif-remover': {
      name: 'EXIF silici',
      summary: 'Fotodakı məkan, kamera və digər gizli məlumatı yenidən yadda saxlamadan silin.',
      keywords: ['exif sil', 'metadata sil', 'fotodan gps sil', 'məkan məlumatını sil', 'foto məxfiliyi'],
    },
    'exif-viewer': {
      name: 'EXIF baxıcı',
      summary: 'Fotoda gizli olan kamera, tarix, ayarlar və GPS məkanını görün.',
      keywords: ['foto metadata', 'şəkil məlumatı', 'exif məlumatı', 'foto hardan çəkilib', 'exif oxu'],
    },
    'svg-to-png': {
      name: 'SVG PNG-yə çevir',
      summary: 'SVG-ni istənilən ölçüdə şəffaflıqla PNG-yə çevirin.',
      keywords: ['svg png', 'svg çevir', 'svg-dən png', 'svg to png', 'svg şəkil'],
    },
    'svg-to-jpg': {
      name: 'SVG JPG-ə çevir',
      summary: 'SVG-ni istənilən ölçüdə JPG-ə çevirin.',
      keywords: ['svg jpg', 'svg jpeg', 'svg-dən jpg', 'svg to jpg'],
    },
    'favicon-generator': {
      name: 'Favicon generatoru',
      summary: 'Bir şəkildən tam favicon dəsti düzəltin: ICO, PNG, manifest və HTML.',
      keywords: [
        'favicon düzəlt',
        'favicon yarat',
        'png favicon',
        'sayt ikonu',
        'apple touch icon',
        'favicon.ico',
      ],
    },
    'remove-background': {
      name: 'Fon silici',
      summary: 'Fotonun fonunu cihazınızda süni intellektlə silin. Şəffaf PNG, yeni rəng və ya bulanıqlıq.',
      keywords: ['fonu sil', 'şəffaf fon', 'fon təmizlə', 'remove bg', 'şəkil fonunu sil', 'fonu dəyiş'],
    },
    'image-to-text': {
      name: 'Şəkildən mətn (OCR)',
      summary: 'Foto və skrinşotlardakı mətni 17 dildə cihazınızda kopyalayın.',
      keywords: [
        'şəkildən mətn',
        'foto mətn',
        'ocr',
        'skrinşotdan mətn',
        'mətn tanıma',
        'şəkildən yazı çıxar',
      ],
    },
    'image-upscaler': {
      name: 'Şəkil böyüdücü',
      summary: 'Şəkilləri cihazınızda süni intellektlə 2 və ya 4 dəfə böyütün.',
      keywords: [
        'şəkil böyüt',
        'keyfiyyəti artır',
        'foto yaxşılaşdır',
        'ai upscale',
        'şəkil keyfiyyətini artır',
      ],
    },
    // Video & Audio
    'video-converter': {
      name: 'Video çevirici',
      summary: 'Videonu brauzerdə MP4, WebM, MOV və ya MKV-yə çevirin. Heç nə yüklənmir.',
      keywords: [
        'video çevir',
        'video formatını dəyiş',
        'video format çevirici',
        'mp4 webm mov',
        'video cevirici',
      ],
    },
    'mov-to-mp4': {
      name: 'MOV MP4-ə çevir',
      summary: 'iPhone və QuickTime MOV videolarını hər yerdə işləyən MP4-ə çevirin.',
      keywords: ['mov mp4', 'mov çevir', 'iphone video mp4', 'quicktime mp4', 'mov to mp4'],
    },
    'mp4-to-webm': {
      name: 'MP4 WebM-ə çevir',
      summary: 'MP4-ü saytlar üçün nəzərdə tutulmuş kiçik video formatı WebM-ə çevirin.',
      keywords: ['mp4 webm', 'mp4-dən webm', 'webm çevirici', 'mp4 to webm'],
    },
    'webm-to-mp4': {
      name: 'WebM MP4-ə çevir',
      summary: 'WebM video və ekran qeydlərini istənilən pleyer üçün MP4-ə çevirin.',
      keywords: ['webm mp4', 'webm çevir', 'webm-dən mp4', 'webm to mp4'],
    },
    'mkv-to-mp4': {
      name: 'MKV MP4-ə çevir',
      summary: 'MKV videolarını telefon və televizorda açılsın deyə MP4-ə çevirin.',
      keywords: ['mkv mp4', 'mkv çevir', 'mkv-dən mp4', 'matroska mp4', 'mkv to mp4'],
    },
    'mute-video': {
      name: 'Videonun səsini sil',
      summary: 'Videodan səsi silin, təsvir olduğu kimi qalsın.',
      keywords: [
        'videonun səsini sil',
        'videodan səs çıxar',
        'səssiz video',
        'video səsini söndür',
        'səssiz et',
      ],
    },
    'extract-audio': {
      name: 'Videodan səs çıxar',
      summary: 'Videonun səsini M4A, WAV və ya OGG kimi saxlayın.',
      keywords: ['videodan səs', 'video mp3', 'mp4 mp3', 'video səsə çevir', 'videodan musiqi çıxar'],
    },
    'mp4-to-wav': {
      name: 'MP4 WAV-a çevir',
      summary: 'MP4 videonun səsini sıxılmamış WAV faylı kimi saxlayın.',
      keywords: ['mp4 wav', 'video wav', 'mov wav', 'wav çıxar', 'mp4 to wav'],
    },
    'audio-converter': {
      name: 'Səs çevirici',
      summary: 'Səsi M4A, WAV, OGG və WebM audio arasında çevirin.',
      keywords: ['audio çevir', 'səs formatını dəyiş', 'wav çevirici', 'səs çevirici', 'audio cevirici'],
    },
    'm4a-to-wav': {
      name: 'M4A WAV-a çevir',
      summary: 'M4A və AAC səsi montaj üçün WAV-a çevirin.',
      keywords: ['m4a wav', 'aac wav', 'm4a çevir', 'm4a to wav'],
    },
    'wav-to-m4a': {
      name: 'WAV M4A-ya çevir',
      summary: 'WAV qeydlərini kiçik M4A fayllarına sıxışdırın.',
      keywords: ['wav m4a', 'wav aac', 'wav sıxışdır', 'wav to m4a'],
    },
    'rotate-video': {
      name: 'Videonu döndər',
      summary: 'Videonu brauzerdə 90, 180 və ya 270 dərəcə döndərin, ya da güzgüləyin.',
      keywords: ['video döndər', 'mp4 döndər', 'yan çəkilmiş video', 'videonu çevir', 'video güzgü'],
    },
    'crop-video': {
      name: 'Video kadrını kəs',
      summary: 'Videonu sosial paylaşımlar üçün kvadrat, şaquli 9:16, 16:9 və ya 4:5-ə kəsin.',
      keywords: ['video kəs', 'kvadrat video', 'instagram üçün video kəs', 'şaquli video', '9:16'],
    },
    'resize-video': {
      name: 'Videonun ölçüsünü dəyiş',
      summary: 'Faylı kiçiltmək üçün videonu 1080p, 720p və ya 480p-yə qədər kiçildin.',
      keywords: ['video ölçüsü', 'video həll dəyiş', 'video kiçilt', '720p', '1080p'],
    },
    'change-video-speed': {
      name: 'Video sürətini dəyiş',
      summary: 'Videonu sürətləndirin və ya yavaşıtın: yarım sürətdən 4 dəfəyə qədər.',
      keywords: ['videonu sürətləndir', 'videonu yavaşıt', 'video sürəti', 'sürətli video', 'slow motion'],
    },
    'normalize-audio': {
      name: 'Səsi normallaşdır',
      summary: 'Səs və ya videonun gurluğunu bərabərləşdirin, pik tam şkalanın bir az altında qalsın.',
      keywords: ['səs normallaşdır', 'səsi gurlaşdır', 'gurluq', 'audio normalizer'],
    },
    'change-audio-volume': {
      name: 'Səsin gurluğunu dəyiş',
      summary: 'Səsi və ya videonu sakitdən 300%-ə qədər gur edin və ya aşağı salın.',
      keywords: ['səsi artır', 'səs gurluğu', 'videonun səsini artır', 'səsi azalt', 'ses artir'],
    },
    'stereo-to-mono': {
      name: 'Stereo monoya çevir',
      summary: 'Stereo səsi tək kanala salın.',
      keywords: ['stereo mono', 'mono səs', 'kanalları birləşdir', 'stereo to mono'],
    },
    'compress-video': {
      name: 'Video sıxışdır',
      summary: 'Videonu brauzerdə keyfiyyət hazır ayarı ilə xeyli kiçiltin.',
      keywords: [
        'video sixisdir',
        'video həcmini azalt',
        'video kiçilt',
        'video kompressor',
        'video compress',
      ],
    },
    'compress-video-to-size': {
      name: 'Videonu ölçüyə sıxışdır',
      summary: '25 MB kimi ölçü seçin, videonu ondan aşağı sığacaq qədər kiçildək.',
      keywords: ['videonu ölçüyə sal', 'video mb-a endir', 'hədəf ölçü video', 'video həcmi seç'],
    },
    'compress-video-to-10mb': {
      name: 'Videonu 10 MB-a sıxışdır',
      summary: 'Videonu 10 MB-dan aşağı salın ki, çatlarda və forumlarda göndərilsin.',
      keywords: ['video 10mb', 'discord video ölçüsü', 'video 10 mb-a endir', '10 mb video sixisdir'],
    },
    'compress-video-to-25mb': {
      name: 'Videonu 25 MB-a sıxışdır',
      summary: 'Videonu 25 MB-dan aşağı salın ki, e-poçta sığsın.',
      keywords: [
        'video 25mb',
        'e-poçt video ölçüsü',
        'gmail video',
        'video 25 mb-a endir',
        '25 mb video sixisdir',
      ],
    },
    'trim-video': {
      name: 'Videonu kəs',
      summary: 'Videonun əvvəl və sonunu kəsin, mümkünsə keyfiyyət itirmədən.',
      keywords: ['video kəs', 'video kəsmə', 'video qısalt', 'videodan parça kəs', 'video trim'],
    },
    'video-to-gif': {
      name: 'Videonu GIF-ə çevir',
      summary: 'Klipi animasiyalı GIF-ə çevirin. Başlanğıc, uzunluq, sürət və ölçünü seçin.',
      keywords: ['video gif', 'gif düzəlt', 'videodan gif', 'gif yarat', 'video to gif'],
    },
    'mp4-to-gif': {
      name: 'MP4 GIF-ə çevir',
      summary: 'MP4 videonu brauzerdə animasiyalı GIF-ə çevirin.',
      keywords: ['mp4 gif', 'mp4-dən gif', 'gif düzəldici', 'mp4 to gif'],
    },
    'mov-to-gif': {
      name: 'MOV GIF-ə çevir',
      summary: 'iPhone MOV klipini animasiyalı GIF-ə çevirin.',
      keywords: ['mov gif', 'mov-dan gif', 'iphone video gif', 'mov to gif'],
    },
    'webm-to-gif': {
      name: 'WebM GIF-ə çevir',
      summary: 'WebM video və ya ekran qeydini animasiyalı GIF-ə çevirin.',
      keywords: ['webm gif', 'webm-dən gif', 'ekran qeydi gif', 'webm to gif'],
    },
    'video-to-images': {
      name: 'Videodan şəkillər',
      summary: 'Video kadrlarını PNG, JPG və ya WebP kimi saxlayın: biri, bir neçəsi və ya saniyələrlə.',
      keywords: ['videodan kadr çıxar', 'video kadrları', 'video jpg', 'videodan şəkil', 'video png'],
    },
    'audio-trimmer': {
      name: 'Səs kəsici',
      summary: 'Səsi dalğa üzərində kəsin, başlanğıca və sona yumşaq keçid əlavə edin. Heç nə yüklənmir.',
      keywords: ['mp3 kəs', 'səs kəs', 'musiqi kəs', 'zəng səsi düzəlt', 'audio kəsici', 'mahnı kəs'],
    },
    'audio-fade': {
      name: 'Səsə fade əlavə et',
      summary: 'Səsi əvvəldə yavaş-yavaş yüksəltin, sonda azaltın, dalğa sizə yol göstərir.',
      keywords: ['səs azalt', 'musiqi fade', 'fade in out', 'səs yumşaq keçid', 'audio fade'],
    },
    'speech-to-text': {
      name: 'Nitqdən mətn',
      summary: 'Mühazirə, səs qeydi və videoları vaxt işarələri ilə mətnə çevirin. Cihazınızda işləyir.',
      keywords: [
        'səsi mətnə çevir',
        'audio mətn',
        'video mətn',
        'mühazirə yazıya çevir',
        'səs tanıma',
        'altyazı',
      ],
    },
    'voice-recorder': {
      name: 'Səs yazıcı',
      summary: 'Mikrofonla səsinizi qeyd edin və endirin. Heç nə yüklənmir.',
      keywords: ['səs yaz', 'səs yazıcı', 'onlayn mikrofon', 'diktofon', 'audio yazıcı'],
    },
    'screen-recorder': {
      name: 'Ekran yazıcı',
      summary: 'Ekranınızı, pəncərəni və ya tabı istəsəniz səslə qeyd edin.',
      keywords: ['ekran yaz', 'ekran videosu', 'ekran qeydi', 'tab yaz', 'ekran yazıcı'],
    },
    'webcam-recorder': {
      name: 'Veb kamera yazıcı',
      summary: 'Kamera və mikrofonla video çəkin və endirin.',
      keywords: ['kamera yaz', 'veb kamera', 'onlayn video yazıcı', 'kamera ilə video'],
    },
    // Convert & Archive
    'zip-files': {
      name: 'Faylları ZIP et',
      summary: 'Fayl və qovluqları brauzerdə ZIP arxivinə yığın.',
      keywords: ['zip düzəlt', 'zip yarat', 'faylları sıxışdır', 'qovluğu zip et', 'zip arxiv'],
    },
    'unzip-files': {
      name: 'ZIP aç',
      summary: 'ZIP-i açın, içindəkilərə baxın və yalnız istədiyiniz faylları saxlayın.',
      keywords: ['zip aç', 'zip çıxar', 'zip arxivini aç', 'unzip online', 'zip baxıcı'],
    },
    'gzip-compress': {
      name: 'Gzip sıxışdırıcı',
      summary: 'İstənilən faylı brauzerin daxili gzip-i ilə .gz formatına sıxışdırın.',
      keywords: ['gzip online', 'gz sıxışdır', 'gz yarat', 'gzip fayl'],
    },
    'gunzip-file': {
      name: 'Gunzip (.gz aç)',
      summary: '.gz fayllarını brauzerdə açın.',
      keywords: ['gz aç', 'gz çıxar', 'ungzip', 'gz fayl aç'],
    },
    // Writing
    'word-counter': {
      name: 'Söz sayğacı',
      summary: 'Yazdıqca söz, simvol, cümlə və oxuma vaxtını sayın.',
      keywords: ['söz say', 'söz sayı', 'mətndə söz sayı', 'cümlə say', 'abzas say', 'soz sayi'],
    },
    'character-counter': {
      name: 'Simvol sayğacı',
      summary: 'Simvolları boşluqlu və boşluqsuz sayın, platforma limitlərini yoxlayın.',
      keywords: ['simvol say', 'hərf say', 'hərf sayı', 'simvol sayı', 'instagram limit', 'sms uzunluğu'],
    },
    'readability-score': {
      name: 'Oxunaqlılıq göstəricisi',
      summary: 'Mətn üçün Flesch oxunaqlılığı, səviyyə və məchul növ göstəriciləri.',
      keywords: ['oxunaqlılıq', 'flesch', 'oxu səviyyəsi', 'mətn çətinliyi', 'gunning fog'],
    },
    'keyword-density-checker': {
      name: 'Açar söz sıxlığı',
      summary: 'Mətndə ən çox təkrarlanan söz və ifadələri və sayını görün.',
      keywords: ['açar söz sıxlığı', 'söz tezliyi', 'söz sayğacı seo', 'ifadə tezliyi', 'seo mətn'],
    },
    'reading-time-calculator': {
      name: 'Oxuma vaxtı hesablayıcı',
      summary: 'Mətnin səssiz oxunması və ucadan danışılması nə qədər çəkir.',
      keywords: ['oxuma vaxtı', 'çıxış müddəti', 'nitq müddəti', 'mətn oxuma vaxtı'],
    },
    'case-converter': {
      name: 'Böyük-kiçik hərf çevirici',
      summary: 'BÖYÜK, kiçik, Başlıq, Cümlə, camelCase, snake_case və s. bir yerdə.',
      keywords: [
        'böyük hərf',
        'kiçik hərf',
        'hərf dəyiş',
        'registr dəyiş',
        'mətn registri',
        'böyük kiçik hərf',
      ],
    },
    'uppercase-converter': {
      name: 'Böyük hərflərə çevir',
      summary: 'İstənilən mətni BÜTÜN BÖYÜK HƏRFLƏRƏ çevirin.',
      keywords: ['böyük hərf', 'böyük hərflə yaz', 'caps lock', 'bütün hərflər böyük'],
    },
    'lowercase-converter': {
      name: 'Kiçik hərflərə çevir',
      summary: 'İstənilən mətni tamam kiçik hərflərə çevirin.',
      keywords: ['kiçik hərf', 'kiçik hərflə yaz', 'hamısı kiçik hərf', 'kicik herf'],
    },
    'title-case-converter': {
      name: 'Başlıq hərfləri çevirici',
      summary: 'Başlığı üslub qaydalarının tələb etdiyi kimi böyük hərflə yazın.',
      keywords: ['başlıq hərfləri', 'başlığı böyük hərflə', 'title case', 'hər söz böyük hərflə'],
    },
    'sentence-case-converter': {
      name: 'Cümlə hərfləri çevirici',
      summary: 'Mətni düzəldin ki, hər cümlənin yalnız ilk sözü böyük hərflə olsun.',
      keywords: ['caps lock düzəlt', 'cümləni böyük hərflə başlat', 'cümlə hərfləri', 'sentence case'],
    },
    'camel-case-converter': {
      name: 'camelCase çevirici',
      summary: 'Sözləri və ya identifikatorları camelCase formasına çevirin.',
      keywords: ['camelcase', 'pascal case', 'dəyişən adı', 'camel case'],
    },
    'snake-case-converter': {
      name: 'snake_case çevirici',
      summary: 'Sözləri və ya identifikatorları snake_case və ya CONSTANT_CASE formasına çevirin.',
      keywords: ['snake_case', 'alt xətt', 'constant case', 'snake case'],
    },
    'kebab-case-converter': {
      name: 'kebab-case çevirici',
      summary: 'Sözləri və ya identifikatorları kebab-case formasına çevirin.',
      keywords: ['kebab-case', 'kebab case', 'defis ilə yaz', 'tire case'],
    },
    'text-diff-checker': {
      name: 'Mətn fərqi yoxlayıcı',
      summary: 'İki mətni yan-yana müqayisə edin, əlavə və silinən hər sətri görün.',
      keywords: [
        'mətn müqayisə',
        'iki mətn fərqi',
        'fərqləri tap',
        'diff',
        'mətnləri müqayisə et',
        'sənəd müqayisə',
      ],
    },
    'lorem-ipsum-generator': {
      name: 'Lorem Ipsum generatoru',
      summary: 'Bir kliklə yer tutucu abzas, cümlə, söz və ya siyahı yaradın.',
      keywords: ['lorem ipsum', 'yer tutucu mətn', 'nümunə mətn', 'dummy text', 'lipsum'],
    },
    'markdown-editor': {
      name: 'Markdown redaktor',
      summary: 'Markdown yazın, canlı önizləmə görün, təmiz HTML kopyalayın və ya endirin.',
      keywords: ['markdown önizləmə', 'md redaktor', 'markdown baxıcı', 'markdown online', 'canlı önizləmə'],
    },
    'markdown-to-html': {
      name: 'Markdown HTML-ə çevir',
      summary: 'Markdown-u hər yerə yapışdıra biləcəyiniz təmiz və təhlükəsiz HTML-ə çevirin.',
      keywords: ['markdown html', 'md html', 'markdown çevir', 'markdown to html'],
    },
    'markdown-toc-generator': {
      name: 'Markdown məzmun cədvəli',
      summary: 'Markdown başlıqlarından keçidli məzmun cədvəli yaradın.',
      keywords: ['məzmun cədvəli', 'toc', 'readme məzmunu', 'markdown toc'],
    },
    'citation-generator': {
      name: 'İstinad generatoru',
      summary: 'Kitab, sayt, məqalə və ya videoya APA, MLA, Chicago və ya Harvard ilə istinad edin.',
      keywords: [
        'istinad yarat',
        'ədəbiyyat siyahısı',
        'mənbə göstər',
        'istifadə olunmuş ədəbiyyat',
        'bibliografiya',
        'istinad formatı',
      ],
    },
    'apa-citation-generator': {
      name: 'APA istinad generatoru',
      summary: 'APA 7-ci nəşr ədəbiyyat siyahısı və mətndaxili istinadlar yaradın.',
      keywords: ['apa 7', 'apa format', 'apa istinad', 'apa ədəbiyyat siyahısı'],
    },
    'mla-citation-generator': {
      name: 'MLA istinad generatoru',
      summary: 'MLA 9-cu nəşr ədəbiyyat siyahısı və mətndaxili istinadlar yaradın.',
      keywords: ['mla 9', 'mla format', 'mla istinad', 'mla works cited'],
    },
    'chicago-citation-generator': {
      name: 'Chicago istinad generatoru',
      summary: 'Chicago 17-ci nəşr biblioqrafiya yazıları və qeydləri yaradın.',
      keywords: ['chicago üslubu', 'turabian', 'chicago istinad', 'haşiyə', 'chicago format'],
    },
    'harvard-referencing-generator': {
      name: 'Harvard istinad generatoru',
      summary: 'Harvard üslubunda ədəbiyyat siyahısı və mətndaxili istinadlar yaradın.',
      keywords: ['harvard üslubu', 'harvard istinad', 'harvard format', 'harvard referencing'],
    },
    'bibliography-manager': {
      name: 'Biblioqrafiya meneceri',
      summary: 'İstinadları cihazınızda saxlayın, sıralayın, BibTeX və ya RIS ixrac edin.',
      keywords: ['bibtex', 'ris', 'zotero import', 'mənbə meneceri', 'ədəbiyyat meneceri'],
    },
    'remove-duplicate-lines': {
      name: 'Təkrarlanan sətirləri sil',
      summary: 'Siyahıdan təkrar sətirləri silin, hər birinin ilkini saxlayın.',
      keywords: [
        'təkrarları sil',
        'təkrar sətirləri sil',
        'unikal sətirlər',
        'dublikatları sil',
        'dublikat sil',
      ],
    },
    'sort-lines': {
      name: 'Sətirləri sırala',
      summary: 'Sətirləri A-dan Z-yə, rəqəmə və ya uzunluğa görə artan və ya azalan sıralayın.',
      keywords: ['əlifba sırası', 'siyahı sırala', 'sətirləri düz', 'əlifba ilə sırala', 'sirala'],
    },
    'shuffle-lines': {
      name: 'Sətirləri qarışdır',
      summary: 'Siyahının sətirlərini təsadüfi ardıcıllığa salın.',
      keywords: ['siyahını qarışdır', 'təsadüfi sıra', 'sətirləri qarışdır', 'random sıra'],
    },
    'reverse-lines': {
      name: 'Sətirləri tərsinə çevir',
      summary: 'Siyahını tərsinə çevirin ki, son sətir birinci olsun.',
      keywords: ['siyahını tərsinə çevir', 'tərs sıra', 'sətirləri tərsinə'],
    },
    'remove-empty-lines': {
      name: 'Boş sətirləri sil',
      summary: 'İstənilən mətndən boş sətirləri silin.',
      keywords: ['boş sətirləri sil', 'boş sətir təmizlə', 'boşluqları sil', 'boş sətir sil'],
    },
    'add-line-numbers': {
      name: 'Sətir nömrəsi əlavə et',
      summary: 'Mətnin hər sətrinin qarşısına nömrə qoyun.',
      keywords: ['sətirləri nömrələ', 'nömrəli siyahı', 'sətir nömrəsi', 'nömrələmə'],
    },
    'find-and-replace': {
      name: 'Tap və əvəz et',
      summary: 'Mətni toplu əvəz edin, istəsəniz müntəzəm ifadələrlə.',
      keywords: ['axtar və əvəz et', 'toplu əvəzləmə', 'regex əvəz', 'mətn əvəz et', 'tap dəyiş'],
    },
    'text-cleaner': {
      name: 'Mətn təmizləyici',
      summary: 'Artıq boşluq və boş sətirləri silin, HTML-i təmizləyin, əyri dırnaqları düzəltin.',
      keywords: [
        'mətn təmizlə',
        'artıq boşluqları sil',
        'html teqlərini sil',
        'mətni düzəlt',
        'boşluq silici',
      ],
    },
    'email-extractor': {
      name: 'E-poçt çıxarıcı',
      summary: 'İstənilən mətndən bütün e-poçt ünvanlarını çıxarın.',
      keywords: ['e-poçt çıxar', 'email çıxar', 'e-poçt ünvanlarını tap', 'emailləri tap', 'mətndən email'],
    },
    'url-extractor': {
      name: 'URL çıxarıcı',
      summary: 'İstənilən mətndən bütün keçidləri çıxarın.',
      keywords: ['url çıxar', 'linkləri çıxar', 'keçidləri tap', 'mətndən link', 'link çıxarıcı'],
    },
    'number-extractor': {
      name: 'Rəqəm çıxarıcı',
      summary: 'İstənilən mətndən bütün rəqəmləri çıxarın.',
      keywords: ['rəqəm çıxar', 'ədədləri çıxar', 'mətndən rəqəm', 'rəqəmləri tap'],
    },
    'hashtag-extractor': {
      name: 'Hashtag çıxarıcı',
      summary: 'İstənilən mətndən bütün hashtagları çıxarın.',
      keywords: ['hashtag çıxar', 'heşteq çıxar', 'hashtagları tap', 'mətndən hashtag'],
    },
    'phone-number-extractor': {
      name: 'Telefon nömrəsi çıxarıcı',
      summary: 'İstənilən mətndən bütün telefon nömrələrini çıxarın.',
      keywords: ['telefon nömrəsi çıxar', 'nömrələri tap', 'mətndən telefon', 'telefon çıxarıcı'],
    },
    'fancy-text-generator': {
      name: 'Gözəl mətn generatoru',
      summary: 'Mətninizi qalın, əl yazısı, dairəli və digər Unicode şriftlərlə bio üçün dəyişdirin.',
      keywords: [
        'gözəl yazı',
        'şrift yaradıcı',
        'instagram şriftləri',
        'unicode mətn',
        'fancy text',
        'qəşəng yazı',
      ],
    },
    'bold-text-generator': {
      name: 'Qalın mətn generatoru',
      summary: 'İstənilən bio və ya paylaşıma yapışdıra biləcəyiniz qalın mətn düzəltin.',
      keywords: ['qalın yazı', 'qalın şrift', 'bold text', 'unicode qalın'],
    },
    'upside-down-text': {
      name: 'Tərsinə çevrilmiş mətn',
      summary: 'Mətninizi Unicode simvollarla başaşağı çevirin.',
      keywords: ['tərs yazı', 'başaşağı yazı', 'mətni tərsinə çevir', 'upside down text'],
    },
    'strikethrough-text-generator': {
      name: 'Üstündən xətt çəkilmiş mətn',
      summary: 'Mətnin üstündən hər yerdə işləyən xətt çəkin.',
      keywords: ['üstündən xətt çək', 'xətt çəkilmiş yazı', 'strikethrough', 'kəsik yazı'],
    },
    'slug-generator': {
      name: 'Slug generatoru',
      summary: 'Başlığı təmiz URL slug-ına çevirin.',
      keywords: ['url slug', 'slug düzəlt', 'permalink', 'slugify', 'seo url'],
    },
    'number-to-words': {
      name: 'Rəqəmi sözlə yaz',
      summary: 'İstənilən ədədi ingilis dilində sözlərlə yazın, sıra ədədləri ilə.',
      keywords: [
        'rəqəmi sözlə yaz',
        'ədədi yazıya çevir',
        'rəqəm yazıya',
        'number to words',
        'rəqəmlə sözlə',
      ],
    },
    'amount-in-words': {
      name: 'Məbləği sözlə yaz',
      summary: 'Pul məbləğini sözlə yazın, çek və hesab-fakturalar üçün.',
      keywords: [
        'məbləği sözlə yaz',
        'pul məbləği yazı ilə',
        'məbləğ yazıya',
        'çek məbləği',
        'sumanı sözlə yaz',
      ],
    },
    'text-summarizer': {
      name: 'Mətn xülasəsi',
      summary: 'Uzun mətnin əsas cümlələrini seçin, oflayn və süni intellektsiz.',
      keywords: ['mətn xülasə', 'mətni qısalt', 'xülasə çıxar', 'mətn qısalt', 'tldr'],
    },
    'spell-checker': {
      name: 'İmla və qrammatika yoxlayıcı',
      summary: 'Mətninizi heç yerə göndərmədən orfoqrafiya və sadə qrammatika səhvlərini tapın.',
      keywords: ['imla yoxla', 'orfoqrafiya', 'qrammatika yoxla', 'yazı səhvləri', 'mətn yoxla'],
    },
    'text-to-handwriting': {
      name: 'Mətni əl yazısına çevir',
      summary: 'Klaviaturada yazılmış mətni əl yazılı dəftər səhifələrinə çevirin və PDF kimi saxlayın.',
      keywords: ['əl yazısı', 'əl yazısı yaradıcı', 'dəftər kağızı', 'tapşırıq yazısı', 'mətn əl yazısı'],
    },
    // LaTeX
    'latex-editor': {
      name: 'LaTeX redaktor',
      summary: 'LaTeX yazın və brauzerdə həqiqi PDF tərtib edin, heç nə yüklənmir.',
      keywords: [
        'latex online',
        'overleaf alternativi',
        'latex tərtib et',
        'xelatex',
        'pdflatex',
        'tex redaktor',
      ],
    },
    'latex-equation-editor': {
      name: 'LaTeX və tənlik redaktoru',
      summary: 'Tənlikləri canlı önizləmə ilə yazın, PNG və ya SVG ixrac edin.',
      keywords: ['katex', 'riyazi tənlik', 'latex önizləmə', 'tənlik yaz', 'düstur redaktoru'],
    },
    // Study
    'gpa-calculator': {
      name: 'GPA kalkulyatoru',
      summary: 'Semestr GPA-nı kreditlərlə 4.0, 5.0 və ya Britaniya şkalası üzrə hesablayın.',
      keywords: ['gpa hesabla', 'ortalama bal', 'semestr gpa', 'gpa hesablama', 'orta bal hesabla'],
    },
    'grade-calculator': {
      name: 'Qiymət kalkulyatoru',
      summary: 'Çəkili tapşırıq, test və imtahanlardan kurs qiymətini tapın.',
      keywords: ['qiymət hesabla', 'kurs qiyməti', 'çəkili orta', 'fənn qiyməti', 'bal hesablama'],
    },
    'final-grade-calculator': {
      name: 'Final imtahan kalkulyatoru',
      summary: 'Hədəf qiymətə çatmaq üçün final imtahanında neçə bal lazımdır, görün.',
      keywords: [
        'final imtahan balı',
        'imtahandan neçə bal lazımdır',
        'imtahan qiyməti hesabla',
        'final bal',
      ],
    },
    'cumulative-gpa-calculator': {
      name: 'Ümumi GPA kalkulyatoru',
      summary: 'Əvvəlki GPA-nı bu semestrlə birləşdirin, yeni ümumi GPA-nı tapın.',
      keywords: ['cgpa hesabla', 'ümumi gpa', 'yekun gpa', 'toplam gpa'],
    },
    'weighted-gpa-calculator': {
      name: 'Çəkili GPA kalkulyatoru',
      summary: 'Honors və AP fənlərini 5.0 şkalası ilə sayın.',
      keywords: ['ap gpa', 'honors gpa', '5.0 şkala', 'çəkili gpa'],
    },
    'percentage-to-gpa-converter': {
      name: 'Faizi GPA-ya çevir',
      summary: 'Faiz balını hərfli qiymətə və 4.0 şkalasında bala çevirin.',
      keywords: ['faiz gpa', 'bal gpa çevir', 'faizi hərfli qiymətə', 'qiymət çevirmə'],
    },
    'cgpa-to-percentage-calculator': {
      name: 'CGPA faizə çevirici',
      summary: '10 ballıq CGPA-nı faizə və geri çevirin.',
      keywords: ['cgpa faiz', 'faiz cgpa', 'cgpa-ni faizə çevir', 'cbse cgpa'],
    },
    flashcards: {
      name: 'Flaş kartlar',
      summary: 'Dəstələr yaradın və aralıqlı təkrarla öyrənin. Kartlar cihazınızda qalır.',
      keywords: [
        'flashcard',
        'aralıqlı təkrar',
        'anki alternativi',
        'öyrənmə kartları',
        'fsrs',
        'yadda saxla',
      ],
    },
    'words-to-pages-calculator': {
      name: 'Sözdən səhifəyə kalkulyator',
      summary: 'Söz sayı şrift və sətir aralığına görə neçə səhifə tutur.',
      keywords: ['söz səhifə', '1000 söz neçə səhifədir', 'esse uzunluğu', 'səhifə sayı hesabla'],
    },
    'typing-speed-test': {
      name: 'Yazma sürəti testi',
      summary: 'Yazma sürətinizi dəqiqədə söz və dəqiqliklə ölçün.',
      keywords: ['yazı sürəti', 'çap sürəti testi', 'klaviatura testi', 'wpm test', 'sürətli yazı'],
    },
    'resume-builder': {
      name: 'CV hazırlayıcı',
      summary: 'Şablonlardan CV hazırlayın, canlı önizləmə ilə PDF kimi saxlayın.',
      keywords: ['cv hazırla', 'cv yarat', 'cv düzəlt', 'rezyume', 'cv şablon', 'cv maker'],
    },
    'class-timetable-maker': {
      name: 'Dərs cədvəli hazırlayıcı',
      summary: 'Həftəlik cədvəlinizi düzün və şəkil və ya PDF kimi ixrac edin.',
      keywords: ['dərs cədvəli', 'cədvəl düzəlt', 'həftəlik plan', 'dərs proqramı'],
    },
    'assignment-tracker': {
      name: 'Tapşırıq və son tarix izləyici',
      summary: 'Tapşırıq və son tarixləri öz cihazınızda izləyin.',
      keywords: ['ev tapşırığı planlayıcı', 'son tarix izləyici', 'tələbə planlayıcısı', 'tapşırıq siyahısı'],
    },
    'cover-letter-builder': {
      name: 'Motivasiya məktubu hazırlayıcı',
      summary: 'Şablonu doldurun və motivasiya məktubunu PDF kimi saxlayın.',
      keywords: ['motivasiya məktubu', 'cover letter', 'müşayiət məktubu', 'məktub şablonu'],
    },
    'chemical-equation-balancer': {
      name: 'Kimyəvi tənlik tarazlayıcı',
      summary: 'Kimyəvi tənlikləri tarazlayın və molyar kütləni hesablayın.',
      keywords: ['kimyəvi tənlik', 'tənliyi tarazla', 'molyar kütlə', 'stexiometriya', 'reaksiya tənliyi'],
    },
    'periodic-table': {
      name: 'Dövri cədvəl',
      summary: 'Tələbələrin axtardığı məlumatlarla interaktiv dövri cədvəl.',
      keywords: ['mendeleyev cədvəli', 'kimyəvi elementlər', 'atom kütləsi', 'kimya cədvəli', 'dövri sistem'],
    },
    // Calculators
    'unit-converter': {
      name: 'Ölçü vahidi çevirici',
      summary: 'Uzunluq, çəki, temperatur, sahə, həcm, sürət, data və daha çoxunu çevirin.',
      keywords: ['vahid çevirici', 'ölçü çevir', 'metrik inglis', 'vahidləri çevir', 'olcu cevirici'],
    },
    'length-converter': {
      name: 'Uzunluq çevirici',
      summary: 'Metr, fut, düym, mil, kilometr və digər vahidlər arasında çevirin.',
      keywords: ['məsafə çevirici', 'km mil', 'fut metr', 'sm düym', 'uzunluq çevir'],
    },
    'weight-converter': {
      name: 'Çəki çevirici',
      summary: 'Kiloqram, funt, unsiya, stoun və ton arasında çevirin.',
      keywords: ['kütlə çevirici', 'kq funt', 'funt kq', 'çəki çevir', 'kg lbs'],
    },
    'temperature-converter': {
      name: 'Temperatur çevirici',
      summary: 'Selsi, Farenheyt, Kelvin və Rankin arasında çevirin.',
      keywords: ['selsi farenheyt', 'farenheyt selsi', 'kelvin', 'dərəcə çevir', 'temperatur çevir'],
    },
    'area-converter': {
      name: 'Sahə çevirici',
      summary: 'Kvadrat metr, akr, hektar və kvadrat fut arasında çevirin.',
      keywords: ['kvadrat metr', 'hektar sot', 'akr hektar', 'sahə çevir', 'kv m'],
    },
    'volume-converter': {
      name: 'Həcm çevirici',
      summary: 'Litr, qallon, fincan, millilitr və digərləri arasında çevirin.',
      keywords: ['maye çevirici', 'fincan ml', 'qallon litr', 'mətbəx ölçüləri', 'həcm çevir'],
    },
    'speed-converter': {
      name: 'Sürət çevirici',
      summary: 'km/saat, mil/saat, m/s, düyün və Max arasında çevirin.',
      keywords: ['km saat mil', 'mil saat km', 'düyün', 'sürət çevir', 'kmh mph'],
    },
    'data-size-converter': {
      name: 'Məlumat ölçüsü çevirici',
      summary: 'Bit, bayt, KB, MB, GB, TB və ikili KiB, MiB, GiB arasında çevirin.',
      keywords: ['mb gb', 'gb mb', 'fayl ölçüsü çevirici', 'yaddaş çevirici', 'bayt çevir'],
    },
    'pressure-converter': {
      name: 'Təzyiq çevirici',
      summary: 'Paskal, bar, psi, atmosfer və mm civə sütunu arasında çevirin.',
      keywords: ['psi bar', 'bar psi', 'təzyiq çevir', 'atmosfer paskal'],
    },
    'energy-converter': {
      name: 'Enerji çevirici',
      summary: 'Coul, kalori, kVt·saat və BTU arasında çevirin.',
      keywords: ['kalori coul', 'kvt saat coul', 'enerji çevir', 'kaloriyi coula çevir'],
    },
    'time-converter': {
      name: 'Zaman vahidi çevirici',
      summary: 'Saniyə, dəqiqə, saat, gün, həftə və il arasında çevirin.',
      keywords: ['saat dəqiqə', 'gün saat', 'saniyə çevirici', 'zaman çevir', 'vaxt çevir'],
    },
    'angle-converter': {
      name: 'Bucaq çevirici',
      summary: 'Dərəcə, radian, qradian və dövrə arasında çevirin.',
      keywords: ['dərəcə radian', 'radian dərəcə', 'bucaq çevir', 'radiana çevir'],
    },
    'power-converter': {
      name: 'Güc çevirici',
      summary: 'Vatt, kilovatt və at gücü arasında çevirin.',
      keywords: ['at gücü kvt', 'kvt at gücü', 'hp kw', 'güc çevir', 'vatt'],
    },
    'scientific-calculator': {
      name: 'Elmi kalkulyator',
      summary: 'Trigonometriya, loqarifm, qüvvət və yaddaş, yaza biləcəyiniz kalkulyatorda.',
      keywords: [
        'kalkulyator',
        'elmi hesablayıcı',
        'sin cos tg',
        'mühəndis kalkulyatoru',
        'riyaziyyat kalkulyatoru',
      ],
    },
    'graphing-calculator': {
      name: 'Qrafik kalkulyator',
      summary: 'Funksiyaları çəkin, sürüşdürücülər əlavə edin və qrafikdən qiymət oxuyun.',
      keywords: ['funksiya qrafiki', 'qrafik çək', 'funksiya çək', 'desmos alternativi', 'tənlik qrafiki'],
    },
    'percentage-calculator': {
      name: 'Faiz kalkulyatoru',
      summary: 'Y-nin X%-i, neçə faiz, faiz dəyişməsi və s. bir səhifədə.',
      keywords: ['faiz hesabla', 'faiz tap', 'ədədin faizi', 'neçə faizdir', 'faiz hesablama'],
    },
    'percentage-change-calculator': {
      name: 'Faiz dəyişməsi kalkulyatoru',
      summary: 'Bir ədəddən digərinə faiz artımını və ya azalmasını tapın.',
      keywords: ['faiz dəyişməsi', 'faiz artımı', 'faiz azalması', 'neçə faiz artıb'],
    },
    'percentage-increase-calculator': {
      name: 'Faiz artımı kalkulyatoru',
      summary: 'Ədədə faiz əlavə edin.',
      keywords: ['faiz əlavə et', 'faizlə artır', 'üstəlik faiz', 'əlavə faiz'],
    },
    'percentage-decrease-calculator': {
      name: 'Faiz azalması kalkulyatoru',
      summary: 'Ədəddən faiz çıxın.',
      keywords: ['faiz çıx', 'faizlə azalt', 'faiz endirimi hesabla', 'faizi çıxmaq'],
    },
    'percentage-difference-calculator': {
      name: 'Faiz fərqi kalkulyatoru',
      summary: 'İki ədədin bir-birindən neçə faiz fərqləndiyini tapın.',
      keywords: ['faiz fərqi', 'nisbi fərq', 'iki ədəd arasında fərq', 'faizlə fərq'],
    },
    'age-calculator': {
      name: 'Yaş kalkulyatoru',
      summary: 'Dəqiq yaşınız il, ay və gün ilə və növbəti ad gününüz.',
      keywords: ['yaşım neçədir', 'yaş hesabla', 'doğum tarixi hesabla', 'ad günü sayğacı', 'yas hesabla'],
    },
    'date-difference-calculator': {
      name: 'Tarix fərqi kalkulyatoru',
      summary: 'İki tarix arasında gün, həftə, ay və il.',
      keywords: ['tarixlər arasında gün', 'tarix hesabla', 'neçə gün qalıb', 'gün hesabla', 'tarix fərqi'],
    },
    'add-days-to-date': {
      name: 'Tarixə gün əlavə et',
      summary: 'Tarixə gün, həftə, ay və ya il əlavə edin və ya çıxın.',
      keywords: [
        'tarixə gün əlavə et',
        'tarix hesabla',
        '90 gün sonra hansı tarix',
        'gün çıx',
        'tarix kalkulyatoru',
      ],
    },
    'working-days-calculator': {
      name: 'İş günləri kalkulyatoru',
      summary: 'Tarixlər arasında iş günlərini sayın və ya bayramlarla iş günü əlavə edin.',
      keywords: ['iş günü hesabla', 'iş günləri', 'iş günü sayı', 'bayram günləri', 'is gunu hesabla'],
    },
    'week-number-calculator': {
      name: 'Həftə nömrəsi kalkulyatoru',
      summary: 'İstənilən tarixin ISO həftə nömrəsini və ilin neçənci günü olduğunu tapın.',
      keywords: [
        'hansı həftədir',
        'iso həftə',
        'ilin neçənci günü',
        'həftə nömrəsi',
        'bu gün neçənci həftədir',
      ],
    },
    'bmi-calculator': {
      name: 'BMİ kalkulyatoru',
      summary: 'Bədən kütlə indeksini və boyunuza uyğun sağlam çəki aralığını tapın.',
      keywords: ['bmi hesabla', 'bədən kütlə indeksi', 'ideal çəki', 'sağlam çəki', 'bki hesabla'],
    },
    'loan-calculator': {
      name: 'Kredit kalkulyatoru',
      summary: 'Aylıq ödəniş, ümumi faiz və tam ödəniş cədvəli.',
      keywords: ['kredit hesabla', 'kredit ödənişi', 'aylıq ödəniş', 'kredit hesablama', 'kredit faizi'],
    },
    'emi-calculator': {
      name: 'EMI kalkulyatoru',
      summary: 'Kredit üçün aylıq taksiti hesablayın və faiz bölgüsünü görün.',
      keywords: ['emi hesabla', 'aylıq taksit', 'avtomobil krediti', 'ev krediti', 'taksit hesabla'],
    },
    'mortgage-calculator': {
      name: 'İpoteka kalkulyatoru',
      summary: 'Aylıq ipoteka ödənişi, əmlak vergisi, sığorta və rüsumlarla.',
      keywords: ['ipoteka hesabla', 'ipoteka krediti', 'mənzil krediti', 'ev ödənişi', 'ipoteka ödənişi'],
    },
    'compound-interest-calculator': {
      name: 'Mürəkkəb faiz kalkulyatoru',
      summary: 'Əmanətin faiz və müntəzəm əlavələrlə necə böyüdüyünü görün.',
      keywords: ['mürəkkəb faiz', 'əmanət hesabla', 'investisiya artımı', 'faiz hesabla', 'depozit hesabla'],
    },
    'discount-calculator': {
      name: 'Endirim kalkulyatoru',
      summary: 'Endirimdən sonrakı qiymət, lazım olsa vergi ilə.',
      keywords: ['endirim hesabla', 'endirimli qiymət', 'faiz endirim', 'kupon hesabla', 'endirim faizi'],
    },
    'tip-calculator': {
      name: 'Çay pulu kalkulyatoru',
      summary: 'Çay pulunu hesablayın və hesabı dostlar arasında bölün.',
      keywords: ['çay pulu', 'hesabı böl', 'çay pulu hesabla', 'hesab bölgüsü'],
    },
    'salary-converter': {
      name: 'Maaş və saatlıq ödəniş çevirici',
      summary: 'Saatlıq ödənişi illik maaşa və geri çevirin, əlinizə keçən məbləğin təxmini ilə.',
      keywords: ['saatlıq maaş', 'illik maaş', 'maaş hesabla', 'aylıq maaş', 'maaş çevir'],
    },
    'profit-margin-calculator': {
      name: 'Mənfəət marjası kalkulyatoru',
      summary: 'Maya dəyəri və qiymətdən mənfəət, marja və əlavə faiz.',
      keywords: ['marja hesabla', 'mənfəət hesabla', 'əlavə faiz', 'satış qiyməti', 'gəlirlilik'],
    },
    'break-even-calculator': {
      name: 'Zərərsizlik nöqtəsi kalkulyatoru',
      summary: 'Xərcləri ödəmək üçün neçə vahid satmaq lazımdır.',
      keywords: ['zərərsizlik nöqtəsi', 'break even', 'başabaş nöqtəsi', 'neçə satmaq lazımdır'],
    },
    'roi-calculator': {
      name: 'ROI kalkulyatoru',
      summary: 'İnvestisiyanın gəlirliliyi faizlə.',
      keywords: ['roi hesabla', 'investisiya gəliri', 'gəlirlilik faizi', 'investisiyanın qaytarılması'],
    },
    'fraction-calculator': {
      name: 'Kəsr kalkulyatoru',
      summary: 'Kəsr və qarışıq ədədləri toplayın, çıxın, vurun və bölün.',
      keywords: ['kəsr hesabla', 'kəsrləri sadələşdir', 'adi kəsr', 'kəsri onluğa çevir', 'kəsr toplama'],
    },
    'quadratic-equation-solver': {
      name: 'Kvadrat tənlik həlli',
      summary: 'ax² + bx + c = 0 tənliyini addım-addım həll edin, kompleks köklərlə.',
      keywords: [
        'kvadrat tənlik',
        'diskriminant',
        'kökləri tap',
        'kvadrat tənlik həll et',
        'parabola təpəsi',
      ],
    },
    'linear-equation-solver': {
      name: 'Xətti sistem həlli',
      summary: '2-dən 6-ya qədər məchullu xətti tənlik sistemlərini həll edin.',
      keywords: ['tənliklər sistemi', 'xətti tənlik', 'iki məchullu tənlik', 'sistem həll et'],
    },
    'matrix-calculator': {
      name: 'Matris kalkulyatoru',
      summary: 'Matrisləri toplayın, vurun, transponirə edin, tərsini və determinantını tapın.',
      keywords: ['matris hesabla', 'determinant', 'tərs matris', 'matris vurma', 'matris'],
    },
    'permutation-combination-calculator': {
      name: 'Permutasiya və kombinasiya kalkulyatoru',
      summary: 'nPr, nCr və faktorial, istənilən ölçüdə dəqiq.',
      keywords: ['ncr', 'npr', 'faktorial hesabla', 'kombinasiya', 'yerləşdirmə', 'permutasiya'],
    },
    'prime-factorization-calculator': {
      name: 'Sadə vuruqlara ayırma',
      summary: 'Ədədi sadə vuruqlara ayırın və sadə olub-olmadığını yoxlayın.',
      keywords: ['sadə ədəd', 'sadə vuruqlar', 'sadə ədəd yoxla', 'ədədi vuruqlara ayır'],
    },
    'statistics-calculator': {
      name: 'Statistika kalkulyatoru',
      summary: 'İstənilən məlumat dəsti üçün orta, median, moda, kvartil və standart sapma.',
      keywords: ['statistika hesabla', 'orta qiymət', 'median hesabla', 'moda', 'orta hesabla'],
    },
    'standard-deviation-calculator': {
      name: 'Standart sapma kalkulyatoru',
      summary: 'Nümunə və əhali standart sapması və dispersiya, həlli ilə.',
      keywords: ['standart sapma', 'dispersiya', 'variasiya', 'standart kənarlaşma'],
    },
    'number-base-converter': {
      name: 'Say sistemi çevirici',
      summary: 'İkili, səkkizli, onluq, onaltılıq və 36-ya qədər istənilən say sistemi arasında çevirin.',
      keywords: ['ikili onluq', 'hex onluq', 'onluq ikili', 'say sistemləri', 'binary çevirici'],
    },
    'currency-converter': {
      name: 'Valyuta çevirici',
      summary: 'Pulu gündəlik məzənnə ilə çevirin, oflayn üçün yadda saxlanır.',
      keywords: ['valyuta çevir', 'məzənnə', 'dollar manat', 'avro manat', 'valyuta kalkulyatoru'],
    },
    // Dev & Data
    'json-formatter': {
      name: 'JSON formatlayıcı',
      summary: 'JSON-u səliqəyə salın, səhvin dəqiq sətir və sütununu göstərin.',
      keywords: ['json düzəlt', 'json beautify', 'json baxıcı', 'json formatla', 'json online'],
    },
    'json-validator': {
      name: 'JSON yoxlayıcı',
      summary: 'JSON-u yoxlayın və harada pozulduğunu sadə dildə görün.',
      keywords: ['json yoxla', 'json səhvi', 'json sintaksis', 'json validator', 'json lint'],
    },
    'json-minifier': {
      name: 'JSON kiçildici',
      summary: 'JSON-dan boşluqları silin ki, mümkün qədər kiçik olsun.',
      keywords: ['json sıxışdır', 'json minify', 'json kiçilt', 'json yığcamlaşdır'],
    },
    'json-to-csv': {
      name: 'JSON CSV-yə çevir',
      summary: 'JSON siyahısını Excel və Sheets-də açılan CSV faylına çevirin.',
      keywords: ['json csv', 'json excel', 'json-dan csv', 'json cədvələ çevir', 'json to csv'],
    },
    'csv-to-json': {
      name: 'CSV JSON-a çevir',
      summary: 'CSV sətirlərini JSON massivinə çevirin, ayırıcını avtomatik tapır.',
      keywords: ['csv json', 'csv-dən json', 'excel json', 'tsv json', 'csv to json'],
    },
    'json-to-yaml': {
      name: 'JSON YAML-a çevir',
      summary: 'JSON-u bir kliklə təmiz YAML-a çevirin.',
      keywords: ['json yaml', 'json yml', 'json-dan yaml', 'json to yaml'],
    },
    'yaml-to-json': {
      name: 'YAML JSON-a çevir',
      summary: 'YAML-ı (və çoxsənədli YAML-ı) formatlı JSON-a çevirin.',
      keywords: ['yaml json', 'yml json', 'yaml-dan json', 'yaml to json'],
    },
    'json-to-typescript': {
      name: 'JSON TypeScript-ə çevir',
      summary: 'JSON nümunəsindən TypeScript tipləri yaradın.',
      keywords: ['json typescript', 'interface yarat', 'json tip', 'typescript tipləri', 'quicktype'],
    },
    'json-sort-keys': {
      name: 'JSON açarlarını sırala',
      summary: 'JSON faylındakı bütün açarları əlifba sırası ilə düzün.',
      keywords: ['json sırala', 'json əlifba', 'açarları sırala', 'sort json'],
    },
    'base64-encode': {
      name: 'Base64 kodla',
      summary: 'Mətni və ya istənilən faylı Base64-ə kodlayın, standart və ya URL-təhlükəsiz.',
      keywords: ['base64 encode', 'base64 şəkil', 'data uri', 'base64 kodlaşdır', 'base64 çevir'],
    },
    'base64-decode': {
      name: 'Base64 kodunu aç',
      summary: 'Base64-ü yenidən mətnə çevirin və ya fayl kimi endirin.',
      keywords: ['base64 decode', 'base64 mətn', 'base64 fayl', 'base64 aç', 'base64 dekod'],
    },
    'url-encode': {
      name: 'URL kodla',
      summary: 'Mətni keçiddə təhlükəsiz olsun deyə faizlə kodlayın.',
      keywords: ['url encode', 'urlencode', 'url kodlaşdırma', 'faiz kodlaşdırma'],
    },
    'url-decode': {
      name: 'URL kodunu aç',
      summary: '%20 və digər faizlə kodlanmış mətni açın.',
      keywords: ['url decode', 'urldecode', 'url dekod', 'faiz kodunu aç'],
    },
    'html-entities-encoder': {
      name: 'HTML entity kodlayıcı',
      summary: '< > & və dırnaqları kodlayın ki, mətn HTML-də təhlükəsiz olsun.',
      keywords: ['html escape', 'html entity', 'html simvolları', 'escape html'],
    },
    'html-entities-decoder': {
      name: 'HTML entity kodunu aç',
      summary: '&amp; &lt; &#39; və digər entity-ləri yenidən mətnə çevirin.',
      keywords: ['html unescape', 'entity aç', 'html decode', 'html simvollarını aç'],
    },
    'jwt-decoder': {
      name: 'JWT dekoder',
      summary: 'JSON Web Token-in başlıq və yükünü heç yerə göndərmədən oxuyun.',
      keywords: ['jwt', 'jwt decode', 'token oxu', 'jwt aç', 'bearer token'],
    },
    'hash-generator': {
      name: 'Heş generatoru',
      summary: 'İstənilən mətnin MD5, SHA-1, SHA-256, SHA-512, SHA-3 və BLAKE3 heşləri.',
      keywords: ['hash yarat', 'heş yaradıcı', 'checksum', 'md5 sha256', 'hash generator'],
    },
    'md5-hash-generator': {
      name: 'MD5 heş generatoru',
      summary: 'Mətnin və ya faylın MD5 heşini alın.',
      keywords: ['md5 hash', 'md5 checksum', 'md5 online', 'md5 yarat'],
    },
    'sha256-hash-generator': {
      name: 'SHA-256 heş generatoru',
      summary: 'Mətnin və ya faylın SHA-256 heşini alın.',
      keywords: ['sha256 hash', 'sha-256', 'sha256 checksum', 'sha256 yarat'],
    },
    'hmac-generator': {
      name: 'HMAC generatoru',
      summary: 'Mesajı gizli açarla HMAC-SHA256 və digərləri ilə imzalayın.',
      keywords: ['hmac sha256', 'hmac imza', 'açarlı heş', 'hmac yarat'],
    },
    'file-checksum': {
      name: 'Fayl yoxlama cəmi',
      summary: 'İstənilən faylın, hətta bir neçə qiqabaytlıq faylın heşini hesablayın və yoxlayın.',
      keywords: ['fayl hash', 'endirməni yoxla', 'sha256 fayl', 'md5 fayl', 'checksum yoxla'],
    },
    'uuid-generator': {
      name: 'UUID generatoru',
      summary: 'UUID v4 və v7 yaradın, birini və ya minlərlə birdən.',
      keywords: ['uuid yarat', 'guid yarat', 'uuid v4', 'uuid v7', 'toplu uuid'],
    },
    'nanoid-generator': {
      name: 'NanoID generatoru',
      summary: 'Öz uzunluğunuz və əlifbanızla qısa, URL-təhlükəsiz təsadüfi id-lər yaradın.',
      keywords: ['nano id', 'qısa id', 'təsadüfi mətn', 'nanoid yarat'],
    },
    'ulid-generator': {
      name: 'ULID generatoru',
      summary: 'Sıralana bilən ULID yaradın və içindəki vaxtı oxuyun.',
      keywords: ['ulid', 'sıralanan id', 'ulid yarat', 'ulid çevirici'],
    },
    'unix-timestamp-converter': {
      name: 'Unix vaxt çevirici',
      summary: 'Unix vaxtını tarixə və geri çevirin, istənilən saat qurşağında.',
      keywords: ['unix timestamp', 'epoch', 'epoch çevirici', 'millisaniyə', 'unix vaxt'],
    },
    'regex-tester': {
      name: 'Regex test',
      summary: 'Müntəzəm ifadələri canlı sınayın: qruplar, izahlar və əvəzləmə ilə.',
      keywords: ['regex test', 'regexp', 'müntəzəm ifadə', 'regex yoxla', 'regex izah'],
    },
    'cron-expression-explainer': {
      name: 'Cron ifadə izahı',
      summary: 'Cron cədvəlini sözlə izah edin və növbəti işləmə vaxtlarını göstərin.',
      keywords: ['crontab', 'cron izahı', 'cron yarat', 'cron cədvəl', 'cron expression'],
    },
    'api-tester': {
      name: 'API test',
      summary: 'HTTP sorğuları göndərin və cavabı oxuyun: parametr, başlıq, gövdə, avtorizasiya və cURL.',
      keywords: ['rest client', 'http client', 'api yoxla', 'curl', 'api sorğusu', 'api test online'],
    },
    'xml-formatter': {
      name: 'XML formatlayıcı',
      summary: 'XML-i formatlayın və yoxlayın.',
      keywords: ['xml yoxla', 'xml düzəlt', 'xml validator', 'xml formatla'],
    },
    'sql-formatter': {
      name: 'SQL formatlayıcı',
      summary: 'SQL sorğularını formatlayın və kiçiltin.',
      keywords: ['sql düzəlt', 'sql beautify', 'sql sorğu formatla', 'sql format'],
    },
    'code-beautifier': {
      name: 'HTML, CSS və JS formatlayıcı',
      summary: 'HTML, CSS və JavaScript-i formatlayın və kiçiltin.',
      keywords: ['html formatla', 'css formatla', 'js minify', 'kod düzəlt', 'html css js beautifier'],
    },
    'csv-viewer': {
      name: 'CSV baxıcı və redaktor',
      summary: 'CSV fayllarını açın, sıralayın, süzün və redaktə edin.',
      keywords: ['csv aç', 'csv redaktor', 'csv baxıcı', 'csv təmizlə', 'csv online'],
    },
    'csv-charts': {
      name: 'CSV qrafikləri',
      summary: 'CSV faylından tez qrafik düzəltin.',
      keywords: ['csv qrafik', 'csv diaqram', 'csv-dən qrafik', 'csv chart'],
    },
    'mock-data-generator': {
      name: 'Test data generatoru',
      summary: 'Saxta ad, ünvan və sətirləri JSON və ya CSV kimi yaradın.',
      keywords: ['saxta data', 'test data', 'faker', 'nümunə data', 'mock data'],
    },
    'http-status-codes': {
      name: 'HTTP status kodları',
      summary: 'Bütün HTTP status kodlarının axtarıla bilən siyahısı.',
      keywords: ['404', '500', 'http xətaları', 'status kod', 'http kodları'],
    },
    'curl-to-code': {
      name: 'cURL koda çevirici',
      summary: 'cURL əmrini fetch, axios və ya Python koduna çevirin.',
      keywords: ['curl fetch', 'curl python', 'curl çevir', 'curl to code'],
    },
    // Color & Design
    'color-picker': {
      name: 'Rəng seçici və çevirici',
      summary: 'Rəng seçin, HEX, RGB, HSL, OKLCH və daha çoxunu alın.',
      keywords: ['rəng seçici', 'rəng çevirici', 'rəng kodu', 'hex kodu', 'color picker'],
    },
    'hex-to-rgb': {
      name: 'HEX RGB-yə çevir',
      summary: 'HEX rəng kodunu RGB-yə çevirin.',
      keywords: ['hex rgb', 'hex rgb çevirici', 'rgb kodu', 'hex to rgb'],
    },
    'rgb-to-hex': {
      name: 'RGB HEX-ə çevir',
      summary: 'RGB dəyərlərini HEX rəng koduna çevirin.',
      keywords: ['rgb hex', 'rgb hex çevirici', 'hex kodu', 'rgb to hex'],
    },
    'hex-to-hsl': {
      name: 'HEX HSL-ə çevir',
      summary: 'HEX rəng kodunu HSL-ə çevirin.',
      keywords: ['hex hsl', 'hsl çevirici', 'hsl kodu', 'hex to hsl'],
    },
    'oklch-converter': {
      name: 'OKLCH rəng çevirici',
      summary: 'İstənilən rəngi OKLCH, OKLAB və LCH-yə çevirin.',
      keywords: ['oklab', 'oklch', 'lch', 'css color 4'],
    },
    'palette-generator': {
      name: 'Rəng palitrası generatoru',
      summary: 'Bir rəngdən uyğun rəng palitraları düzəltin.',
      keywords: ['rəng palitrası', 'rəng sxemi', 'uyğun rənglər', 'rəng harmoniyası', 'palitra yarat'],
    },
    'color-palette-from-image': {
      name: 'Şəkildən rəng palitrası',
      summary: 'İstənilən fotodan əsas rəngləri çıxarın.',
      keywords: ['şəkil rəngləri', 'rəng çıxarıcı', 'şəkildən rəng', 'dominant rəng'],
    },
    'gradient-generator': {
      name: 'CSS qradient generatoru',
      summary: 'Xətti, radial və konik qradientlər düzəltin və CSS kopyalayın.',
      keywords: ['css qradient', 'gradient yarat', 'xətti qradient', 'fon qradienti', 'gradient generator'],
    },
    'contrast-checker': {
      name: 'Kontrast yoxlayıcı',
      summary: 'Mətn və fon rənglərini WCAG AA və AAA üzrə yoxlayın.',
      keywords: ['wcag', 'əlçatanlıq', 'rəng kontrastı', 'kontrast yoxla', 'a11y'],
    },
    'color-shades-generator': {
      name: 'Rəng çalarları generatoru',
      summary: 'İstənilən rəngdən 50-dən 950-yə çalar şkalası düzəltin.',
      keywords: ['rəng çalarları', 'tailwind rəngləri', 'rəng şkalası', 'açıq tünd rənglər'],
    },
    'random-color-generator': {
      name: 'Təsadüfi rəng generatoru',
      summary: 'Xoş görünən təsadüfi rənglər yaradın.',
      keywords: ['təsadüfi rəng', 'random hex', 'təsadüfi rəng seç', 'rəng generatoru'],
    },
    'box-shadow-generator': {
      name: 'CSS kölgə generatoru',
      summary: 'Qatlı, hamar box-shadow düzəltin və CSS kopyalayın.',
      keywords: ['css kölgə', 'box shadow', 'drop shadow', 'qatlı kölgə', 'kölgə yarat'],
    },
    'glassmorphism-generator': {
      name: 'Glassmorphism CSS generatoru',
      summary: 'Fon bulanıqlığı ilə şüşə effektləri düzəltin.',
      keywords: ['şüşə effekti', 'backdrop filter', 'glass ui', 'buzlu şüşə', 'glassmorphism css'],
    },
    'px-to-rem': {
      name: 'PX REM çevirici',
      summary: 'Pikseli rem-ə və rem-i piksela çevirin.',
      keywords: ['rem px', 'px rem', 'css vahidləri', 'em çevirici', 'px to rem'],
    },
    'type-scale-calculator': {
      name: 'Şrift şkalası kalkulyatoru',
      summary: 'Baza ölçüsü və nisbətdən modul şrift ölçüsü şkalası yaradın.',
      keywords: ['şrift ölçüsü şkalası', 'modul şkala', 'tipoqrafiya', 'type scale'],
    },
    // QR & Generators
    'qr-code-generator': {
      name: 'QR kod generatoru',
      summary: 'Keçid, mətn, Wi-Fi, kontakt və daha çoxu üçün QR kod düzəltin. SVG kimi endirin.',
      keywords: ['qr kod', 'qr kod yarat', 'qr düzəlt', 'qr kod hazırla', 'qr code'],
    },
    'url-qr-code': {
      name: 'URL QR kod generatoru',
      summary: 'İstənilən veb ünvanı QR koda çevirin.',
      keywords: ['link qr kod', 'sayt qr kod', 'keçid qr', 'url qr'],
    },
    'wifi-qr-code': {
      name: 'Wi-Fi QR kod generatoru',
      summary: 'Qonaqlar QR kodu skan edib Wi-Fi şəbəkəsinə qoşulsun.',
      keywords: ['wifi qr', 'wifi qr kod', 'şəbəkə qr', 'wi-fi qr kod'],
    },
    'vcard-qr-code': {
      name: 'vCard QR kod generatoru',
      summary: 'Əlaqə məlumatlarını QR kodla paylaşın.',
      keywords: ['kontakt qr', 'vizit kartı qr', 'vcard qr', 'əlaqə qr kod'],
    },
    'email-qr-code': {
      name: 'E-poçt QR kod generatoru',
      summary: 'Göndərməyə hazır e-poçt açan QR kod düzəltin.',
      keywords: ['e-poçt qr', 'mailto qr', 'email qr kod', 'email qr'],
    },
    'sms-qr-code': {
      name: 'SMS QR kod generatoru',
      summary: 'Mətn mesajı açan QR kod düzəltin.',
      keywords: ['sms qr', 'mesaj qr kod', 'sms qr kod', 'mətn mesajı qr'],
    },
    'qr-code-scanner': {
      name: 'QR kod skaneri',
      summary: 'QR kodu kamera ilə və ya şəkildən skan edin.',
      keywords: ['qr oxu', 'qr skaner', 'qr kod oxu', 'qr scanner', 'qr kod skan et'],
    },
    'invoice-generator': {
      name: 'Hesab-faktura generatoru',
      summary: 'Vergi və endirimli bəndlərlə hesab-faktura hazırlayın, yalnız cihazınızda saxlanır.',
      keywords: ['hesab faktura', 'qaimə yarat', 'faktura hazırla', 'invoice', 'faktura şablonu'],
    },
    'receipt-generator': {
      name: 'Qəbz generatoru',
      summary: 'Sadə qəbz düzəltin.',
      keywords: ['qəbz yarat', 'qəbz hazırla', 'çek yarat', 'receipt maker'],
    },
    'wheel-spinner': {
      name: 'Fırlanan çarx',
      summary: 'Ad və ya seçimlərdən ibarət çarxı fırlatın, ədalətli təsadüfi qalib tapın.',
      keywords: ['təsadüfi çarx', 'çarx fırlat', 'ad seçici çarx', 'bəxt çarxı', 'wheel spinner'],
    },
    'random-name-picker': {
      name: 'Təsadüfi ad seçici',
      summary: 'Siyahıdan təsadüfi bir və ya bir neçə ad seçin.',
      keywords: ['təsadüfi seçici', 'çəkiliş', 'giveaway', 'qalib seç', 'təsadüfi ad seç'],
    },
    'random-number-generator': {
      name: 'Təsadüfi rəqəm generatoru',
      summary: 'İstənilən aralıqda təsadüfi ədədlər, təkrarlı və ya təkrarsız.',
      keywords: ['təsadüfi ədəd', 'təsadüfi rəqəm', 'rng', 'lotereya nömrələri', 'random ədəd'],
    },
    'dice-roller': {
      name: 'Zər atıcı',
      summary: 'd6, d20 və ya 3d8+2 kimi istənilən zəri atın.',
      keywords: ['zər at', 'zər atma', 'd20', 'onlayn zər', 'dnd zərləri'],
    },
    'coin-flip': {
      name: 'Sikkə at (gerb-rəqəm)',
      summary: 'Ədalətli sikkəni bir və ya bir neçə dəfə atın.',
      keywords: ['gerb rəqəm', 'sikkə at', 'yazı tura', 'pul at', 'coin flip'],
    },
    'team-generator': {
      name: 'Təsadüfi komanda generatoru',
      summary: 'Ad siyahısını ədalətli təsadüfi komandalara bölün.',
      keywords: ['komanda böl', 'təsadüfi qruplar', 'qrup yaradıcı', 'komanda seçici'],
    },
    'utm-link-builder': {
      name: 'UTM keçid hazırlayıcı',
      summary: 'İstənilən keçidə UTM izləmə parametrləri əlavə edin.',
      keywords: ['utm yarat', 'kampaniya url', 'izləmə linki', 'utm parametr', 'utm builder'],
    },
    'tracking-link-cleaner': {
      name: 'İzləmə keçidi təmizləyici',
      summary: 'Keçidlərdən utm_, fbclid və gclid izləməsini silin.',
      keywords: ['utm sil', 'linki təmizlə', 'izləməni sil', 'fbclid sil'],
    },
    'calendar-event-generator': {
      name: 'Təqvim tədbiri (ICS) generatoru',
      summary: 'İstənilən təqvimə tədbir əlavə edən .ics faylı hazırlayın.',
      keywords: ['ics fayl', 'təqvimə əlavə et', 'icalendar', 'təqvim tədbiri', 'ics yarat'],
    },
    'barcode-generator': {
      name: 'Ştrix kod generatoru',
      summary: 'Code 128, EAN və UPC ştrix kodları düzəltin.',
      keywords: ['ştrix kod', 'barkod', 'barkod yarat', 'ean', 'upc', 'code128'],
    },
    'signature-maker': {
      name: 'İmza hazırlayıcı',
      summary: 'İmzanızı çəkin və ya yazın, şəffaf PNG kimi endirin.',
      keywords: ['elektron imza', 'imza düzəlt', 'onlayn imza', 'imza yarat', 'şəffaf imza'],
    },
    // Privacy & Security
    'password-generator': {
      name: 'Parol generatoru',
      summary: 'Brauzerin təhlükəsiz təsadüfi generatoru ilə güclü parollar yaradın.',
      keywords: ['parol yarat', 'güclü parol', 'təsadüfi parol', 'şifrə yarat', 'parol generatoru'],
    },
    'password-strength-checker': {
      name: 'Parol gücü yoxlayıcı',
      summary: 'Parolun nə qədər dayanıqlı olduğunu heç yerə göndərmədən öyrənin.',
      keywords: ['parol yoxla', 'parol gücü', 'parol testi', 'şifrə gücü', 'zxcvbn'],
    },
    'passphrase-generator': {
      name: 'Parol ifadəsi generatoru',
      summary: 'Təsadüfi sözlərdən yadda qalan parol ifadələri yaradın.',
      keywords: ['parol ifadəsi', 'diceware', 'sözlərdən parol', 'yadda qalan parol'],
    },
    'api-key-generator': {
      name: 'API açarı və token generatoru',
      summary: 'Hex, Base64 və ya hərf-rəqəm formatında təsadüfi tokenlər yaradın.',
      keywords: ['token yarat', 'api açarı', 'gizli açar', 'təsadüfi hex', 'api token'],
    },
    'text-encryptor': {
      name: 'Mətn şifrələ və aç',
      summary: 'Mesajı parolla AES-256 ilə şifrələyin. Heç nə internetə göndərilmir.',
      keywords: ['mətn şifrələ', 'aes şifrələmə', 'mətni aç', 'təhlükəsiz mesaj', 'şifrələmə'],
    },
    'file-encryptor': {
      name: 'Fayl şifrələ və aç',
      summary: 'İstənilən faylı brauzerdə parolla AES-256 ilə kilidləyin.',
      keywords: ['fayl şifrələ', 'faylı parolla qoru', 'fayl şifrəsini aç', 'fayl kilidlə'],
    },
    'metadata-cleaner': {
      name: 'Metadata təmizləyici',
      summary: 'Şəkil, PDF və Office fayllarından gizli metadatanı silin.',
      keywords: ['metadata sil', 'fayl təmizlə', 'metadata təmizlə', 'gizli məlumatı sil'],
    },
    'browser-privacy-check': {
      name: 'Brauzer məxfilik yoxlaması',
      summary: 'Brauzerin sizin haqqınızda nələri üzə çıxardığını görün.',
      keywords: ['brauzerim nədir', 'fingerprint', 'brauzer izi', 'məxfilik yoxla'],
    },
    'network-proof-badge': {
      name: 'Şəbəkə sübutu',
      summary: 'Alətdən istifadə edərkən heç nəyin yüklənmədiyinin canlı sübutu.',
      keywords: ['yükləmə yoxdur', 'məxfilik sübutu', 'heç nə yüklənmir', 'şəbəkə yoxla'],
    },
    // Time & Focus
    'pomodoro-timer': {
      name: 'Pomodoro taymer',
      summary: 'Diqqət və fasilə dövrləri, hər birinin sonunda səslə, brauzerdə.',
      keywords: ['pomodoro', 'pomodoro texnikası', 'dərs taymeri', 'diqqət taymeri', '25 dəqiqə taymer'],
    },
    'countdown-timer': {
      name: 'Geri sayım taymeri',
      summary: 'Tarixə qədər geri sayın, tədbirin adı ilə keçidi paylaşın.',
      keywords: ['geri sayım', 'neçə gün qalıb', 'tarixə qədər', 'tədbir geri sayımı', 'yeni il geri sayım'],
    },
    'online-timer': {
      name: 'Onlayn taymer',
      summary: 'Dəqiqə və ya saat üçün taymer qurun, fasilə və siqnalla.',
      keywords: ['taymer', 'onlayn taymer', 'mətbəx taymeri', 'siqnal taymeri', 'taymer qur'],
    },
    'world-clock': {
      name: 'Dünya saatı',
      summary: 'İstənilən şəhərlərin vaxtını yan-yana görün.',
      keywords: ['dünya saatı', 'şəhərlərin vaxtı', 'dünyada saat neçədir', 'saat qurşaqları'],
    },
    'time-zone-converter': {
      name: 'Saat qurşağı çevirici',
      summary: 'Vaxtı bir qurşaqdan digərinə çevirin, yay vaxtı nəzərə alınır.',
      keywords: ['saat qurşağı', 'vaxt çevirici', 'gmt çevirici', 'saat fərqi', 'timezone'],
    },
    'meeting-planner': {
      name: 'Görüş planlayıcı',
      summary: 'Saat qurşaqları arasında hamıya uyğun saatları tapın.',
      keywords: ['görüş vaxtı', 'uyğun saat', 'saat qurşaqları arası görüş', 'iclas planı'],
    },
    stopwatch: {
      name: 'Saniyəölçən',
      summary: 'Dövrələri olan və arxa planda sayan saniyəölçən.',
      keywords: ['saniyəölçən', 'onlayn saniyəölçən', 'sekundomer', 'dövrə taymeri'],
    },
    'scratchpad-notes': {
      name: 'Qeyd dəftərçəsi',
      summary: 'Yazdıqca saxlanan, markdown dəstəkli qeydlər. Cihazınızdan kənara çıxmır.',
      keywords: ['qeyd dəftəri', 'onlayn qeyd', 'sürətli qeyd', 'mətn dəftəri', 'notepad'],
    },
    'todo-kanban-board': {
      name: 'Tapşırıq və Kanban lövhəsi',
      summary: 'Tapşırıqları cihazınızda saxlanan lövhədə sütunlar arasında köçürün.',
      keywords: ['kanban', 'tapşırıq lövhəsi', 'görüləcək işlər', 'to do siyahısı', 'trello alternativi'],
    },
    'ambient-sounds': {
      name: 'Diqqət üçün fon səsləri',
      summary: 'Diqqətinizi toplamağa kömək edən yağış, küy və binaural ritmlər.',
      keywords: ['ağ küy', 'yağış səsi', 'diqqət musiqisi', 'binaural ritmlər', 'fon səsi'],
    },
  },
}
