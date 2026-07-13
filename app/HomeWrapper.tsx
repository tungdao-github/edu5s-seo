'use client';

import dynamic from 'next/dynamic';

const AntMotionHome = dynamic(() => import('@/app/Home (4)'), { ssr: false });

export default function HomeWrapper() {
  return <AntMotionHome />;
}