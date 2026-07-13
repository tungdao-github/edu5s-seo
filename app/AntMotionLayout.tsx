'use client';
import { useEffect, useState } from 'react';
// import Nav2 from './Home (4)/Nav0';
// import Footer1 from './Home (4)/Footer1';
// import Footer2 from './Home (4)/Footer2';
import { Footer10DataSource, Footer20DataSource, Nav20DataSource } from './Home (4)/data.source';
import dynamic from 'next/dynamic';
const Nav2 = dynamic(() => import('./Home (4)/Nav2'), { ssr: false });
const Footer1 = dynamic(() => import('./Home (4)/Footer1'), { ssr: false });
const Footer2 = dynamic(() => import('./Home (4)/Footer2'), { ssr: false });
export default function AntMotionLayout({ children }: { children: React.ReactNode }) {
    const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return (
    <>
     <Nav2 id="Nav2_0" dataSource={Nav20DataSource} isMobile={isMobile} />
          
      {/* <Header id="Nav0_0" dataSource={Nav00DataSource} isMobile={isMobile} /> */}
      {children}
      <Footer1 id="Footer1_0" dataSource={Footer10DataSource} isMobile={isMobile} />
      <Footer2 id="Footer2_0" dataSource={Footer20DataSource} isMobile={isMobile} />
    </>
  );
}