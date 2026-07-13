"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiCourseDetail } from "@/app/services/course";
import { apiLessonDetail, apiLessonComplete } from "@/app/services/lesson";
import { ICourseDetail, ILesson } from "@/app/services/typings";
import { Collapse, Button, Progress, Spin, Tag, notification } from "antd";
import {
  BookOutlined,
  CheckCircleFilled,
  CheckCircleOutlined,
  LockOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PlayCircleOutlined,
} from "@ant-design/icons";
import Link from "next/link";

type LessonDetail = ILesson & { content?: string; videoUrl?: string };

export default function LearnPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = Number(params.courseId);
  const lessonId = params.lessonId ? Number(params.lessonId) : null;

  const [course, setCourse] = useState<ICourseDetail | null>(null);
  const [lesson, setLesson] = useState<LessonDetail | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [api, contextHolder] = notification.useNotification();

  useEffect(() => {
    const token = localStorage.getItem("edu5s_token");
    if (!token) { router.push(`/login?redirect=/learn/${courseId}`); return; }

    apiCourseDetail(String(courseId))
      .then((r) => {
        const data = r.data?.data || r.data;
        setCourse(data);
        // Nếu không có lessonId, redirect đến bài đầu tiên
        if (!lessonId && data?.chapters?.[0]?.lessons?.[0]) {
          const firstLesson = data.chapters[0].lessons[0];
          router.replace(`/learn/${courseId}/${firstLesson.id}`);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [courseId, lessonId, router]);

  useEffect(() => {
    if (!lessonId) return;
    apiLessonDetail(lessonId)
      .then((r) => setLesson(r.data?.data || r.data))
      .catch(() => setLesson(null));
  }, [lessonId]);

  // Load completed từ localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`edu5s_completed_${courseId}`);
    if (saved) {
      try { setCompletedLessons(new Set(JSON.parse(saved))); } catch {}
    }
  }, [courseId]);

  const handleComplete = async () => {
    if (!lessonId) return;
    try {
      await apiLessonComplete(lessonId);
    } catch {}
    const updated = new Set(completedLessons).add(lessonId);
    setCompletedLessons(updated);
    localStorage.setItem(`edu5s_completed_${courseId}`, JSON.stringify([...updated]));
    api.success({ message: "Đã hoàn thành bài học!", placement: "bottomRight" });

    // Auto next lesson
    const allLessons = course?.chapters?.flatMap((c) => c.lessons || []) || [];
    const idx = allLessons.findIndex((l) => l.id === lessonId);
    if (idx >= 0 && idx < allLessons.length - 1) {
      setTimeout(() => router.push(`/learn/${courseId}/${allLessons[idx + 1].id}`), 800);
    }
  };

  const totalLessons = course?.chapters?.reduce((a, c) => a + (c.lessons?.length || 0), 0) || 0;
  const progress = totalLessons > 0 ? Math.round((completedLessons.size / totalLessons) * 100) : 0;

  if (loading) return <div className="flex justify-center items-center h-screen"><Spin size="large" /></div>;

  return (
    <div className="flex h-screen overflow-hidden bg-gray-900">
      {contextHolder}

      {/* Sidebar */}
      <aside
        className={`${sidebarOpen ? "w-80" : "w-0"} shrink-0 bg-gray-800 text-white flex flex-col transition-all duration-300 overflow-hidden`}
      >
        {/* Header sidebar */}
        <div className="p-4 border-b border-gray-700 shrink-0">
          <Link href={`/courses/${course?.slug}`} className="text-xs text-indigo-400 hover:text-indigo-300 block mb-2 truncate">
            ← {course?.title}
          </Link>
          <Progress
            percent={progress}
            size="small"
            strokeColor="#6366f1"
            trailColor="#374151"
            format={(p) => <span className="text-white text-xs">{p}%</span>}
          />
          <div className="text-xs text-gray-400 mt-1">
            {completedLessons.size}/{totalLessons} bài hoàn thành
          </div>
        </div>

        {/* Chapters */}
        <div className="flex-1 overflow-y-auto">
          <Collapse
            accordion={false}
            ghost
            className="learn-sidebar-collapse"
            defaultActiveKey={course?.chapters?.map((c) => String(c.id))}
            items={course?.chapters?.map((chapter) => ({
              key: String(chapter.id),
              label: (
                <span className="text-white font-semibold text-sm">{chapter.title}</span>
              ),
              children: (
                <div className="flex flex-col">
                  {chapter.lessons?.map((l) => {
                    const isActive = l.id === lessonId;
                    const isDone = completedLessons.has(l.id);
                    return (
                      <Link
                        key={l.id}
                        href={`/learn/${courseId}/${l.id}`}
                        className={`flex items-center gap-2 px-3 py-2.5 text-sm transition-colors ${
                          isActive
                            ? "bg-indigo-600 text-white"
                            : "text-gray-300 hover:bg-gray-700 hover:text-white"
                        }`}
                      >
                        {isDone ? (
                          <CheckCircleFilled className="text-green-400 shrink-0 text-base" />
                        ) : l.type === 0 ? (
                          <PlayCircleOutlined className="shrink-0 text-base" />
                        ) : (
                          <BookOutlined className="shrink-0 text-base" />
                        )}
                        <span className="line-clamp-2 leading-snug">{l.title}</span>
                      </Link>
                    );
                  })}
                </div>
              ),
            }))}
          />
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-14 bg-gray-900 border-b border-gray-700 flex items-center justify-between px-4 shrink-0">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            {sidebarOpen ? <MenuFoldOutlined className="text-xl" /> : <MenuUnfoldOutlined className="text-xl" />}
          </button>
          <div className="text-white font-semibold text-sm truncate max-w-md">
            {lesson?.title || course?.title}
          </div>
          <Button
            type="primary"
            size="small"
            icon={<CheckCircleOutlined />}
            onClick={handleComplete}
            disabled={!!lessonId && completedLessons.has(lessonId)}
            className="shrink-0"
          >
            {lessonId && completedLessons.has(lessonId) ? "Đã hoàn thành" : "Hoàn thành"}
          </Button>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-white">
          {lesson ? (
            lesson.type === 0 && lesson.videoUrl ? (
              // Video lesson
              <div>
                <div className="bg-black aspect-video w-full">
                  <iframe
                    src={lesson.videoUrl}
                    className="w-full h-full"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                </div>
                <div className="max-w-4xl mx-auto px-6 py-6">
                  <h1 className="text-2xl font-bold text-gray-800 mb-4">{lesson.title}</h1>
                  {lesson.content && (
                    <div
                      className="prose max-w-none text-gray-700"
                      dangerouslySetInnerHTML={{ __html: lesson.content }}
                    />
                  )}
                </div>
              </div>
            ) : (
              // Text lesson
              <div className="max-w-4xl mx-auto px-6 py-8">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">{lesson.title}</h1>
                <Tag color={lesson.type === 2 ? "orange" : "blue"} className="mb-4">
                  {lesson.type === 1 ? "Bài đọc" : "Bài kiểm tra"}
                </Tag>
                {lesson.content ? (
                  <div
                    className="prose max-w-none text-gray-700"
                    dangerouslySetInnerHTML={{ __html: lesson.content }}
                  />
                ) : (
                  <p className="text-gray-400 italic">Nội dung đang được cập nhật...</p>
                )}
              </div>
            )
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              <Spin />
            </div>
          )}
        </main>
      </div>

      <style jsx global>{`
        .learn-sidebar-collapse .ant-collapse-header {
          padding: 10px 12px !important;
          color: white !important;
        }
        .learn-sidebar-collapse .ant-collapse-content-box {
          padding: 4px 0 !important;
        }
      `}</style>
    </div>
  );
}
