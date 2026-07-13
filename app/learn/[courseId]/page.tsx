"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiCourseDetail } from "@/app/services/course";
import { Spin } from "antd";

export default function LearnCoursePage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.courseId as string;

  useEffect(() => {
    apiCourseDetail(courseId)
      .then((r) => {
        const data = r.data?.data || r.data;
        const firstLesson = data?.chapters?.[0]?.lessons?.[0];
        if (firstLesson) {
          router.replace(`/learn/${courseId}/${firstLesson.id}`);
        } else {
          router.replace(`/courses/${data?.slug || courseId}`);
        }
      })
      .catch(() => router.replace("/user/my-courses"));
  }, [courseId, router]);

  return (
    <div className="flex justify-center items-center h-screen">
      <Spin size="large" />
    </div>
  );
}
