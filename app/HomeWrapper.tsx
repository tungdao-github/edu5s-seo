'use client';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const Home = dynamic(() => import('./Home (4)/index'), { ssr: false });

const API = 'http://localhost:5000';

export default function HomeWrapper() {
  const [dynamicData, setDynamicData] = useState({
    courses: [],
    instructors: [],
    reviews: [],
    stats: { courseCount: 0, enrollmentCount: 0, instructorCount: 0 },
  });

  useEffect(() => {
    Promise.all([
      fetch(`${API}/course/list?page=1&pageSize=8&status=1`).then(r => r.json()),
      fetch(`${API}/course/count`).then(r => r.json()),
      fetch(`${API}/enrollment/count`).then(r => r.json()),
      fetch(`${API}/user/instructors`).then(r => r.json()),
      fetch(`${API}/review/top`).then(r => r.json()),
    ]).then(([courseRes, courseCount, enrollCount, instructorRes, reviewRes]) => {
      setDynamicData({
        courses: courseRes?.data ?? [],
        instructors: instructorRes?.data ?? [],
        reviews: reviewRes?.data ?? [],
        stats: {
          courseCount: courseCount?.data ?? 0,
          enrollmentCount: enrollCount?.data ?? 0,
          instructorCount: instructorRes?.data?.length ?? 0,
        },
      });
    }).catch(console.error);
  }, []);

  return <Home dynamicData={dynamicData} />;
}