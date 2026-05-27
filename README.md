# Open Slide SVN

Deck thuyết trình tiếng Việt về **SVN (Apache Subversion)**, được xây dựng bằng open-slide. Nội dung slide nằm trong:

```text
slides/svn-overview/index.tsx
```

## Yêu cầu

- Node.js
- npm

## Cài đặt

```bash
npm install
```

## Chạy preview

```bash
npm run dev
```

Sau đó mở:

```text
http://localhost:5173/s/svn-overview
```

Nếu port `5173` đã được dùng, Vite/open-slide sẽ tự chọn port khác. Xem URL thực tế trong terminal sau khi chạy lệnh.

## Build bản tĩnh

```bash
npm run build
```

## Preview bản build

```bash
npm run preview
```

## Điều hướng khi trình chiếu

- Phím mũi tên hoặc PageUp/PageDown để chuyển slide.
- Nhấn `F` để vào chế độ fullscreen.
- Trong fullscreen: Space hoặc mũi tên phải để sang slide tiếp theo, mũi tên trái để quay lại, Esc để thoát.

## Cấu trúc chính

```text
assets/                         Ảnh dùng chung trong deck
docx/SVN.docx                   Tài liệu nguồn
slides/svn-overview/index.tsx   Deck SVN chính
open-slide.config.ts            Cấu hình open-slide
```
