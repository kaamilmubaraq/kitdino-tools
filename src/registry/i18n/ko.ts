import type { RegistryTranslation } from './types'

export const ko: RegistryTranslation = {
  categories: {
    pdf: { name: 'PDF', blurb: 'PDF 합치기, 나누기, 압축, 서명' },
    image: { name: '이미지', blurb: '사진 변환, 압축, 크기 조절, 편집' },
    media: { name: '동영상·오디오', blurb: '동영상과 오디오 자르기, 변환, 압축' },
    convert: { name: '파일 변환·압축', blurb: '파일 형식 변환과 ZIP 압축, 해제' },
    writing: { name: '글쓰기', blurb: '글자 수 세기, 텍스트 비교, 정리, 인용' },
    latex: { name: 'LaTeX', blurb: '브라우저에서 LaTeX를 작성하고 컴파일하고 미리 보기' },
    study: { name: '공부', blurb: '학점 계산, 암기 카드 등 공부 도우미' },
    calc: { name: '계산기', blurb: '수학, 단위, 퍼센트, 날짜 계산' },
    dev: { name: '개발·데이터', blurb: 'JSON, 인코딩, 해시 등' },
    color: { name: '색상·디자인', blurb: '색 추출, 변환, 대비 확인' },
    generate: { name: 'QR·생성기', blurb: 'QR 코드, 청구서, 무작위 뽑기' },
    privacy: { name: '개인정보·보안', blurb: '비밀번호와 비공개 파일 관리' },
    time: { name: '시간·집중', blurb: '타이머, 시간대, 메모' },
  },
  tools: {
    // PDF
    'merge-pdf': {
      name: 'PDF 합치기',
      summary: '여러 PDF를 원하는 순서대로 하나로 합쳐요.',
      keywords: ['pdf 합치기 무료', 'pdf 병합', 'pdf 하나로', 'pdf 이어붙이기', 'pdf 합치기 사이트'],
    },
    'split-pdf': {
      name: 'PDF 나누기',
      summary: '페이지 범위, N페이지마다, 한 장씩 PDF를 나눠요.',
      keywords: ['pdf 분할', 'pdf 자르기', 'pdf 쪼개기', 'pdf 페이지 나누기 무료', 'pdf 한 장씩'],
    },
    'organize-pdf': {
      name: 'PDF 페이지 정리',
      summary: '페이지를 보면서 순서 변경, 회전, 삭제, 복제해요.',
      keywords: ['pdf 페이지 편집', 'pdf 페이지 정리', 'pdf 페이지 관리', 'pdf 순서 변경 삭제', 'pdf 정리'],
    },
    'reorder-pdf-pages': {
      name: 'PDF 페이지 순서 바꾸기',
      summary: 'PDF 페이지를 끌어서 새 순서로 바꿔요.',
      keywords: ['pdf 순서 변경', 'pdf 페이지 이동', 'pdf 페이지 재배열', 'pdf 순서 바꾸기 무료'],
    },
    'rotate-pdf': {
      name: 'PDF 회전',
      summary: 'PDF 전체 또는 일부 페이지를 90, 180, 270도 돌려요.',
      keywords: ['pdf 돌리기', 'pdf 방향 바꾸기', 'pdf 가로 세로 변경', 'pdf 뒤집힌 페이지', 'pdf 회전 무료'],
    },
    'delete-pdf-pages': {
      name: 'PDF 페이지 삭제',
      summary: 'PDF에서 필요 없는 페이지를 지워요.',
      keywords: [
        'pdf 페이지 지우기',
        'pdf 페이지 제거',
        'pdf 특정 페이지 삭제',
        'pdf 한 장 빼기',
        'pdf 페이지 삭제 무료',
      ],
    },
    'extract-pdf-pages': {
      name: 'PDF 페이지 추출',
      summary: '고른 페이지만 새 PDF로 저장해요.',
      keywords: [
        'pdf 페이지 추출',
        'pdf 일부 페이지만',
        'pdf 페이지 따로 저장',
        'pdf 특정 페이지 뽑기',
        'pdf 페이지 가져오기',
      ],
    },
    'add-page-numbers-to-pdf': {
      name: 'PDF 페이지 번호 넣기',
      summary: '3 / 10, i, ii, A, B 형식으로 원하는 위치에 번호를 넣어요.',
      keywords: ['pdf 쪽번호', 'pdf 페이지 번호 매기기', 'pdf 쪽수 넣기', 'pdf 번호 추가', 'pdf 페이지 넘버'],
    },
    'watermark-pdf': {
      name: 'PDF 워터마크',
      summary: '글자나 로고를 PDF에 찍어요. 투명도와 각도도 조절해요.',
      keywords: ['pdf 워터마크 넣기', 'pdf 로고 삽입', 'pdf 도장 찍기', 'pdf 문구 넣기', 'pdf 워터마크 무료'],
    },
    'reverse-pdf-pages': {
      name: 'PDF 페이지 뒤집기',
      summary: 'PDF 순서를 거꾸로 뒤집어 마지막 장이 맨 앞에 오게 해요.',
      keywords: ['pdf 거꾸로', 'pdf 역순', 'pdf 순서 반대로', 'pdf 페이지 역순 정렬'],
    },
    'n-up-pdf': {
      name: 'PDF 한 장에 모아 인쇄',
      summary: 'PDF 2, 4, 6, 9페이지를 한 장에 모아 종이를 아껴요.',
      keywords: [
        'pdf 모아찍기',
        'pdf 한 장에 여러 페이지',
        'pdf 2쪽씩 인쇄',
        'pdf 모아 인쇄',
        'pdf 축소 인쇄',
      ],
    },
    'pdf-to-booklet': {
      name: 'PDF 소책자 만들기',
      summary: '양면 인쇄해서 접으면 책자가 되도록 페이지를 재배열해요.',
      keywords: ['pdf 책자 인쇄', 'pdf 소책자', 'pdf 접지 인쇄', 'pdf 책 만들기', 'pdf 양면 책자'],
    },
    'flatten-pdf': {
      name: 'PDF 평면화',
      summary: '입력란을 일반 내용으로 바꿔 수정할 수 없게 해요.',
      keywords: ['pdf 양식 고정', 'pdf 입력란 병합', 'pdf 수정 불가', 'pdf 폼 평면화', 'pdf 편집 방지'],
    },
    'split-pdf-odd-even': {
      name: 'PDF 홀수·짝수 페이지 나누기',
      summary: '홀수 페이지와 짝수 페이지를 파일 두 개로 저장해요.',
      keywords: [
        'pdf 홀수 페이지',
        'pdf 짝수 페이지',
        'pdf 홀짝 분리',
        'pdf 양면 스캔 합치기',
        'pdf 홀수 짝수 나누기',
      ],
    },
    'bates-numbering-pdf': {
      name: 'PDF 베이츠 번호',
      summary: '모든 페이지에 DOC-000123 같은 일련번호를 찍어요.',
      keywords: [
        'pdf 일련번호',
        'pdf 문서번호 매기기',
        'pdf 베이츠 넘버링',
        'pdf 증거 번호',
        'pdf 연번 넣기',
      ],
    },
    'image-to-pdf': {
      name: '이미지 PDF 변환',
      summary: 'JPG, PNG, WebP 사진을 PDF 하나로 만들어요.',
      keywords: [
        '사진 pdf 변환',
        '이미지 pdf 만들기',
        '사진 여러 장 pdf로',
        '그림 파일 pdf 변환',
        '이미지 pdf 합치기',
      ],
    },
    'jpg-to-pdf': {
      name: 'JPG PDF 변환',
      summary: 'JPG 사진을 PDF로 바꿔요. 용지 크기와 여백을 정해요.',
      keywords: ['jpg pdf 변환', 'jpg pdf로 바꾸기', 'jpeg pdf 변환', '사진 pdf로 만들기', 'jpg pdf 합치기'],
    },
    'png-to-pdf': {
      name: 'PNG PDF 변환',
      summary: 'PNG 이미지를 PDF로 바꿔요. 용지 크기와 여백을 정해요.',
      keywords: [
        'png pdf 변환',
        'png pdf로 바꾸기',
        '캡처 pdf 변환',
        'png 파일 pdf 만들기',
        'png pdf 합치기',
      ],
    },
    'pdf-to-jpg': {
      name: 'PDF JPG 변환',
      summary: 'PDF 페이지를 JPG 이미지로 저장해요. ZIP으로 받아요.',
      keywords: ['pdf jpg 변환', 'pdf 사진으로 변환', 'pdf 이미지 변환', 'pdf jpg로 저장', 'pdf 캡처'],
    },
    'pdf-to-png': {
      name: 'PDF PNG 변환',
      summary: 'PDF 페이지를 선명한 PNG 이미지로 저장해요. ZIP으로 받아요.',
      keywords: [
        'pdf png 변환',
        'pdf png로 저장',
        'pdf 이미지로 추출',
        'pdf png 고화질',
        'pdf 페이지 이미지',
      ],
    },
    'pdf-to-webp': {
      name: 'PDF WebP 변환',
      summary: 'PDF 페이지를 용량 작은 WebP 이미지로 저장해요.',
      keywords: ['pdf webp 변환', 'pdf webp로 저장', 'pdf 웹용 이미지', 'pdf 이미지 변환 webp'],
    },
    'unlock-pdf': {
      name: 'PDF 잠금 해제',
      summary: 'PDF 비밀번호나 인쇄, 복사 제한을 풀어요.',
      keywords: [
        'pdf 비밀번호 해제',
        'pdf 암호 풀기',
        'pdf 보안 해제',
        'pdf 복사 제한 해제',
        'pdf 인쇄 제한 풀기',
      ],
    },
    'protect-pdf': {
      name: 'PDF 암호 걸기',
      summary: 'AES-256 암호화로 PDF에 비밀번호를 걸어요.',
      keywords: ['pdf 비밀번호 설정', 'pdf 암호화', 'pdf 암호 설정', 'pdf 잠금', 'pdf 보안'],
    },
    'compress-pdf': {
      name: 'PDF 압축',
      summary: 'PDF 용량을 줄여요. 무손실, 강력 압축, 목표 용량 지정이 가능해요.',
      keywords: [
        'pdf 용량 줄이기',
        'pdf 용량 줄이는 법',
        'pdf 파일 크기 줄이기',
        'pdf 압축 무료',
        'pdf 줄이기',
      ],
    },
    'compress-pdf-to-1mb': {
      name: 'PDF 1MB 이하로 압축',
      summary: 'PDF를 1MB 아래로 줄여요. 서식 제출, 업로드용이에요.',
      keywords: [
        'pdf 1mb 이하',
        'pdf 1메가 줄이기',
        'pdf 용량 1mb',
        'pdf 1mb 압축 무료',
        'pdf 1mb 이하로 줄이기',
      ],
    },
    'compress-pdf-to-200kb': {
      name: 'PDF 200KB 이하로 압축',
      summary: 'PDF를 200KB 아래로 줄여요. 용량 제한이 엄격한 곳에 써요.',
      keywords: [
        'pdf 200kb 이하',
        'pdf 200킬로 줄이기',
        'pdf 용량 200kb',
        'pdf 200kb 압축 무료',
        'pdf 200kb로 줄이기',
      ],
    },
    'pdf-to-text': {
      name: 'PDF 텍스트 추출',
      summary: 'PDF에서 선택 가능한 텍스트를 페이지별로 복사해요.',
      keywords: ['pdf 글자 추출', 'pdf 텍스트 복사', 'pdf txt 변환', 'pdf 글 뽑기', 'pdf 텍스트 변환'],
    },
    'sign-pdf': {
      name: 'PDF 서명',
      summary: '서명을 그리거나 올려서 PDF 페이지에 넣어요.',
      keywords: ['pdf 서명하기', 'pdf 사인 넣기', 'pdf 전자서명', 'pdf 서명 넣기', 'pdf 사인'],
    },
    'edit-pdf-metadata': {
      name: 'PDF 속성 편집',
      summary: 'PDF의 제목, 작성자, 주제를 확인하고 바꿔요.',
      keywords: [
        'pdf 메타데이터 수정',
        'pdf 속성 변경',
        'pdf 작성자 변경',
        'pdf 제목 바꾸기',
        'pdf 문서 정보',
      ],
    },
    'remove-pdf-metadata': {
      name: 'PDF 메타데이터 삭제',
      summary: '공유 전에 작성자, 프로그램, 날짜 정보를 지워요.',
      keywords: [
        'pdf 작성자 삭제',
        'pdf 정보 지우기',
        'pdf 개인정보 삭제',
        'pdf 속성 삭제',
        'pdf 메타데이터 제거',
      ],
    },
    'pdf-page-counter': {
      name: 'PDF 페이지 수 세기',
      summary: 'PDF 페이지 수와 용지 크기를 확인해요.',
      keywords: ['pdf 페이지 수 확인', 'pdf 몇 페이지', 'pdf 쪽수 확인', 'pdf 장수 세기', 'pdf 용지 크기'],
    },
    'pdf-to-word': {
      name: 'PDF Word 변환',
      summary: 'PDF를 편집 가능한 Word 문서로 바꿔요.',
      keywords: ['pdf 워드 변환', 'pdf docx 변환', 'pdf 워드로 바꾸기', 'pdf 한글 변환', 'pdf 문서 편집'],
    },
    'word-to-pdf': {
      name: 'Word PDF 변환',
      summary: 'Word 문서를 PDF로 바꿔요.',
      keywords: ['워드 pdf 변환', 'docx pdf 변환', '워드 파일 pdf로', 'doc pdf 변환', '워드 pdf 저장'],
    },
    'ocr-pdf': {
      name: 'PDF OCR',
      summary: '스캔한 PDF를 검색, 복사할 수 있게 바꿔요. 17개 언어를 지원해요.',
      keywords: [
        'pdf 글자 인식',
        '스캔 pdf 텍스트',
        'pdf ocr 한글',
        '스캔 문서 텍스트 변환',
        'pdf 문자 인식',
      ],
    },
    'pdf-editor': {
      name: 'PDF 편집기',
      summary: 'PDF 글자 수정, 표시, 서명, 가리기, 페이지 정리를 해요.',
      keywords: ['pdf 편집', 'pdf 수정', 'pdf 글자 수정', 'pdf 에디터', 'pdf 편집 무료'],
    },
    'crop-pdf': {
      name: 'PDF 자르기',
      summary: 'PDF 페이지의 여백을 잘라내요.',
      keywords: [
        'pdf 여백 자르기',
        'pdf 크롭',
        'pdf 여백 제거',
        'pdf 페이지 크기 자르기',
        'pdf 가장자리 자르기',
      ],
    },
    'redact-pdf': {
      name: 'PDF 가리기',
      summary: 'PDF의 개인 정보 텍스트와 영역을 완전히 검게 지워요.',
      keywords: [
        'pdf 개인정보 가리기',
        'pdf 검은색 칠하기',
        'pdf 마스킹',
        'pdf 주민번호 가리기',
        'pdf 블라인드',
      ],
    },
    'compare-pdfs': {
      name: 'PDF 비교',
      summary: 'PDF 두 버전의 단어와 페이지 차이를 찾아요.',
      keywords: [
        'pdf 차이점 비교',
        'pdf 문서 비교',
        'pdf 수정 내용 확인',
        'pdf 두 파일 비교',
        'pdf 변경 사항',
      ],
    },
    // Image
    'image-converter': {
      name: '이미지 변환',
      summary: 'JPG, PNG, WebP, AVIF, BMP, ICO를 서로 변환해요. 업로드 없음.',
      keywords: [
        '이미지 형식 변환',
        '사진 확장자 변환',
        '그림 파일 변환',
        '이미지 포맷 변경',
        '사진 변환 무료',
      ],
    },
    'heic-to-jpg': {
      name: 'HEIC JPG 변환',
      summary: '아이폰 HEIC 사진을 어디서나 열리는 JPG로 바꿔요.',
      keywords: ['heic jpg 변환', '아이폰 사진 jpg', 'heic 변환', 'heic 열기', '아이폰 사진 변환'],
    },
    'heic-to-png': {
      name: 'HEIC PNG 변환',
      summary: '아이폰 HEIC 사진을 무손실 PNG로 바꿔요.',
      keywords: ['heic png 변환', '아이폰 사진 png', 'heic png로 저장', 'heic 투명 png', 'heic 무손실 변환'],
    },
    'png-to-jpg': {
      name: 'PNG JPG 변환',
      summary: 'PNG를 용량 작은 JPG로 바꿔요. 투명한 부분은 배경색을 넣어요.',
      keywords: ['png jpg 변환', 'png jpg로 바꾸기', 'png 용량 줄이기', 'png를 jpg로', 'png jpeg 변환'],
    },
    'jpg-to-png': {
      name: 'JPG PNG 변환',
      summary: 'JPG 사진을 무손실 PNG로 바꿔요.',
      keywords: ['jpg png 변환', 'jpg png로 바꾸기', 'jpeg png 변환', 'jpg를 png로', 'jpg png 저장'],
    },
    'webp-to-jpg': {
      name: 'WebP JPG 변환',
      summary: 'WebP 이미지를 모든 앱에서 열리는 JPG로 바꿔요.',
      keywords: ['webp jpg 변환', 'webp 변환', 'webp jpg로 저장', 'webp 열기', '웹피 jpg'],
    },
    'webp-to-png': {
      name: 'WebP PNG 변환',
      summary: 'WebP 이미지를 투명도를 유지한 채 PNG로 바꿔요.',
      keywords: ['webp png 변환', 'webp png로 저장', 'webp 투명 png', '웹피 png', 'webp를 png로'],
    },
    'png-to-webp': {
      name: 'PNG WebP 변환',
      summary: 'PNG를 투명도를 유지하면서 훨씬 작은 WebP로 바꿔요.',
      keywords: ['png webp 변환', 'png webp로 저장', 'png 용량 줄이기 webp', 'png 웹피', 'png를 webp로'],
    },
    'jpg-to-webp': {
      name: 'JPG WebP 변환',
      summary: 'JPG 사진을 더 작은 WebP 파일로 바꿔요.',
      keywords: ['jpg webp 변환', 'jpg webp로 저장', 'jpg 용량 줄이기 webp', 'jpg 웹피', 'jpg를 webp로'],
    },
    'avif-to-jpg': {
      name: 'AVIF JPG 변환',
      summary: 'AVIF 이미지를 어디서나 열리는 JPG로 바꿔요.',
      keywords: ['avif jpg 변환', 'avif 변환', 'avif 열기', 'avif jpg로 저장', 'avif를 jpg로'],
    },
    'avif-to-png': {
      name: 'AVIF PNG 변환',
      summary: 'AVIF 이미지를 PNG로 바꿔요.',
      keywords: ['avif png 변환', 'avif png로 저장', 'avif 투명 png', 'avif를 png로', 'avif 파일 변환'],
    },
    'jpg-to-avif': {
      name: 'JPG AVIF 변환',
      summary: '웹 이미지 중 가장 작은 AVIF로 사진 용량을 줄여요.',
      keywords: [
        'jpg avif 변환',
        'jpg avif로 저장',
        '사진 avif 압축',
        'jpg 용량 줄이기 avif',
        'jpg를 avif로',
      ],
    },
    'gif-to-png': {
      name: 'GIF PNG 변환',
      summary: 'GIF의 첫 프레임을 PNG로 저장해요.',
      keywords: ['gif png 변환', 'gif 첫 장 저장', 'gif 이미지 추출', 'gif png로 저장', 'gif를 png로'],
    },
    'bmp-to-png': {
      name: 'BMP PNG 변환',
      summary: '오래된 BMP 이미지를 용량 작은 PNG로 바꿔요.',
      keywords: ['bmp png 변환', 'bmp 변환', 'bmp png로 저장', 'bmp 용량 줄이기', 'bmp를 png로'],
    },
    'image-to-bmp': {
      name: 'BMP 변환',
      summary: '어떤 이미지든 24비트 BMP 파일로 바꿔요.',
      keywords: ['bmp 변환', '이미지 bmp 저장', 'jpg bmp 변환', 'png bmp 변환', '사진 bmp 만들기'],
    },
    'image-to-ico': {
      name: 'ICO 변환',
      summary: '어떤 이미지로든 Windows, 브라우저용 ICO 아이콘을 만들어요.',
      keywords: ['ico 변환', '아이콘 만들기', 'png ico 변환', 'jpg ico 변환', 'ico 파일 만들기'],
    },
    'compress-image': {
      name: '이미지 압축',
      summary: 'JPG, PNG, WebP, AVIF 용량을 줄이고 전후 크기를 확인해요.',
      keywords: [
        '사진 용량 줄이기',
        '이미지 용량 줄이기',
        '사진 압축 무료',
        '이미지 줄이기',
        '사진 크기 줄이는 법',
      ],
    },
    'batch-compress-images': {
      name: '이미지 일괄 압축',
      summary: '사진 여러 장을 한꺼번에 줄여서 ZIP으로 받아요.',
      keywords: [
        '사진 여러 장 압축',
        '이미지 대량 압축',
        '사진 한번에 줄이기',
        '이미지 일괄 용량 줄이기',
        '사진 일괄 압축',
      ],
    },
    'compress-jpg': {
      name: 'JPG 압축',
      summary: 'MozJPEG으로 화질은 지키고 JPG 용량을 줄여요.',
      keywords: ['jpg 용량 줄이기', 'jpg 압축 무료', 'jpeg 압축', '사진 jpg 줄이기', 'jpg 크기 줄이기'],
    },
    'compress-png': {
      name: 'PNG 압축',
      summary: '화소는 그대로 두고 PNG 용량만 줄이는 무손실 최적화예요.',
      keywords: ['png 용량 줄이기', 'png 압축 무료', 'png 줄이기', 'png 무손실 압축', 'png 크기 줄이기'],
    },
    'compress-webp': {
      name: 'WebP 압축',
      summary: 'WebP 이미지 용량을 줄이고 크기를 비교해요.',
      keywords: ['webp 용량 줄이기', 'webp 압축 무료', '웹피 압축', 'webp 크기 줄이기', 'webp 줄이기'],
    },
    'compress-image-to-100kb': {
      name: '이미지 100KB 이하로 압축',
      summary: '사진을 100KB 아래로, 가능한 가장 좋은 화질로 줄여요.',
      keywords: [
        '사진 100kb 이하',
        '이미지 100kb 줄이기',
        '사진 100킬로 이하',
        '100kb 사진 만들기',
        '이미지 100kb 압축',
      ],
    },
    'compress-image-to-200kb': {
      name: '이미지 200KB 이하로 압축',
      summary: '사진을 200KB 아래로, 가능한 가장 좋은 화질로 줄여요.',
      keywords: [
        '사진 200kb 이하',
        '이미지 200kb 줄이기',
        '사진 200킬로 이하',
        '200kb 사진 만들기',
        '이미지 200kb 압축',
      ],
    },
    'resize-image': {
      name: '이미지 크기 조절',
      summary: '픽셀, 퍼센트, 프리셋으로 사진 크기를 한 장 또는 여러 장 바꿔요.',
      keywords: [
        '사진 크기 조절',
        '이미지 사이즈 변경',
        '사진 리사이즈',
        '이미지 크기 줄이기',
        '사진 해상도 변경',
      ],
    },
    'batch-resize-images': {
      name: '이미지 일괄 크기 조절',
      summary: '사진 여러 장을 같은 크기로 바꾸고 ZIP으로 받아요.',
      keywords: [
        '사진 여러 장 크기 조절',
        '이미지 대량 리사이즈',
        '사진 일괄 사이즈 변경',
        '사진 한번에 줄이기',
        '이미지 일괄 리사이즈',
      ],
    },
    'watermark-image': {
      name: '이미지 워터마크',
      summary: '사진에 글자나 로고를 모서리 또는 반복해서 넣어요.',
      keywords: [
        '사진 워터마크 넣기',
        '이미지 로고 삽입',
        '사진 도장 넣기',
        '사진 문구 넣기',
        '워터마크 만들기',
      ],
    },
    'social-image-resizer': {
      name: 'SNS 이미지 크기 조절',
      summary: '인스타그램, 스토리, YouTube, X, LinkedIn 크기로 한 번에 바꿔요.',
      keywords: [
        '인스타 사진 크기',
        'sns 이미지 사이즈',
        '유튜브 썸네일 크기',
        '스토리 사이즈 변환',
        '인스타그램 규격',
      ],
    },
    'crop-image': {
      name: '이미지 자르기',
      summary: '원하는 영역이나 1:1, 4:5, 16:9 같은 비율로 사진을 잘라요.',
      keywords: ['사진 자르기', '이미지 크롭', '사진 비율 자르기', '사진 편집 자르기', '이미지 잘라내기'],
    },
    'passport-photo-maker': {
      name: '여권 사진 만들기',
      summary: '사진을 여권, 비자 규격에 맞춰 잘라서 인쇄용으로 만들어요.',
      keywords: ['여권 사진 규격', '증명사진 만들기', '비자 사진 크기', '여권사진 자르기', '증명사진 규격'],
    },
    'rotate-image': {
      name: '이미지 회전',
      summary: '사진을 90도 또는 원하는 각도로 돌려요.',
      keywords: ['사진 돌리기', '이미지 방향 바꾸기', '사진 회전 무료', '사진 기울기 조정', '사진 90도 회전'],
    },
    'flip-image': {
      name: '이미지 뒤집기',
      summary: '사진을 좌우 또는 상하로 뒤집어요.',
      keywords: ['사진 반전', '이미지 좌우 반전', '사진 거울 모드', '사진 상하 반전', '사진 뒤집기 무료'],
    },
    'exif-remover': {
      name: 'EXIF 삭제',
      summary: '재저장 없이 사진의 위치, 카메라 등 숨은 정보를 지워요.',
      keywords: ['사진 위치정보 삭제', 'exif 제거', '사진 정보 지우기', '사진 gps 삭제', '메타데이터 삭제'],
    },
    'exif-viewer': {
      name: 'EXIF 보기',
      summary: '사진에 숨은 카메라, 날짜, 설정, GPS 위치를 확인해요.',
      keywords: ['사진 정보 보기', '사진 촬영 정보', 'exif 확인', '사진 위치 확인', '사진 메타데이터 보기'],
    },
    'svg-to-png': {
      name: 'SVG PNG 변환',
      summary: 'SVG를 원하는 크기의 PNG로 바꿔요. 투명도도 유지해요.',
      keywords: ['svg png 변환', 'svg 이미지 변환', 'svg png로 저장', '벡터 png 변환', 'svg를 png로'],
    },
    'svg-to-jpg': {
      name: 'SVG JPG 변환',
      summary: 'SVG를 원하는 크기의 JPG로 바꿔요.',
      keywords: ['svg jpg 변환', 'svg jpg로 저장', '벡터 jpg 변환', 'svg 이미지 jpg', 'svg를 jpg로'],
    },
    'favicon-generator': {
      name: '파비콘 만들기',
      summary: '사진 한 장으로 ICO, PNG, 매니페스트, HTML 파비콘 세트를 만들어요.',
      keywords: ['파비콘 생성', '파비콘 제작', 'favicon 만들기', '사이트 아이콘 만들기', '웹사이트 아이콘'],
    },
    'remove-background': {
      name: '배경 제거',
      summary: '온디바이스 AI로 사진 배경을 지워요. 투명 PNG, 새 배경색, 흐림 지원.',
      keywords: ['누끼 따기', '배경 지우기', '사진 배경 제거', '누끼 무료', '이미지 배경 삭제'],
    },
    'image-to-text': {
      name: '이미지 텍스트 추출 (OCR)',
      summary: '사진과 스크린샷의 글자를 17개 언어로 내 기기에서 복사해요.',
      keywords: ['사진 글자 추출', '이미지 글자 인식', '사진 텍스트 변환', 'ocr 한글', '캡처 글자 복사'],
    },
    'image-upscaler': {
      name: '이미지 확대 (AI)',
      summary: 'AI로 이미지를 2배 또는 4배로 키워요. 내 기기에서 실행돼요.',
      keywords: [
        '이미지 화질 개선',
        '사진 해상도 높이기',
        '사진 확대 ai',
        '저화질 사진 선명하게',
        '이미지 업스케일',
      ],
    },
    // Video & Audio
    'video-converter': {
      name: '동영상 변환',
      summary: '동영상을 MP4, WebM, MOV, MKV로 브라우저에서 변환해요.',
      keywords: ['동영상 형식 변환', '영상 변환 무료', '비디오 변환', '영상 포맷 변경', '동영상 확장자 변경'],
    },
    'mov-to-mp4': {
      name: 'MOV MP4 변환',
      summary: '아이폰, QuickTime MOV 영상을 어디서나 재생되는 MP4로 바꿔요.',
      keywords: ['mov mp4 변환', '아이폰 동영상 mp4', 'mov 변환', 'mov 재생 안 될 때', '아이폰 영상 변환'],
    },
    'mp4-to-webm': {
      name: 'MP4 WebM 변환',
      summary: 'MP4를 웹사이트용으로 작은 WebM으로 바꿔요.',
      keywords: ['mp4 webm 변환', 'mp4 웹엠', 'webm 만들기', 'mp4 webm으로 저장', '영상 webm 변환'],
    },
    'webm-to-mp4': {
      name: 'WebM MP4 변환',
      summary: 'WebM 영상과 화면 녹화를 어떤 플레이어든 재생되는 MP4로 바꿔요.',
      keywords: ['webm mp4 변환', 'webm 변환', '웹엠 mp4', 'webm 재생 안 될 때', 'webm mp4로 저장'],
    },
    'mkv-to-mp4': {
      name: 'MKV MP4 변환',
      summary: 'MKV 영상을 휴대폰과 TV에서 재생되는 MP4로 바꿔요.',
      keywords: ['mkv mp4 변환', 'mkv 변환', 'mkv 재생 안 될 때', 'mkv tv 재생', 'mkv mp4로 저장'],
    },
    'mute-video': {
      name: '동영상 소리 제거',
      summary: '화면은 그대로 두고 동영상의 소리만 없애요.',
      keywords: ['영상 소리 끄기', '동영상 음소거', '영상 소리 없애기', '비디오 무음 처리', '영상 소리 삭제'],
    },
    'extract-audio': {
      name: '동영상에서 오디오 추출',
      summary: '동영상 소리를 M4A, WAV, OGG로 저장해요.',
      keywords: [
        '영상 소리 추출',
        '동영상 mp3 추출',
        '영상에서 음악 뽑기',
        '영상 오디오 저장',
        '동영상 소리만',
      ],
    },
    'mp4-to-wav': {
      name: 'MP4 WAV 변환',
      summary: 'MP4 영상의 소리를 압축 없는 WAV 파일로 저장해요.',
      keywords: ['mp4 wav 변환', '영상 wav 추출', 'mp4 소리 wav', 'mp4 wav로 저장', '영상 소리 wav'],
    },
    'audio-converter': {
      name: '오디오 변환',
      summary: '소리를 M4A, WAV, OGG, WebM 오디오로 서로 변환해요.',
      keywords: ['오디오 형식 변환', '음악 파일 변환', '음원 변환', '소리 파일 변환', '오디오 확장자 변경'],
    },
    'm4a-to-wav': {
      name: 'M4A WAV 변환',
      summary: 'M4A, AAC 소리를 편집용 WAV로 바꿔요.',
      keywords: ['m4a wav 변환', 'm4a 변환', 'aac wav 변환', 'm4a wav로 저장', '녹음 파일 wav 변환'],
    },
    'wav-to-m4a': {
      name: 'WAV M4A 변환',
      summary: 'WAV 녹음을 용량 작은 M4A로 줄여요.',
      keywords: ['wav m4a 변환', 'wav 용량 줄이기', 'wav 압축', 'wav m4a로 저장', 'wav 변환'],
    },
    'rotate-video': {
      name: '동영상 회전',
      summary: '동영상을 90, 180, 270도 돌리거나 뒤집어요.',
      keywords: ['영상 돌리기', '동영상 방향 바꾸기', '영상 회전 무료', '영상 가로 세로 변경', '영상 뒤집기'],
    },
    'crop-video': {
      name: '동영상 자르기',
      summary: '동영상을 정사각형, 세로 9:16, 16:9, 4:5로 잘라요.',
      keywords: ['영상 크롭', '영상 비율 변경', '동영상 화면 자르기', '영상 세로 변환', '릴스 비율 자르기'],
    },
    'resize-video': {
      name: '동영상 크기 조절',
      summary: '동영상을 1080p, 720p, 480p로 줄여 용량을 낮춰요.',
      keywords: [
        '영상 해상도 변경',
        '영상 사이즈 줄이기',
        '동영상 해상도 낮추기',
        '영상 리사이즈',
        '영상 화질 줄이기',
      ],
    },
    'change-video-speed': {
      name: '동영상 속도 조절',
      summary: '동영상을 0.5배속부터 4배속까지 빠르게 또는 느리게 바꿔요.',
      keywords: ['영상 배속 변경', '영상 빠르게', '영상 느리게', '슬로우 모션 만들기', '영상 재생 속도'],
    },
    'normalize-audio': {
      name: '음량 평준화',
      summary: '소리나 영상의 음량을 고르게 맞춰 가장 큰 소리가 최대치 바로 아래에 오게 해요.',
      keywords: [
        '볼륨 균일하게',
        '소리 크기 맞추기',
        '오디오 볼륨 평준화',
        '음량 정규화',
        '소리 크기 일정하게',
      ],
    },
    'change-audio-volume': {
      name: '볼륨 조절',
      summary: '소리나 영상의 볼륨을 무음부터 300%까지 키우거나 줄여요.',
      keywords: ['소리 키우기', '영상 볼륨 높이기', '오디오 볼륨 증폭', '소리 줄이기', '영상 소리 크게'],
    },
    'stereo-to-mono': {
      name: '스테레오 모노 변환',
      summary: '스테레오 소리를 채널 하나로 합쳐요.',
      keywords: ['스테레오 모노', '모노로 바꾸기', '오디오 모노 변환', '소리 모노 믹스', '양쪽 소리 합치기'],
    },
    'compress-video': {
      name: '동영상 압축',
      summary: '화질 프리셋으로 브라우저에서 영상 용량을 확 줄여요.',
      keywords: [
        '영상 용량 줄이기',
        '동영상 용량 줄이는 법',
        '영상 압축 무료',
        '비디오 압축',
        '영상 크기 줄이기',
      ],
    },
    'compress-video-to-size': {
      name: '동영상 용량 지정 압축',
      summary: '25MB처럼 원하는 용량을 정하면 그 아래로 영상을 줄여 줘요.',
      keywords: [
        '영상 용량 맞추기',
        '영상 목표 용량 압축',
        '영상 용량 지정',
        '영상 mb로 줄이기',
        '동영상 사이즈 맞춤',
      ],
    },
    'compress-video-to-10mb': {
      name: '동영상 10MB 이하로 압축',
      summary: '영상을 10MB 아래로 줄여 채팅과 게시판에 올릴 수 있어요.',
      keywords: [
        '영상 10mb 이하',
        '동영상 10메가 줄이기',
        '영상 용량 10mb',
        '10mb 영상 만들기',
        '영상 10mb 압축',
      ],
    },
    'compress-video-to-25mb': {
      name: '동영상 25MB 이하로 압축',
      summary: '영상을 25MB 아래로 줄여 이메일에 첨부할 수 있어요.',
      keywords: [
        '영상 25mb 이하',
        '동영상 25메가 줄이기',
        '영상 메일 첨부 용량',
        '25mb 영상 만들기',
        '영상 25mb 압축',
      ],
    },
    'trim-video': {
      name: '동영상 자르기 (시간)',
      summary: '영상의 앞뒤를 잘라내요. 가능하면 화질 손실이 없어요.',
      keywords: [
        '영상 편집 자르기',
        '동영상 구간 자르기',
        '영상 시작 끝 자르기',
        '영상 컷 편집',
        '영상 자르기 무료',
      ],
    },
    'video-to-gif': {
      name: '동영상 GIF 변환',
      summary: '영상 클립을 움직이는 GIF로 만들어요. 시작, 길이, 속도, 크기를 정해요.',
      keywords: ['영상 gif 변환', '동영상 gif 만들기', '영상 짤 만들기', '영상 gif로 저장', '움짤 만들기'],
    },
    'mp4-to-gif': {
      name: 'MP4 GIF 변환',
      summary: 'MP4 영상을 브라우저에서 움직이는 GIF로 바꿔요.',
      keywords: ['mp4 gif 변환', 'mp4 움짤', 'mp4 gif 만들기', 'mp4 gif로 저장', 'mp4 짤 변환'],
    },
    'mov-to-gif': {
      name: 'MOV GIF 변환',
      summary: '아이폰 MOV 영상을 움직이는 GIF로 바꿔요.',
      keywords: ['mov gif 변환', '아이폰 영상 gif', 'mov 움짤', 'mov gif 만들기', '아이폰 gif 만들기'],
    },
    'webm-to-gif': {
      name: 'WebM GIF 변환',
      summary: 'WebM 영상이나 화면 녹화를 움직이는 GIF로 바꿔요.',
      keywords: ['webm gif 변환', 'webm 움짤', 'webm gif 만들기', '화면 녹화 gif', 'webm gif로 저장'],
    },
    'video-to-images': {
      name: '동영상 이미지 추출',
      summary: '영상에서 프레임을 PNG, JPG, WebP로 저장해요. 한 장, 여러 장, 몇 초마다 가능해요.',
      keywords: ['영상 캡처', '동영상 프레임 추출', '영상 사진으로 저장', '영상 스크린샷', '영상 장면 캡처'],
    },
    'audio-trimmer': {
      name: '오디오 자르기',
      summary: '파형을 보면서 소리를 자르고 페이드 인/아웃을 넣어요. 업로드 없음.',
      keywords: ['mp3 자르기', '음악 자르기', '소리 파일 편집', '오디오 구간 자르기', '벨소리 만들기'],
    },
    'audio-fade': {
      name: '오디오 페이드 인/아웃',
      summary: '처음엔 서서히 커지고 끝에는 서서히 작아지게 해요. 파형을 보며 조절해요.',
      keywords: [
        '페이드 인 페이드 아웃',
        '소리 서서히 커지게',
        '음악 페이드',
        '오디오 페이드 효과',
        '소리 서서히 작게',
      ],
    },
    'voice-recorder': {
      name: '음성 녹음기',
      summary: '마이크로 목소리를 녹음하고 다운로드해요. 업로드 없음.',
      keywords: ['녹음하기', '마이크 녹음', '온라인 녹음기', '음성 녹음 무료', '목소리 녹음'],
    },
    'screen-recorder': {
      name: '화면 녹화',
      summary: '화면, 창, 탭을 녹화해요. 소리도 같이 녹음할 수 있어요.',
      keywords: ['컴퓨터 화면 녹화', '화면 녹화 무료', 'pc 화면 녹화', '화면 캡처 영상', '온라인 화면 녹화'],
    },
    'webcam-recorder': {
      name: '웹캠 녹화',
      summary: '카메라와 마이크로 영상을 녹화하고 다운로드해요.',
      keywords: ['웹캠 촬영', '카메라 녹화', '웹캠 녹화 온라인', '영상 촬영', '캠 녹화'],
    },
    // Convert & Archive
    'zip-files': {
      name: 'ZIP 압축',
      summary: '파일과 폴더를 브라우저에서 ZIP으로 묶어요.',
      keywords: ['zip 압축하기', '파일 압축', '폴더 압축', 'zip 만들기', '압축 파일 만들기'],
    },
    'unzip-files': {
      name: 'ZIP 압축 풀기',
      summary: 'ZIP을 열어 내용을 보고 필요한 파일만 저장해요.',
      keywords: ['zip 풀기', '압축 해제', '압축 파일 열기', 'zip 열기', '온라인 압축 풀기'],
    },
    'gzip-compress': {
      name: 'Gzip 압축',
      summary: '브라우저 내장 gzip으로 파일을 .gz로 압축해요.',
      keywords: ['gz 압축', 'gzip 파일 만들기', 'gz 파일 만들기', '파일 gzip 압축', 'gz로 압축'],
    },
    'gunzip-file': {
      name: 'Gunzip (.gz 열기)',
      summary: '.gz 파일을 브라우저에서 풀어요.',
      keywords: ['gz 풀기', 'gz 파일 열기', 'gz 압축 해제', 'gunzip 풀기', 'gz 파일 변환'],
    },
    // Writing
    'word-counter': {
      name: '단어 수 세기',
      summary: '입력하는 대로 단어, 글자, 문장 수와 읽는 시간을 세요.',
      keywords: ['단어 수 계산', '단어 개수', '글자수 세기', '워드 카운터', '단어수 계산기'],
    },
    'character-counter': {
      name: '글자 수 세기',
      summary: '공백 포함, 제외 글자 수를 세고 플랫폼별 글자 제한을 확인해요.',
      keywords: ['글자수 계산기', '글자수 세기 공백 포함', '자소서 글자수', '글자 수 확인', 'byte 계산'],
    },
    'readability-score': {
      name: '가독성 점수',
      summary: '글의 읽기 쉬운 정도, 학년 수준, 수동태 힌트를 알려 줘요.',
      keywords: ['글 난이도 분석', '영어 가독성 검사', '플레시 점수', '문장 난이도', '글 읽기 쉬운지 확인'],
    },
    'keyword-density-checker': {
      name: '키워드 밀도 검사',
      summary: '글에서 가장 많이 반복된 단어와 구문, 횟수를 확인해요.',
      keywords: ['키워드 밀도 분석', '단어 빈도 분석', '반복 단어 찾기', 'seo 키워드 밀도', '단어 빈도수'],
    },
    'reading-time-calculator': {
      name: '읽는 시간 계산기',
      summary: '글을 눈으로 읽는 시간과 소리 내어 읽는 시간을 알려 줘요.',
      keywords: ['읽는 시간 계산', '독서 시간', '발표 시간 계산', '낭독 시간', '스피치 시간'],
    },
    'case-converter': {
      name: '대소문자 변환',
      summary: '대문자, 소문자, Title, Sentence, camelCase, snake_case 등을 한곳에서 바꿔요.',
      keywords: [
        '영어 대소문자 변환',
        '대소문자 바꾸기',
        '영문 대문자 소문자',
        '케이스 변환',
        '텍스트 케이스',
      ],
    },
    'uppercase-converter': {
      name: '대문자 변환',
      summary: '어떤 글이든 모두 대문자로 바꿔요.',
      keywords: ['영어 대문자로', '소문자 대문자 변환', '대문자 변환기', '영문 대문자 변환', '전부 대문자'],
    },
    'lowercase-converter': {
      name: '소문자 변환',
      summary: '어떤 글이든 모두 소문자로 바꿔요.',
      keywords: ['영어 소문자로', '대문자 소문자 변환', '소문자 변환기', '영문 소문자 변환', '전부 소문자'],
    },
    'title-case-converter': {
      name: '제목 대소문자 변환',
      summary: '스타일 가이드에 맞게 제목의 단어 첫 글자를 대문자로 바꿔요.',
      keywords: [
        '영어 제목 대문자',
        '타이틀 케이스',
        '단어 첫 글자 대문자',
        '영문 제목 변환',
        '첫글자 대문자',
      ],
    },
    'sentence-case-converter': {
      name: '문장 대소문자 변환',
      summary: '각 문장의 첫 단어만 대문자가 되도록 고쳐요.',
      keywords: [
        '문장 첫 글자 대문자',
        '센텐스 케이스',
        '영어 문장 대문자 수정',
        '첫 글자만 대문자',
        '문장 케이스',
      ],
    },
    'camel-case-converter': {
      name: 'camelCase 변환',
      summary: '단어나 식별자를 camelCase로 바꿔요.',
      keywords: ['카멜 케이스', '카멜케이스 변환', '변수명 camelCase', '낙타 표기법', 'camel case 변환'],
    },
    'snake-case-converter': {
      name: 'snake_case 변환',
      summary: '단어나 식별자를 snake_case 또는 CONSTANT_CASE로 바꿔요.',
      keywords: [
        '스네이크 케이스',
        '스네이크케이스 변환',
        '변수명 snake_case',
        '언더바 표기법',
        'snake case 변환',
      ],
    },
    'kebab-case-converter': {
      name: 'kebab-case 변환',
      summary: '단어나 식별자를 kebab-case로 바꿔요.',
      keywords: ['케밥 케이스', '케밥케이스 변환', '하이픈 표기법', 'css 클래스명 변환', 'kebab case 변환'],
    },
    'text-diff-checker': {
      name: '텍스트 비교',
      summary: '두 글을 나란히 놓고 추가, 삭제된 줄을 하나하나 확인해요.',
      keywords: ['텍스트 차이 비교', '문서 비교', '글 비교 사이트', '두 글 다른 점', '텍스트 비교 무료'],
    },
    'lorem-ipsum-generator': {
      name: '로렘 입숨 생성기',
      summary: '더미 문단, 문장, 단어, 목록을 한 번에 만들어요.',
      keywords: ['더미 텍스트', '로렘입숨', 'lorem ipsum', '샘플 텍스트 생성', '임시 텍스트'],
    },
    'markdown-editor': {
      name: '마크다운 편집기',
      summary: '마크다운을 쓰면서 바로 미리보고 깔끔한 HTML로 복사, 다운로드해요.',
      keywords: ['마크다운 에디터', 'md 편집기', '마크다운 미리보기', '마크다운 작성', '마크다운 온라인'],
    },
    'markdown-to-html': {
      name: '마크다운 HTML 변환',
      summary: '마크다운을 어디든 붙여넣을 수 있는 깨끗한 HTML로 바꿔요.',
      keywords: ['마크다운 html 변환', 'md html 변환', '마크다운 변환', 'md to html', '마크다운 코드 변환'],
    },
    'markdown-toc-generator': {
      name: '마크다운 목차 생성',
      summary: '마크다운 제목으로 링크가 걸린 목차를 만들어요.',
      keywords: ['마크다운 목차 만들기', 'md 목차 생성', 'toc 생성기', '마크다운 toc', 'readme 목차'],
    },
    'citation-generator': {
      name: '인용 생성기',
      summary: '도서, 웹사이트, 논문, 동영상을 APA, MLA, Chicago, Harvard 양식으로 인용해요.',
      keywords: ['참고문헌 만들기', '참고문헌 작성', '출처 표기', '인용 양식', '레퍼런스 생성기'],
    },
    'apa-citation-generator': {
      name: 'APA 인용 생성기',
      summary: 'APA 7판 참고문헌과 본문 인용을 만들어요.',
      keywords: ['apa 참고문헌', 'apa 양식', 'apa 7판', 'apa 인용 만들기', 'apa 출처 표기'],
    },
    'mla-citation-generator': {
      name: 'MLA 인용 생성기',
      summary: 'MLA 9판 인용 목록과 본문 인용을 만들어요.',
      keywords: ['mla 참고문헌', 'mla 양식', 'mla 9판', 'mla 인용 만들기', 'mla 출처 표기'],
    },
    'chicago-citation-generator': {
      name: 'Chicago 인용 생성기',
      summary: 'Chicago 17판 참고문헌과 각주를 만들어요.',
      keywords: ['시카고 양식 참고문헌', '시카고 인용', 'chicago 양식', '시카고 각주', '시카고 스타일'],
    },
    'harvard-referencing-generator': {
      name: 'Harvard 인용 생성기',
      summary: 'Harvard 양식의 참고문헌과 본문 인용을 만들어요.',
      keywords: ['하버드 양식 참고문헌', '하버드 인용', 'harvard 양식', '하버드 레퍼런싱', '하버드 스타일'],
    },
    'bibliography-manager': {
      name: '참고문헌 관리',
      summary: '인용을 내 기기에 저장하고 정렬해서 BibTeX, RIS로 내보내요.',
      keywords: ['참고문헌 정리', '논문 레퍼런스 관리', '참고문헌 목록', 'bibtex 내보내기', '인용 저장'],
    },
    'remove-duplicate-lines': {
      name: '중복 줄 삭제',
      summary: '목록에서 반복된 줄을 지우고 처음 나온 줄만 남겨요.',
      keywords: ['중복 제거', '중복 줄 제거', '중복 데이터 삭제', '중복 단어 삭제', '목록 중복 없애기'],
    },
    'sort-lines': {
      name: '줄 정렬',
      summary: '줄을 가나다순, 숫자순, 길이순으로 오름차순, 내림차순 정렬해요.',
      keywords: ['텍스트 정렬', '가나다순 정렬', '목록 정렬', '줄 순서 정렬', '알파벳 정렬'],
    },
    'shuffle-lines': {
      name: '줄 섞기',
      summary: '목록의 줄 순서를 무작위로 섞어요.',
      keywords: ['목록 섞기', '순서 랜덤', '줄 랜덤 섞기', '무작위 순서', '리스트 섞기'],
    },
    'reverse-lines': {
      name: '줄 순서 뒤집기',
      summary: '목록을 거꾸로 뒤집어 마지막 줄이 맨 위에 오게 해요.',
      keywords: ['줄 순서 반대로', '목록 뒤집기', '텍스트 역순', '줄 거꾸로', '줄 역순 정렬'],
    },
    'remove-empty-lines': {
      name: '빈 줄 삭제',
      summary: '어떤 글이든 비어 있는 줄을 지워요.',
      keywords: ['공백 줄 제거', '빈 줄 없애기', '빈 행 삭제', '공백 라인 삭제', '엔터 줄 지우기'],
    },
    'add-line-numbers': {
      name: '줄 번호 붙이기',
      summary: '글의 모든 줄 앞에 번호를 붙여요.',
      keywords: ['행 번호 추가', '줄 번호 매기기', '라인 넘버', '텍스트 번호 붙이기', '번호 매기기'],
    },
    'find-and-replace': {
      name: '찾아 바꾸기',
      summary: '텍스트를 한꺼번에 바꿔요. 정규식도 쓸 수 있어요.',
      keywords: ['일괄 바꾸기', '텍스트 치환', '문자 바꾸기', '찾아바꾸기 온라인', '단어 일괄 변경'],
    },
    'text-cleaner': {
      name: '텍스트 정리',
      summary: '불필요한 공백과 빈 줄을 지우고 HTML 태그를 없애고 따옴표를 고쳐요.',
      keywords: ['공백 제거', '텍스트 정리 도구', '특수문자 제거', 'html 태그 제거', '글 정리'],
    },
    'email-extractor': {
      name: '이메일 추출',
      summary: '어떤 글에서든 이메일 주소를 모두 뽑아내요.',
      keywords: ['이메일 주소 추출', '이메일 뽑기', '메일 주소 모으기', '텍스트에서 이메일', '이메일 수집'],
    },
    'url-extractor': {
      name: 'URL 추출',
      summary: '어떤 글에서든 링크를 모두 뽑아내요.',
      keywords: ['링크 추출', 'url 뽑기', '주소 추출', '텍스트에서 링크', '링크 모으기'],
    },
    'number-extractor': {
      name: '숫자 추출',
      summary: '어떤 글에서든 숫자를 모두 뽑아내요.',
      keywords: ['숫자만 추출', '텍스트에서 숫자', '숫자 뽑기', '숫자만 남기기', '숫자 모으기'],
    },
    'hashtag-extractor': {
      name: '해시태그 추출',
      summary: '어떤 글에서든 해시태그를 모두 뽑아내요.',
      keywords: ['해시태그 뽑기', '해시태그 모으기', '태그 추출', '텍스트에서 해시태그', '# 태그 추출'],
    },
    'phone-number-extractor': {
      name: '전화번호 추출',
      summary: '어떤 글에서든 전화번호를 모두 뽑아내요.',
      keywords: ['전화번호 뽑기', '연락처 추출', '전화번호 모으기', '텍스트에서 전화번호', '번호 추출'],
    },
    'fancy-text-generator': {
      name: '특수문자 글꼴 생성기',
      summary: '볼드, 필기체, 버블 등 유니코드 글꼴로 소개글용 글자를 꾸며요.',
      keywords: ['예쁜 글씨체', '인스타 글꼴', '특이한 글씨체', '영문 폰트 변환', '꾸미기 글자'],
    },
    'bold-text-generator': {
      name: '볼드 글씨 생성기',
      summary: '어떤 소개글이나 게시글에도 붙여넣을 수 있는 굵은 글자를 만들어요.',
      keywords: ['굵은 글씨 만들기', '인스타 볼드체', '굵은 영어 글씨', '볼드 텍스트', '굵은 글꼴 복사'],
    },
    'upside-down-text': {
      name: '글자 뒤집기',
      summary: '유니코드 문자로 글자를 위아래로 뒤집어요.',
      keywords: ['거꾸로 글씨', '글자 뒤집기 영어', '뒤집어진 글자', 'upside down 글씨', '거꾸로 문자'],
    },
    'strikethrough-text-generator': {
      name: '취소선 글씨 생성기',
      summary: '어디서나 쓸 수 있는 취소선을 글자에 그어요.',
      keywords: ['취소선 만들기', '글자 줄 긋기', '취소선 복사', '취소선 텍스트', '줄 그은 글씨'],
    },
    'slug-generator': {
      name: '슬러그 생성기',
      summary: '제목을 깔끔한 URL 슬러그로 바꿔요.',
      keywords: ['url 슬러그 만들기', '주소 만들기', 'permalink 생성', '영문 주소 변환', '슬러그 변환'],
    },
    'number-to-words': {
      name: '숫자 영어 변환',
      summary: '숫자를 영어 단어와 서수로 써요.',
      keywords: ['숫자 영어로', '숫자 영어로 읽기', '수를 영어로 쓰기', '영어 숫자 읽기', '숫자 영어 표기'],
    },
    'amount-in-words': {
      name: '금액 영어 변환',
      summary: '수표와 청구서용으로 금액을 영어 단어로 써요.',
      keywords: ['금액 영어로', '금액 영어 표기', '수표 금액 쓰기', '돈 영어로 읽기', '금액 영문 표기'],
    },
    'text-summarizer': {
      name: '텍스트 요약',
      summary: 'AI 없이 오프라인으로 긴 글에서 핵심 문장을 골라요.',
      keywords: ['글 요약', '문서 요약', '긴 글 요약하기', '요약 도구', '자동 요약'],
    },
    'spell-checker': {
      name: '맞춤법·문법 검사',
      summary: '텍스트를 어디에도 보내지 않고 철자와 간단한 문법 실수를 찾아요.',
      keywords: ['맞춤법 검사기', '영어 문법 검사', '철자 검사', '영어 스펠링 체크', '문법 체크'],
    },
    'text-to-handwriting': {
      name: '손글씨 변환',
      summary: '입력한 글을 손으로 쓴 노트 페이지로 바꾸고 PDF로 저장해요.',
      keywords: ['손글씨 만들기', '손글씨 폰트 변환', '텍스트 손글씨 변환', '노트 손글씨', '필기체 변환'],
    },
    // Study
    'gpa-calculator': {
      name: '학점 계산기',
      summary: '학점 수를 넣어 이번 학기 평점을 4.0, 5.0, 영국식으로 계산해요.',
      keywords: ['평점 계산기', 'gpa 계산', '평균 학점 계산', '학점 평균 계산기', '학기 평점 계산'],
    },
    'grade-calculator': {
      name: '성적 계산기',
      summary: '가중치가 있는 과제, 시험으로 과목 성적을 계산해요.',
      keywords: ['과목 성적 계산', '성적 비율 계산', '점수 계산기', '과제 시험 성적 계산', '학점 비율 계산'],
    },
    'final-grade-calculator': {
      name: '기말고사 목표 점수 계산기',
      summary: '목표 성적을 받으려면 기말고사에서 몇 점이 필요한지 알려 줘요.',
      keywords: [
        '기말 몇 점 받아야',
        '목표 학점 필요 점수',
        '기말고사 점수 계산',
        '기말 목표 점수',
        'a 받으려면 기말 점수',
      ],
    },
    'cumulative-gpa-calculator': {
      name: '누적 평점 계산기',
      summary: '이전 평점과 이번 학기를 합쳐 새 누적 평점을 계산해요.',
      keywords: ['누적 학점 계산', '전체 평점 계산', '총 평점 계산', '누적 gpa', '전체 평균 학점'],
    },
    'weighted-gpa-calculator': {
      name: '가중 평점 계산기',
      summary: '우등반과 AP 수업을 반영해 5.0 만점으로 계산해요.',
      keywords: ['ap gpa 계산', '가중 gpa', '우등반 평점', '가중 학점 계산', 'weighted gpa'],
    },
    'percentage-to-gpa-converter': {
      name: '백분율 평점 변환',
      summary: '백분율 점수를 등급과 4.0 평점으로 바꿔요.',
      keywords: ['점수 학점 변환', '백분율 gpa 변환', '퍼센트 학점 환산', '100점 4.5 환산', '점수 등급 변환'],
    },
    'cgpa-to-percentage-calculator': {
      name: 'CGPA 백분율 변환',
      summary: '10점 만점 CGPA를 백분율로, 또는 그 반대로 바꿔요.',
      keywords: ['cgpa 퍼센트 변환', 'cgpa 환산', 'cgpa percentage', '10점 만점 환산', 'cgpa 점수 변환'],
    },
    flashcards: {
      name: '암기 카드',
      summary: '덱을 만들고 간격 반복으로 공부해요. 카드는 내 기기에만 있어요.',
      keywords: ['플래시카드', '단어 암기 카드', '암기장 만들기', '간격 반복 학습', '단어장 만들기'],
    },
    'words-to-pages-calculator': {
      name: '단어 수 페이지 계산기',
      summary: '글꼴과 줄 간격에 따라 단어 수가 몇 페이지인지 계산해요.',
      keywords: [
        '글자수 페이지 변환',
        '영어 에세이 분량',
        '단어 몇 장',
        '페이지 분량 계산',
        '레포트 분량 계산',
      ],
    },
    'typing-speed-test': {
      name: '타자 속도 테스트',
      summary: '분당 단어 수와 정확도를 측정해요.',
      keywords: ['타자 연습', '타자 속도 측정', '타이핑 테스트', '타자 검정', '영타 속도'],
    },
    'resume-builder': {
      name: '이력서 만들기',
      summary: '템플릿으로 이력서를 만들고 미리 보면서 PDF로 저장해요.',
      keywords: ['이력서 양식', '이력서 작성', 'cv 만들기', '이력서 pdf', '이력서 템플릿'],
    },
    'latex-editor': {
      name: 'LaTeX 편집기',
      summary: 'LaTeX를 작성해 업로드 없이 브라우저에서 진짜 PDF로 만드세요.',
      keywords: ['latex 온라인', '오버리프 대안', 'latex 컴파일', 'latex 편집기', 'xelatex', '논문 템플릿'],
    },
    'latex-equation-editor': {
      name: 'LaTeX 수식 편집기',
      summary: '수식을 쓰면서 미리보고 PNG나 SVG로 내보내요.',
      keywords: ['라텍스 수식', '수식 편집기', '수식 이미지 변환', 'latex 수식 변환', '수식 입력기'],
    },
    'class-timetable-maker': {
      name: '시간표 만들기',
      summary: '주간 시간표를 짜서 이미지나 PDF로 내보내요.',
      keywords: ['수업 시간표', '대학교 시간표 만들기', '시간표 양식', '주간 시간표', '시간표 이미지'],
    },
    'assignment-tracker': {
      name: '과제·마감 관리',
      summary: '할 일과 마감일을 내 기기에서 관리해요.',
      keywords: ['과제 관리', '마감일 관리', '과제 체크리스트', '할 일 목록', '과제 달력'],
    },
    'cover-letter-builder': {
      name: '자기소개서 만들기',
      summary: '템플릿에 채워서 커버레터를 PDF로 저장해요.',
      keywords: ['커버레터 양식', '자기소개서 양식', '영문 커버레터', '커버레터 작성', '자소서 템플릿'],
    },
    'chemical-equation-balancer': {
      name: '화학 반응식 균형 맞추기',
      summary: '화학 반응식의 계수를 맞추고 몰질량을 계산해요.',
      keywords: ['화학 반응식 계수', '반응식 맞추기', '화학식 균형', '몰질량 계산', '화학 방정식'],
    },
    'periodic-table': {
      name: '주기율표',
      summary: '학생들이 자주 찾는 정보를 담은 인터랙티브 주기율표예요.',
      keywords: ['원소 주기율표', '원소 기호', '원소 정보', '주기율표 보기', '원자량 표'],
    },
    // Calculators
    'unit-converter': {
      name: '단위 변환기',
      summary: '길이, 무게, 온도, 넓이, 부피, 속도, 데이터 등을 변환해요.',
      keywords: ['단위 환산', '단위 변환 계산기', '단위 계산기', '단위 바꾸기', '단위 환산표'],
    },
    'length-converter': {
      name: '길이 변환',
      summary: '미터, 피트, 인치, 마일, 킬로미터 등을 서로 변환해요.',
      keywords: ['cm inch 변환', '인치 cm 변환', '피트 미터 변환', '마일 km 변환', '길이 단위 환산'],
    },
    'weight-converter': {
      name: '무게 변환',
      summary: '킬로그램, 파운드, 온스, 스톤, 톤을 서로 변환해요.',
      keywords: ['kg lb 변환', '파운드 kg 변환', '온스 그램 변환', '무게 단위 환산', '킬로그램 파운드'],
    },
    'temperature-converter': {
      name: '온도 변환',
      summary: '섭씨, 화씨, 켈빈, 랭킨을 서로 변환해요.',
      keywords: ['섭씨 화씨 변환', '화씨 섭씨 변환', '온도 환산', '켈빈 변환', '화씨 몇 도'],
    },
    'area-converter': {
      name: '면적 변환',
      summary: '제곱미터, 에이커, 헥타르, 제곱피트를 서로 변환해요.',
      keywords: ['평수 계산', '평 제곱미터 변환', '㎡ 평 변환', '면적 단위 환산', '평수 환산'],
    },
    'volume-converter': {
      name: '부피 변환',
      summary: '리터, 갤런, 컵, 밀리리터 등을 서로 변환해요.',
      keywords: ['리터 갤런 변환', 'ml 컵 변환', '부피 단위 환산', '갤런 리터', '용량 단위 변환'],
    },
    'speed-converter': {
      name: '속도 변환',
      summary: 'km/h, mph, m/s, 노트, 마하를 서로 변환해요.',
      keywords: ['km/h mph 변환', '속도 단위 환산', '시속 변환', '마일 시속 변환', '노트 km/h'],
    },
    'data-size-converter': {
      name: '데이터 용량 변환',
      summary: '비트, 바이트, KB, MB, GB, TB와 이진 KiB, MiB, GiB를 변환해요.',
      keywords: ['mb gb 변환', '용량 단위 변환', '바이트 환산', '기가 메가 변환', '데이터 단위 계산'],
    },
    'pressure-converter': {
      name: '압력 변환',
      summary: '파스칼, 바, psi, 기압, mmHg를 서로 변환해요.',
      keywords: ['압력 단위 환산', 'psi bar 변환', '기압 변환', 'kpa psi 변환', '압력 환산'],
    },
    'energy-converter': {
      name: '에너지 변환',
      summary: '줄, 칼로리, kWh, BTU를 서로 변환해요.',
      keywords: ['칼로리 줄 변환', 'kwh 변환', '에너지 단위 환산', 'j cal 변환', '열량 단위 변환'],
    },
    'time-converter': {
      name: '시간 단위 변환',
      summary: '초, 분, 시간, 일, 주, 년을 서로 변환해요.',
      keywords: ['시간 환산', '분 시간 변환', '초 분 변환', '일 시간 변환', '시간 단위 계산'],
    },
    'angle-converter': {
      name: '각도 변환',
      summary: '도, 라디안, 그레이드, 회전을 서로 변환해요.',
      keywords: ['도 라디안 변환', '라디안 계산', '각도 단위 환산', 'degree radian', '각도 환산'],
    },
    'power-converter': {
      name: '전력 변환',
      summary: '와트, 킬로와트, 마력을 서로 변환해요.',
      keywords: ['와트 마력 변환', 'kw 마력 변환', '전력 단위 환산', '마력 계산', 'w kw 변환'],
    },
    'scientific-calculator': {
      name: '공학용 계산기',
      summary: '삼각함수, 로그, 거듭제곱, 메모리를 입력해서 쓰는 계산기예요.',
      keywords: ['공학 계산기', '온라인 계산기', '과학 계산기', 'sin cos 계산', '로그 계산기'],
    },
    'graphing-calculator': {
      name: '그래프 계산기',
      summary: '함수 그래프를 그리고 슬라이더를 더해 값을 읽어요.',
      keywords: ['함수 그래프 그리기', '그래프 그리기', '수학 그래프', '데스모스 대체', '함수 그래프 계산기'],
    },
    'percentage-calculator': {
      name: '퍼센트 계산기',
      summary: 'X의 Y%, 몇 퍼센트인지, 변화율 등을 한 페이지에서 계산해요.',
      keywords: ['백분율 계산기', '퍼센트 구하기', '비율 계산', '% 계산기', '퍼센트 계산법'],
    },
    'percentage-change-calculator': {
      name: '변화율 계산기',
      summary: '한 숫자에서 다른 숫자로 몇 퍼센트 늘거나 줄었는지 구해요.',
      keywords: ['증가율 계산', '감소율 계산', '증감률 계산기', '퍼센트 증감', '변동률 계산'],
    },
    'percentage-increase-calculator': {
      name: '퍼센트 증가 계산기',
      summary: '숫자에 퍼센트를 더해요.',
      keywords: ['몇 퍼센트 올리기', '퍼센트 더하기', '가격 인상 계산', '증가율 적용', '% 증가 계산'],
    },
    'percentage-decrease-calculator': {
      name: '퍼센트 감소 계산기',
      summary: '숫자에서 퍼센트를 빼요.',
      keywords: ['몇 퍼센트 빼기', '퍼센트 빼기 계산', '가격 인하 계산', '감소율 적용', '% 감소 계산'],
    },
    'percentage-difference-calculator': {
      name: '퍼센트 차이 계산기',
      summary: '두 숫자가 몇 퍼센트 차이 나는지 구해요.',
      keywords: ['두 수 차이 퍼센트', '차이율 계산', '백분율 차이', '비교 퍼센트', '수치 차이 비율'],
    },
    'age-calculator': {
      name: '나이 계산기',
      summary: '정확한 나이를 년, 월, 일로 계산하고 다음 생일을 알려 줘요.',
      keywords: ['만 나이 계산기', '생년월일 나이 계산', '만나이 계산', '내 나이 계산', '생일 계산기'],
    },
    'date-difference-calculator': {
      name: '날짜 차이 계산기',
      summary: '두 날짜 사이의 일, 주, 개월, 년을 계산해요.',
      keywords: ['디데이 계산기', 'd-day 계산', '날짜 사이 일수', '두 날짜 사이', '며칠 남았는지'],
    },
    'add-days-to-date': {
      name: '날짜 더하기 빼기',
      summary: '날짜에 일, 주, 개월, 년을 더하거나 빼요.',
      keywords: ['날짜 계산기', '며칠 후 날짜', '100일 후 날짜', '몇 일 뒤 날짜', '날짜 더하기'],
    },
    'working-days-calculator': {
      name: '영업일 계산기',
      summary: '공휴일을 반영해 날짜 사이의 영업일을 세거나 영업일을 더해요.',
      keywords: ['영업일 계산', '근무일 계산', '평일 계산기', '업무일 계산', '워킹데이 계산'],
    },
    'week-number-calculator': {
      name: '주차 계산기',
      summary: '날짜의 ISO 주 번호와 올해 몇 번째 날인지 알려 줘요.',
      keywords: ['몇 주차 계산', '주차 확인', '올해 몇 주차', '주 번호 확인', '오늘 몇 주차'],
    },
    'bmi-calculator': {
      name: 'BMI 계산기',
      summary: '체질량지수와 내 키에 맞는 정상 체중 범위를 계산해요.',
      keywords: ['비만도 계산기', '체질량지수 계산', 'bmi 계산', '적정 체중 계산', '표준 체중 계산기'],
    },
    'loan-calculator': {
      name: '대출 계산기',
      summary: '월 납입액, 총 이자, 전체 상환 일정을 계산해요.',
      keywords: ['대출 이자 계산기', '월 상환액 계산', '대출 상환 계산', '원리금 균등 상환', '이자 계산기'],
    },
    'emi-calculator': {
      name: 'EMI 계산기',
      summary: '대출 월 상환액을 계산하고 이자 비중을 확인해요.',
      keywords: ['월 상환금 계산', 'emi 대출 계산', '원리금 계산', '할부 이자 계산', '대출 월 납입액'],
    },
    'mortgage-calculator': {
      name: '주택담보대출 계산기',
      summary: '재산세, 보험료, 수수료를 포함한 월 주택대출 상환액을 계산해요.',
      keywords: ['주담대 계산기', '주택대출 이자 계산', '모기지 계산기', '집 대출 월 상환', '주택 대출 계산'],
    },
    'compound-interest-calculator': {
      name: '복리 계산기',
      summary: '이자와 정기 입금으로 저축이 얼마나 불어나는지 확인해요.',
      keywords: ['복리 이자 계산', '적금 복리 계산', '복리 수익 계산', '저축 계산기', '이자 불리기'],
    },
    'discount-calculator': {
      name: '할인 계산기',
      summary: '세일 할인 후 가격을 계산해요. 필요하면 세금도 더해요.',
      keywords: ['할인율 계산기', '할인가 계산', '세일 가격 계산', '몇 퍼센트 할인', '할인 금액 계산'],
    },
    'tip-calculator': {
      name: '팁 계산기',
      summary: '팁을 계산하고 친구들과 나눠 내요.',
      keywords: ['더치페이 계산기', 'n분의 1 계산', '팁 계산', '계산서 나누기', '정산 계산기'],
    },
    'salary-converter': {
      name: '월급·시급 변환',
      summary: '시급을 연봉으로, 연봉을 시급으로 바꾸고 실수령액을 추정해요.',
      keywords: ['시급 월급 계산', '연봉 시급 변환', '연봉 실수령액', '시급 계산기', '월급 시급 환산'],
    },
    'profit-margin-calculator': {
      name: '마진율 계산기',
      summary: '원가와 판매가로 이익, 마진율, 마크업을 계산해요.',
      keywords: ['마진 계산', '이익률 계산', '판매 마진', '이윤 계산기', '원가 마진율'],
    },
    'break-even-calculator': {
      name: '손익분기점 계산기',
      summary: '비용을 메우려면 몇 개를 팔아야 하는지 계산해요.',
      keywords: ['bep 계산', '손익분기 계산', '손익분기점 구하기', '몇 개 팔아야', '손익 분기 판매량'],
    },
    'roi-calculator': {
      name: 'ROI 계산기',
      summary: '투자 수익률을 퍼센트로 계산해요.',
      keywords: ['투자수익률 계산', '수익률 계산기', 'roi 구하기', '투자 수익 계산', '수익률 구하기'],
    },
    'fraction-calculator': {
      name: '분수 계산기',
      summary: '분수와 대분수를 더하고 빼고 곱하고 나눠요.',
      keywords: ['분수 덧셈', '분수 계산', '분수 곱셈 나눗셈', '대분수 계산', '분수 사칙연산'],
    },
    'quadratic-equation-solver': {
      name: '이차방정식 풀이',
      summary: 'ax² + bx + c = 0을 복소수 근까지 단계별로 풀어요.',
      keywords: ['이차방정식 계산기', '근의 공식 계산', '이차방정식 풀기', '이차방정식 해', '판별식 계산'],
    },
    'linear-equation-solver': {
      name: '연립방정식 풀이',
      summary: '미지수 2~6개짜리 연립일차방정식을 풀어요.',
      keywords: [
        '연립방정식 계산기',
        '연립방정식 풀기',
        '일차방정식 풀이',
        '연립 방정식 해',
        '연립일차방정식',
      ],
    },
    'matrix-calculator': {
      name: '행렬 계산기',
      summary: '행렬의 덧셈, 곱셈, 전치, 역행렬, 행렬식을 계산해요.',
      keywords: ['행렬 곱셈', '역행렬 구하기', '행렬식 계산', '행렬 연산', '매트릭스 계산기'],
    },
    'permutation-combination-calculator': {
      name: '순열·조합 계산기',
      summary: 'nPr, nCr, 팩토리얼을 큰 수도 정확하게 계산해요.',
      keywords: ['순열 조합 계산', 'npr ncr 계산', '팩토리얼 계산', '경우의 수 계산', '조합 계산기'],
    },
    'prime-factorization-calculator': {
      name: '소인수분해 계산기',
      summary: '숫자를 소인수로 나누고 소수인지 확인해요.',
      keywords: ['소인수분해', '소수 판별', '소수 확인', '소수인지 확인', '약수 구하기'],
    },
    'statistics-calculator': {
      name: '통계 계산기',
      summary: '데이터의 평균, 중앙값, 최빈값, 사분위수, 표준편차를 계산해요.',
      keywords: ['평균 중앙값 계산', '통계 계산', '최빈값 구하기', '사분위수 계산', '데이터 통계'],
    },
    'standard-deviation-calculator': {
      name: '표준편차 계산기',
      summary: '표본, 모집단 표준편차와 분산을 풀이 과정과 함께 계산해요.',
      keywords: ['표준편차 구하기', '분산 계산', '표준편차 계산', '편차 계산기', '표본 표준편차'],
    },
    'number-base-converter': {
      name: '진법 변환기',
      summary: '2진수, 8진수, 10진수, 16진수, 36진수까지 변환해요.',
      keywords: ['2진수 10진수 변환', '16진수 변환', '진수 변환 계산기', '이진수 변환', '진법 계산'],
    },
    'currency-converter': {
      name: '환율 계산기',
      summary: '매일 갱신되는 환율로 환산해요. 오프라인용으로 저장돼요.',
      keywords: ['환율 변환', '달러 원 환율', '환전 계산기', '외화 환산', '엔화 환율 계산'],
    },
    // Dev & Data
    'json-formatter': {
      name: 'JSON 포맷터',
      summary: 'JSON을 보기 좋게 정리하고 오류가 난 줄과 열을 알려 줘요.',
      keywords: ['json 정렬', 'json 보기 좋게', 'json 뷰어', 'json pretty', 'json 예쁘게'],
    },
    'json-validator': {
      name: 'JSON 검사기',
      summary: 'JSON을 검사해서 어디가 잘못됐는지 쉬운 말로 알려 줘요.',
      keywords: ['json 유효성 검사', 'json 오류 찾기', 'json 문법 검사', 'json 체크', 'json 에러 확인'],
    },
    'json-minifier': {
      name: 'JSON 압축',
      summary: 'JSON의 공백을 지워 가능한 한 작게 만들어요.',
      keywords: ['json 공백 제거', 'json minify', 'json 한 줄로', 'json 용량 줄이기', 'json 압축기'],
    },
    'json-to-csv': {
      name: 'JSON CSV 변환',
      summary: 'JSON 목록을 Excel, Sheets에서 열리는 CSV로 바꿔요.',
      keywords: ['json csv 변환', 'json 엑셀 변환', 'json 엑셀로 저장', 'json to csv', 'json 표로 변환'],
    },
    'csv-to-json': {
      name: 'CSV JSON 변환',
      summary: 'CSV 행을 JSON 배열로 바꿔요. 구분 기호는 자동으로 찾아요.',
      keywords: ['csv json 변환', '엑셀 json 변환', 'csv to json', 'csv 파일 json으로', 'csv json 배열'],
    },
    'json-to-yaml': {
      name: 'JSON YAML 변환',
      summary: 'JSON을 깔끔한 YAML로 한 번에 바꿔요.',
      keywords: ['json yaml 변환', 'json yml 변환', 'json to yaml', 'yaml 만들기', 'json yaml로 저장'],
    },
    'yaml-to-json': {
      name: 'YAML JSON 변환',
      summary: 'YAML(여러 문서 YAML 포함)을 정리된 JSON으로 바꿔요.',
      keywords: ['yaml json 변환', 'yml json 변환', 'yaml to json', 'yaml 파싱', 'yml 변환'],
    },
    'json-to-typescript': {
      name: 'JSON TypeScript 변환',
      summary: 'JSON 예시로 TypeScript 타입을 만들어요.',
      keywords: [
        'json 타입 생성',
        'json ts 변환',
        'json interface 변환',
        'json to typescript',
        '타입스크립트 타입 생성',
      ],
    },
    'json-sort-keys': {
      name: 'JSON 키 정렬',
      summary: 'JSON 파일의 모든 키를 가나다, ABC 순으로 정렬해요.',
      keywords: ['json 키 정렬', 'json 정렬하기', 'json key sort', 'json 알파벳 정렬', 'json 키 순서'],
    },
    'base64-encode': {
      name: 'Base64 인코딩',
      summary: '텍스트나 파일을 Base64(표준 또는 URL 안전)로 인코딩해요.',
      keywords: ['base64 변환', 'base64 인코더', '베이스64 인코딩', '파일 base64 변환', '이미지 base64 변환'],
    },
    'base64-decode': {
      name: 'Base64 디코딩',
      summary: 'Base64를 텍스트로 되돌리거나 파일로 다운로드해요.',
      keywords: ['base64 복호화', 'base64 디코더', '베이스64 디코딩', 'base64 해독', 'base64 풀기'],
    },
    'url-encode': {
      name: 'URL 인코딩',
      summary: '링크 안에서 안전하게 쓰도록 텍스트를 퍼센트 인코딩해요.',
      keywords: ['url 인코더', '주소 인코딩', '퍼센트 인코딩', '한글 url 변환', 'url 변환'],
    },
    'url-decode': {
      name: 'URL 디코딩',
      summary: '%20 같은 퍼센트 인코딩된 텍스트를 되돌려요.',
      keywords: ['url 디코더', '주소 디코딩', '퍼센트 디코딩', 'url 한글 변환', '%ed 해독'],
    },
    'html-entities-encoder': {
      name: 'HTML 엔티티 인코더',
      summary: '< > & 와 따옴표를 이스케이프해서 HTML 안에서 안전하게 만들어요.',
      keywords: [
        'html 이스케이프',
        'html 특수문자 변환',
        'html 엔티티 변환',
        'html 인코딩',
        '특수문자 인코딩',
      ],
    },
    'html-entities-decoder': {
      name: 'HTML 엔티티 디코더',
      summary: '&amp; &lt; &#39; 같은 엔티티를 글자로 되돌려요.',
      keywords: [
        'html 이스케이프 해제',
        'html 엔티티 해독',
        'html 특수문자 복원',
        'html 디코딩',
        '엔티티 디코딩',
      ],
    },
    'jwt-decoder': {
      name: 'JWT 디코더',
      summary: 'JSON 웹 토큰의 헤더와 페이로드를 어디에도 보내지 않고 읽어요.',
      keywords: ['jwt 해독', 'jwt 토큰 확인', 'jwt 파서', 'jwt 디코드', '토큰 해독'],
    },
    'hash-generator': {
      name: '해시 생성기',
      summary: '텍스트의 MD5, SHA-1, SHA-256, SHA-512, SHA-3, BLAKE3 해시를 만들어요.',
      keywords: ['해시값 계산', '해시 생성', 'sha 해시 계산', '해시 변환', '해시 만들기'],
    },
    'md5-hash-generator': {
      name: 'MD5 해시 생성기',
      summary: '텍스트나 파일의 MD5 해시를 구해요.',
      keywords: ['md5 변환', 'md5 해시값', 'md5 계산기', 'md5 체크섬', 'md5 암호화'],
    },
    'sha256-hash-generator': {
      name: 'SHA-256 해시 생성기',
      summary: '텍스트나 파일의 SHA-256 해시를 구해요.',
      keywords: ['sha256 변환', 'sha256 해시값', 'sha256 계산기', 'sha-256 암호화', 'sha256 체크섬'],
    },
    'hmac-generator': {
      name: 'HMAC 생성기',
      summary: '비밀 키로 HMAC-SHA256 등을 이용해 메시지에 서명해요.',
      keywords: ['hmac sha256 계산', 'hmac 만들기', 'hmac 서명', 'hmac 키 해시', 'hmac 계산기'],
    },
    'file-checksum': {
      name: '파일 체크섬 검사',
      summary: '파일 해시를 계산하고 비교해요. 수 GB 파일도 돼요.',
      keywords: ['파일 해시 확인', '체크섬 확인', '파일 무결성 검사', 'sha256 파일 체크', '파일 해시값 비교'],
    },
    'uuid-generator': {
      name: 'UUID 생성기',
      summary: 'UUID v4와 v7을 하나 또는 수천 개씩 한 번에 만들어요.',
      keywords: ['uuid 만들기', 'uuid 생성', 'guid 생성기', 'uuid v4', '랜덤 uuid'],
    },
    'nanoid-generator': {
      name: 'NanoID 생성기',
      summary: '길이와 문자 집합을 정해 짧은 URL 안전 무작위 ID를 만들어요.',
      keywords: ['nanoid 만들기', '짧은 id 생성', '랜덤 id 생성기', 'nano id', 'url 안전 id'],
    },
    'ulid-generator': {
      name: 'ULID 생성기',
      summary: '정렬할 수 있는 ULID를 만들고 안에 든 시간을 읽어요.',
      keywords: ['ulid 만들기', 'ulid 생성', '정렬 가능한 id', 'ulid 변환', 'ulid 시간 확인'],
    },
    'unix-timestamp-converter': {
      name: 'Unix 타임스탬프 변환기',
      summary: 'Unix 시간을 날짜로, 날짜를 Unix 시간으로 시간대별로 변환해요.',
      keywords: ['타임스탬프 변환', '유닉스 시간 변환', 'epoch 변환', 'timestamp 날짜 변환', '에포크 시간'],
    },
    'regex-tester': {
      name: '정규식 테스터',
      summary: '정규식을 실시간으로 테스트해요. 그룹, 설명, 치환도 지원해요.',
      keywords: ['정규표현식 테스트', '정규식 검사', 'regex 테스트', '정규식 연습', '정규식 확인'],
    },
    'api-tester': {
      name: 'API 테스터',
      summary: 'HTTP 요청을 보내고 응답을 확인해요. 파라미터, 헤더, 본문, 인증, cURL을 지원해요.',
      keywords: ['api 테스트', 'rest 클라이언트', 'http 요청 보내기', 'api 테스트 온라인', 'curl 변환'],
    },
    'cron-expression-explainer': {
      name: '크론 표현식 해석기',
      summary: '크론 스케줄을 말로 풀어 쓰고 다음 실행 시각을 보여 줘요.',
      keywords: ['크론 표현식', '크론탭 해석', 'cron 계산기', '크론 스케줄 확인', 'crontab 설명'],
    },
    'xml-formatter': {
      name: 'XML 포맷터',
      summary: 'XML을 정리하고 검사해요.',
      keywords: ['xml 정렬', 'xml 보기 좋게', 'xml 검사', 'xml 뷰어', 'xml 정리'],
    },
    'sql-formatter': {
      name: 'SQL 포맷터',
      summary: 'SQL 쿼리를 정리하거나 한 줄로 압축해요.',
      keywords: ['sql 정렬', 'sql 보기 좋게', '쿼리 정리', 'sql 쿼리 포맷', 'sql 정리'],
    },
    'code-beautifier': {
      name: 'HTML·CSS·JS 정리',
      summary: 'HTML, CSS, JavaScript를 정리하거나 압축해요.',
      keywords: ['코드 정리', 'html 정렬', 'css 정렬', 'js 정리', '코드 예쁘게'],
    },
    'csv-viewer': {
      name: 'CSV 뷰어·편집기',
      summary: 'CSV 파일을 열고 정렬, 필터, 편집해요.',
      keywords: ['csv 파일 열기', 'csv 보기', 'csv 편집', 'csv 뷰어', 'csv 열기 깨짐'],
    },
    'csv-charts': {
      name: 'CSV 차트',
      summary: 'CSV 파일로 빠르게 차트를 만들어요.',
      keywords: ['csv 그래프', 'csv 차트 만들기', 'csv 그래프 그리기', '엑셀 차트 만들기', '데이터 시각화'],
    },
    'mock-data-generator': {
      name: '목 데이터 생성기',
      summary: '가짜 이름, 주소, 행을 JSON이나 CSV로 만들어요.',
      keywords: [
        '더미 데이터 생성',
        '테스트 데이터 만들기',
        '가짜 데이터',
        '샘플 데이터',
        '랜덤 데이터 생성',
      ],
    },
    'http-status-codes': {
      name: 'HTTP 상태 코드',
      summary: '모든 HTTP 상태 코드를 검색할 수 있는 참고표예요.',
      keywords: ['http 상태 코드표', 'http 에러 코드', '404 500 의미', 'http 응답 코드', '상태 코드 검색'],
    },
    'curl-to-code': {
      name: 'cURL 코드 변환기',
      summary: 'cURL 명령어를 fetch, axios, Python 코드로 바꿔요.',
      keywords: ['curl 변환', 'curl fetch 변환', 'curl python 변환', 'curl axios 변환', 'curl 코드 변환'],
    },
    // Color & Design
    'color-picker': {
      name: '색상 선택·변환기',
      summary: '색을 골라 HEX, RGB, HSL, OKLCH 등으로 확인해요.',
      keywords: ['컬러 피커', '색상 코드 찾기', '색 코드 변환', 'hex 코드 찾기', '색상 추출기'],
    },
    'hex-to-rgb': {
      name: 'HEX RGB 변환',
      summary: 'HEX 색상 코드를 RGB로 바꿔요.',
      keywords: ['hex rgb 변환', '헥스 코드 rgb', '색상 코드 rgb 변환', '16진수 색상 rgb', 'hex to rgb'],
    },
    'rgb-to-hex': {
      name: 'RGB HEX 변환',
      summary: 'RGB 값을 HEX 색상 코드로 바꿔요.',
      keywords: ['rgb hex 변환', 'rgb 색상 코드 변환', 'rgb를 헥스로', 'rgb to hex', '색상 코드 hex 변환'],
    },
    'hex-to-hsl': {
      name: 'HEX HSL 변환',
      summary: 'HEX 색상 코드를 HSL로 바꿔요.',
      keywords: ['hex hsl 변환', '헥스 hsl', '색상 코드 hsl 변환', 'hex to hsl', 'hsl 색상 변환'],
    },
    'oklch-converter': {
      name: 'OKLCH 색상 변환',
      summary: '어떤 색이든 OKLCH, OKLAB, LCH로 바꿔요.',
      keywords: ['oklch 변환', 'oklab 변환', 'lch 색상 변환', 'oklch 계산', '색 공간 변환'],
    },
    'palette-generator': {
      name: '색상 팔레트 생성기',
      summary: '색 하나로 어울리는 팔레트를 만들어요.',
      keywords: ['배색 추천', '색 조합 만들기', '컬러 팔레트', '색상 조합', '어울리는 색 찾기'],
    },
    'color-palette-from-image': {
      name: '이미지 색상 추출',
      summary: '사진에서 주요 색상을 뽑아내요.',
      keywords: ['사진 색상 추출', '이미지 색 추출', '사진 컬러 코드', '이미지 팔레트', '사진에서 색 뽑기'],
    },
    'gradient-generator': {
      name: 'CSS 그라데이션 생성기',
      summary: '선형, 원형, 원뿔형 그라데이션을 디자인하고 CSS를 복사해요.',
      keywords: [
        '그라데이션 만들기',
        'css 그라데이션',
        '그라디언트 생성',
        '배경 그라데이션',
        '그라데이션 코드',
      ],
    },
    'contrast-checker': {
      name: '명도 대비 검사',
      summary: '글자색과 배경색이 WCAG AA, AAA를 만족하는지 확인해요.',
      keywords: ['색 대비 검사', '명도 대비 확인', 'wcag 대비', '접근성 색상 체크', '글자 배경 대비'],
    },
    'color-shades-generator': {
      name: '색상 단계 생성기',
      summary: '색 하나로 50부터 950까지 단계별 색상표를 만들어요.',
      keywords: ['색상 톤 만들기', '명도 단계', '색 단계별', 'tailwind 색상 단계', '색상 스케일'],
    },
    'random-color-generator': {
      name: '무작위 색상 생성기',
      summary: '보기 좋은 무작위 색을 만들어요.',
      keywords: ['랜덤 컬러', '랜덤 색상 코드', '색상 랜덤 뽑기', '무작위 컬러', '랜덤 hex'],
    },
    'box-shadow-generator': {
      name: 'CSS 박스 섀도 생성기',
      summary: '겹겹이 부드러운 box-shadow를 만들고 CSS를 복사해요.',
      keywords: ['css 그림자', 'box shadow 만들기', '그림자 css 생성', '박스 그림자', 'css 그림자 효과'],
    },
    'glassmorphism-generator': {
      name: '글래스모피즘 CSS 생성기',
      summary: '배경 블러로 반투명 유리 효과를 만들어요.',
      keywords: ['글라스모피즘', '유리 효과 css', '블러 효과 css', 'backdrop filter', '반투명 카드 css'],
    },
    'px-to-rem': {
      name: 'PX REM 변환',
      summary: '픽셀을 rem으로, rem을 픽셀로 바꿔요.',
      keywords: ['px rem 변환', '픽셀 rem 계산', 'rem px 변환', 'rem 계산기', 'px를 rem으로'],
    },
    'type-scale-calculator': {
      name: '타입 스케일 계산기',
      summary: '기본 크기와 비율로 글자 크기 단계를 만들어요.',
      keywords: [
        '폰트 크기 단계',
        '글자 크기 스케일',
        '타이포그래피 스케일',
        '폰트 사이즈 계산',
        '모듈러 스케일',
      ],
    },
    // QR & Generators
    'qr-code-generator': {
      name: 'QR 코드 생성기',
      summary: '링크, 텍스트, Wi-Fi, 연락처 등의 QR 코드를 만들고 SVG로 받아요.',
      keywords: ['qr코드 만들기', '큐알코드 생성', 'qr 코드 제작', '무료 qr코드', 'qr코드 생성기 무료'],
    },
    'url-qr-code': {
      name: 'URL QR 코드 생성기',
      summary: '웹 주소를 QR 코드로 바꿔요.',
      keywords: ['링크 qr코드', '사이트 큐알코드', '주소 qr 만들기', 'url qr 생성', '웹사이트 qr코드'],
    },
    'wifi-qr-code': {
      name: 'Wi-Fi QR 코드 생성기',
      summary: '손님이 QR 코드를 스캔해서 내 Wi-Fi에 접속하게 해요.',
      keywords: ['와이파이 qr코드', '와이파이 큐알', 'wifi 비밀번호 qr', '와이파이 접속 qr', '공유기 qr코드'],
    },
    'vcard-qr-code': {
      name: '명함 QR 코드 생성기',
      summary: '내 연락처를 QR 코드로 공유해요.',
      keywords: ['명함 qr코드', '연락처 qr코드', 'vcard 만들기', '디지털 명함 qr', '전화번호 qr 코드'],
    },
    'email-qr-code': {
      name: '이메일 QR 코드 생성기',
      summary: '바로 보낼 수 있는 이메일이 열리는 QR 코드를 만들어요.',
      keywords: ['메일 qr코드', '이메일 큐알코드', '메일 주소 qr', '이메일 작성 qr', 'email qr 생성'],
    },
    'sms-qr-code': {
      name: '문자 QR 코드 생성기',
      summary: '문자 메시지가 열리는 QR 코드를 만들어요.',
      keywords: ['문자 qr코드', 'sms 큐알코드', '문자 메시지 qr', '문자 보내기 qr', 'sms qr 생성'],
    },
    'qr-code-scanner': {
      name: 'QR 코드 스캐너',
      summary: '카메라나 이미지로 QR 코드를 스캔해요.',
      keywords: ['큐알코드 스캔', 'qr 코드 읽기', 'qr 인식', '사진 qr 스캔', 'qr코드 리더'],
    },
    'invoice-generator': {
      name: '청구서 생성기',
      summary: '세금과 할인이 포함된 항목별 청구서를 만들어요. 내 기기에만 저장돼요.',
      keywords: ['인보이스 만들기', '청구서 양식', '견적서 만들기', '인보이스 양식', '청구서 pdf'],
    },
    'receipt-generator': {
      name: '영수증 생성기',
      summary: '간단한 영수증을 만들어요.',
      keywords: ['영수증 만들기', '영수증 양식', '영수증 pdf', '영수증 템플릿', '간이 영수증'],
    },
    'wheel-spinner': {
      name: '룰렛 돌리기',
      summary: '이름이나 항목으로 룰렛을 돌려 공정하게 무작위로 뽑아요.',
      keywords: ['돌림판', '랜덤 룰렛', '사다리타기 대신', '돌림판 만들기', '추첨 룰렛'],
    },
    'random-name-picker': {
      name: '랜덤 이름 뽑기',
      summary: '목록에서 이름을 무작위로 하나 또는 여러 개 뽑아요.',
      keywords: ['이름 추첨', '랜덤 뽑기', '제비뽑기', '당첨자 뽑기', '발표자 뽑기'],
    },
    'random-number-generator': {
      name: '랜덤 숫자 생성기',
      summary: '원하는 범위의 무작위 숫자를 중복 있게 또는 없이 뽑아요.',
      keywords: ['난수 생성기', '랜덤 번호 뽑기', '숫자 랜덤 뽑기', '로또 번호 생성', '랜덤 숫자 뽑기'],
    },
    'dice-roller': {
      name: '주사위 굴리기',
      summary: 'd6, d20, 3d8+2 같은 주사위를 굴려요.',
      keywords: ['온라인 주사위', '주사위 던지기', '랜덤 주사위', 'd20 굴리기', '보드게임 주사위'],
    },
    'coin-flip': {
      name: '동전 던지기',
      summary: '공정한 동전을 한 번 또는 여러 번 던져요.',
      keywords: ['동전 앞뒤', '동전 던지기 온라인', '앞면 뒷면 뽑기', '랜덤 동전', '동전 뒤집기'],
    },
    'team-generator': {
      name: '랜덤 팀 나누기',
      summary: '이름 목록을 공정하게 무작위 팀으로 나눠요.',
      keywords: ['조 편성', '팀 짜기', '랜덤 조 짜기', '조 나누기', '팀 나누기 프로그램'],
    },
    'utm-link-builder': {
      name: 'UTM 링크 빌더',
      summary: '링크에 UTM 추적 파라미터를 붙여요.',
      keywords: ['utm 만들기', 'utm 생성기', 'utm 파라미터', '캠페인 링크 만들기', '추적 링크 생성'],
    },
    'tracking-link-cleaner': {
      name: '추적 링크 정리',
      summary: '링크에서 utm_, fbclid, gclid 추적 코드를 지워요.',
      keywords: ['utm 제거', '링크 정리', '추적 코드 삭제', 'fbclid 제거', '링크 깔끔하게'],
    },
    'calendar-event-generator': {
      name: '캘린더 일정(ICS) 생성기',
      summary: '어떤 캘린더에든 일정을 추가하는 .ics 파일을 만들어요.',
      keywords: [
        'ics 파일 만들기',
        '캘린더 파일 생성',
        '일정 파일 만들기',
        'ics 생성',
        '구글 캘린더 일정 파일',
      ],
    },
    'barcode-generator': {
      name: '바코드 생성기',
      summary: 'Code 128, EAN, UPC 바코드를 만들어요.',
      keywords: ['바코드 만들기', '바코드 제작', 'ean 바코드', 'upc 생성', '상품 바코드 만들기'],
    },
    'signature-maker': {
      name: '서명 만들기',
      summary: '서명을 그리거나 입력해서 투명 PNG로 받아요.',
      keywords: ['온라인 서명 만들기', '사인 이미지 만들기', '서명 이미지', '전자 서명 png', '사인 만들기'],
    },
    // Privacy & Security
    'password-generator': {
      name: '비밀번호 생성기',
      summary: '브라우저의 안전한 난수 생성기로 강력한 무작위 비밀번호를 만들어요.',
      keywords: ['비밀번호 만들기', '랜덤 비밀번호', '비번 생성', '안전한 비밀번호', '암호 생성기'],
    },
    'password-strength-checker': {
      name: '비밀번호 강도 검사',
      summary: '비밀번호를 어디에도 보내지 않고 얼마나 버틸지 알아봐요.',
      keywords: [
        '비밀번호 안전도',
        '비밀번호 강도 확인',
        '비번 강도 체크',
        '비밀번호 보안 검사',
        '비밀번호 테스트',
      ],
    },
    'passphrase-generator': {
      name: '암호 문구 생성기',
      summary: '무작위 단어로 기억하기 쉬운 암호 문구를 만들어요.',
      keywords: ['패스프레이즈', '단어 비밀번호', '외우기 쉬운 비밀번호', '암호문 만들기', '랜덤 단어 비번'],
    },
    'api-key-generator': {
      name: 'API 키·시크릿 생성기',
      summary: 'hex, Base64, 영문·숫자 무작위 토큰을 만들어요.',
      keywords: ['api 키 만들기', '토큰 생성', '시크릿 키 생성', '랜덤 토큰', '비밀 키 생성'],
    },
    'text-encryptor': {
      name: '텍스트 암호화·복호화',
      summary: '비밀번호로 메시지를 AES-256으로 암호화해요. 온라인으로 전송되지 않아요.',
      keywords: ['문자 암호화', '글 암호화', '텍스트 암호화 복호화', '메시지 암호화', '암호화 사이트'],
    },
    'file-encryptor': {
      name: '파일 암호화·복호화',
      summary: '브라우저에서 AES-256 비밀번호로 파일을 잠가요.',
      keywords: ['파일 암호화', '파일 비밀번호 걸기', '파일 잠금', '파일 암호 설정', '파일 복호화'],
    },
    'metadata-cleaner': {
      name: '메타데이터 삭제',
      summary: '이미지, PDF, Office 파일에 숨은 메타데이터를 지워요.',
      keywords: ['파일 정보 삭제', '문서 속성 삭제', '개인정보 삭제', '메타데이터 제거', '파일 작성자 삭제'],
    },
    'browser-privacy-check': {
      name: '브라우저 개인정보 점검',
      summary: '내 브라우저가 나에 대해 어떤 정보를 드러내는지 확인해요.',
      keywords: [
        '브라우저 정보 확인',
        '내 ip 정보',
        '브라우저 지문',
        '브라우저 추적 확인',
        '개인정보 노출 확인',
      ],
    },
    'network-proof-badge': {
      name: '네트워크 증명',
      summary: '도구를 쓰는 동안 아무것도 업로드되지 않는다는 걸 실시간으로 보여 줘요.',
      keywords: [
        '업로드 안 됨 확인',
        '네트워크 확인',
        '개인정보 안전 확인',
        '전송 없음 증명',
        '데이터 전송 확인',
      ],
    },
    // Time & Focus
    'pomodoro-timer': {
      name: '뽀모도로 타이머',
      summary: '집중과 휴식 사이클을 돌려요. 끝날 때마다 소리가 나요.',
      keywords: ['뽀모도로', '뽀모도로 기법', '공부 타이머', '집중 타이머', '25분 타이머'],
    },
    'countdown-timer': {
      name: '카운트다운 타이머',
      summary: '날짜까지 남은 시간을 세고 이벤트 이름과 함께 링크로 공유해요.',
      keywords: ['디데이 카운트다운', 'd-day 타이머', '남은 시간 계산', '카운트다운', '날짜 카운트다운'],
    },
    'online-timer': {
      name: '온라인 타이머',
      summary: '분이나 시간 단위로 타이머를 맞춰요. 일시정지와 알람이 있어요.',
      keywords: ['타이머', '알람 타이머', '시간 타이머', '공부 타이머 온라인', '1시간 타이머'],
    },
    'world-clock': {
      name: '세계 시계',
      summary: '여러 도시의 현재 시간을 나란히 한눈에 봐요.',
      keywords: ['세계 시간', '각국 현재 시간', '도시별 시간', '해외 시간 확인', '세계 시각'],
    },
    'time-zone-converter': {
      name: '시간대 변환기',
      summary: '한 시간대의 시각을 다른 시간대로 바꿔요. 서머타임도 반영해요.',
      keywords: ['시차 계산기', '시차 계산', '한국 시간 변환', '나라별 시간 변환', '시간대 변환'],
    },
    'meeting-planner': {
      name: '회의 시간 조율',
      summary: '여러 시간대에서 모두에게 맞는 시간을 찾아요.',
      keywords: ['해외 회의 시간', '시차 회의 시간', '글로벌 미팅 시간', '회의 시간 정하기', '시간대 회의'],
    },
    stopwatch: {
      name: '스톱워치',
      summary: '랩 기록이 있고 백그라운드에서도 계속 세는 스톱워치예요.',
      keywords: ['온라인 스톱워치', '초시계', '스톱워치 랩 타임', '시간 측정', '랩타임'],
    },
    'scratchpad-notes': {
      name: '메모장',
      summary: '입력하는 대로 저장되는 마크다운 메모예요. 내 기기를 벗어나지 않아요.',
      keywords: ['온라인 메모장', '웹 메모', '간단 메모', '메모 저장', '빠른 메모'],
    },
    'todo-kanban-board': {
      name: '할 일·칸반 보드',
      summary: '내 기기에 저장되는 보드에서 작업을 열 사이로 옮겨요.',
      keywords: ['칸반 보드', '할 일 관리', '투두 리스트', '할일 목록', '작업 관리 보드'],
    },
    'ambient-sounds': {
      name: '집중 백색소음',
      summary: '비, 노이즈, 바이노럴 비트로 집중을 도와요.',
      keywords: ['백색소음', '집중 음악', '빗소리', '공부할 때 듣는 소리', '바이노럴 비트'],
    },
    // PDF
    'document-scanner': {
      name: '문서 스캐너',
      summary: '카메라로 종이를 스캔해 페이지를 펴고 정리한 뒤 PDF 하나로 저장해요.',
      keywords: ['문서 스캔', '스캔 앱', '폰으로 pdf 스캔', '사진 pdf 변환', '영수증 스캔', '카메라 스캐너'],
    },
    // Media
    'speech-to-text': {
      name: '음성 텍스트 변환',
      summary: '강의, 음성 메모, 영상을 타임스탬프가 있는 글로 바꿔요. 내 기기에서 실행돼요.',
      keywords: [
        '음성 텍스트 변환',
        '녹음 받아쓰기',
        '영상 자막 추출',
        '강의 녹취록',
        '음성 인식',
        '자막 만들기',
      ],
    },
  },
}
