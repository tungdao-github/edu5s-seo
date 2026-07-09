'use client';
// app/eduhub-homepage/page.tsx
// Wrapper Next.js cho EduHub Homepage (rc-scroll-anim cần môi trường browser)
// Truy cập tại: /eduhub-homepage
import dynamic from 'next/dynamic';

// Dynamic import để tránh SSR (các component dùng enquireScreen, window, localStorage)
const HomePage = dynamic(() => import('./HomePage'), { ssr: false });

export default function EduHubHomePage() {
  return <HomePage />;
}
