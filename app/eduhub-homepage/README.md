# EduHub Homepage

Trang chủ EduHub được tích hợp vào Next.js web từ file `eduhub-homepage.zip`.

## Truy cập
- Dev: http://localhost:3000/eduhub-homepage
- Production: /eduhub-homepage

## Cấu trúc
```
app/eduhub-homepage/
├── page.tsx           ← Next.js route wrapper ('use client' + dynamic import)
├── HomePage.jsx       ← Component chính (class-based, enquireScreen)
├── SectionBoundary.jsx← Error boundary cho từng section
├── api.js             ← Gọi API /courses, /blog, v.v. (adapted cho Next.js)
├── dynamicCourses.js  ← Chuyển dữ liệu API → dataSource của Teams1
├── shims/
│   └── ant-design-compatible.jsx  ← Shim cho @ant-design/compatible (Feature5)
└── components/
    ├── data.source.jsx← Toàn bộ dữ liệu tĩnh cho các section
    ├── less/          ← CSS của từng component
    ├── Banner0~5.jsx
    ├── Feature0~8.jsx
    ├── Content0~13.jsx
    ├── Teams0~4.jsx
    ├── Pricing0~2.jsx
    ├── Nav0.jsx
    ├── Footer1~2.jsx
    ├── Contact0.jsx
    └── utils.js
```

## Cài đặt thêm (lần đầu)
```bash
npm install
```
Các packages đã được thêm vào `package.json`:
- `enquire-js` – responsive breakpoint detection
- `rc-scroll-anim`, `rc-queue-anim`, `rc-tween-one`, `rc-banner-anim`, `rc-texty` – animation
- `less` – compile `.less` files

## Cấu hình API
Thêm vào `.env.local`:
```
NEXT_PUBLIC_API_BASE=http://localhost:5000/api
```

## Lưu ý
- Toàn bộ component eduhub dùng **React class-based** + **antd v4 API** (Row/Col, Tabs...)
- Sẽ có thể có warning về antd version (project dùng antd v6), nhưng không ảnh hưởng chức năng
- `page.tsx` dùng `dynamic(..., { ssr: false })` để tránh lỗi SSR với `window`/`enquireScreen`
