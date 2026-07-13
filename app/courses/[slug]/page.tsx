/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiCourseDetail } from "@/app/services/course";
import { apiCheckEnrolled } from "@/app/services/enrollment";
import { apiReviewList } from "@/app/services/review";
import { ICourseDetail, IReview } from "@/app/services/typings";
import Breadcrumb from "@/app/components/breadcrumb";
import Link from "next/link";
import {
  Avatar,
  Button,
  Collapse,
  Rate,
  Spin,
  Tag,
  Tabs,
} from "antd";
import {
  BookOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  LockOutlined,
  PlayCircleOutlined,
  StarFilled,
  TeamOutlined,
  TrophyOutlined,
  UnlockOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from "@ant-design/icons";

const LEVEL_LABEL = ["Cơ bản", "Trung cấp", "Nâng cao"];
const LEVEL_COLOR: Record<number, string> = { 0: "success", 1: "warning", 2: "error" };

function formatDuration(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h > 0 ? `${h} giờ ${m} phút` : `${m} phút`;
}

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [course, setCourse] = useState<ICourseDetail | null>(null);
  const [reviews, setReviews] = useState<IReview[]>([]);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    setLoading(true);
    apiCourseDetail(slug)
      .then((r) => {
        const data = r.data?.data || r.data;
        setCourse(data);
        // check enrollment
        const token = localStorage.getItem("edu5s_token");
        if (token && data?.id) {
          apiCheckEnrolled(data.id)
            .then((er) => setIsEnrolled(er.data?.data || false))
            .catch(() => {});
          apiReviewList(data.id)
            .then((rr) => setReviews(rr.data?.data || []))
            .catch(() => {});
        }
      })
      .catch(() => setCourse(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleEnroll = () => {
    const token = localStorage.getItem("edu5s_token");
    if (!token) { router.push(`/login?redirect=/courses/${slug}`); return; }
    if (course?.price === 0 || course?.salePrice === 0) {
      // Miễn phí — enroll trực tiếp
      setEnrolling(true);
      import("@/app/services/enrollment")
        .then(({ apiCheckEnrolled }) => {
          // Gọi qua checkout với price=0
          router.push(`/checkout?courseId=${course?.id}`);
        })
        .finally(() => setEnrolling(false));
    } else {
      router.push(`/checkout?courseId=${course?.id}`);
    }
  };

  const totalLessons = course?.chapters?.reduce((acc, c) => acc + (c.lessons?.length || 0), 0) || 0;
  const totalDuration = course?.chapters?.reduce(
    (acc, c) => acc + (c.lessons?.reduce((a, l) => a + l.duration, 0) || 0), 0
  ) || 0;

  if (loading) return <div className="flex justify-center py-32"><Spin size="large" /></div>;
  if (!course) return <div className="container mx-auto px-4 py-20 text-center text-gray-500">Không tìm thấy khóa học.</div>;

  const displayPrice = course.salePrice != null ? course.salePrice : course.price;
  const isFree = displayPrice === 0;

  return (
    <main className="bg-gray-50 min-h-screen">
      <Breadcrumb
        title={course.title}
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Khóa học", href: "/courses" },
          { label: course.title, active: true },
        ]}
      />

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="md:flex gap-8">
          {/* Left: detail */}
          <div className="md:w-2/3">
            {/* Header info */}
            <div className="bg-white rounded-xl p-6 mb-5 shadow-sm">
              <div className="flex flex-wrap gap-2 mb-3">
                <Tag color="blue">{course.categoryName}</Tag>
                <Tag color={LEVEL_COLOR[course.level]}>{LEVEL_LABEL[course.level]}</Tag>
                {course.language && <Tag>{course.language}</Tag>}
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-3">{course.title}</h1>
              <p className="text-gray-600 mb-4">{course.description}</p>

              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <StarFilled className="text-yellow-400" />
                  <strong>{course.averageRating?.toFixed(1) || "Mới"}</strong>
                  <span>({course.reviewCount} đánh giá)</span>
                </span>
                <span className="flex items-center gap-1"><TeamOutlined />{course.enrollmentCount} học viên</span>
                <span className="flex items-center gap-1"><VideoCameraOutlined />{totalLessons} bài học</span>
                <span className="flex items-center gap-1"><ClockCircleOutlined />{formatDuration(totalDuration)}</span>
              </div>

              {course.instructorName && (
                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
                  <Avatar src={course.instructorAvatar} icon={<UserOutlined />} size={40} className="bg-indigo-100 text-indigo-600" />
                  <div>
                    <div className="text-xs text-gray-400">Giảng viên</div>
                    <div className="font-semibold text-indigo-600">{course.instructorName}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-sm">
              <Tabs
                className="px-4"
                items={[
                  {
                    key: "content",
                    label: "Nội dung khóa học",
                    children: (
                      <div className="pb-4">
                        <div className="text-sm text-gray-500 mb-3 px-2">
                          {course.chapters?.length || 0} chương • {totalLessons} bài học • {formatDuration(totalDuration)}
                        </div>
                        <Collapse
                          accordion={false}
                          items={course.chapters?.map((chapter) => ({
                            key: chapter.id,
                            label: (
                              <div className="flex justify-between items-center">
                                <span className="font-semibold">{chapter.title}</span>
                                <span className="text-xs text-gray-400">{chapter.lessons?.length || 0} bài</span>
                              </div>
                            ),
                            children: (
                              <div className="flex flex-col divide-y divide-gray-50">
                                {chapter.lessons?.map((lesson) => (
                                  <div key={lesson.id} className="flex items-center justify-between py-2.5 px-1">
                                    <div className="flex items-center gap-2 text-sm">
                                      {lesson.isFree || isEnrolled ? (
                                        <UnlockOutlined className="text-green-500" />
                                      ) : (
                                        <LockOutlined className="text-gray-300" />
                                      )}
                                      {lesson.type === 0 ? (
                                        <PlayCircleOutlined className="text-indigo-400" />
                                      ) : (
                                        <BookOutlined className="text-indigo-400" />
                                      )}
                                      {(lesson.isFree || isEnrolled) ? (
                                        <Link
                                          href={`/learn/${course.id}/${lesson.id}`}
                                          className="text-gray-700 hover:text-indigo-600 transition-colors"
                                        >
                                          {lesson.title}
                                        </Link>
                                      ) : (
                                        <span className="text-gray-500">{lesson.title}</span>
                                      )}
                                      {lesson.isFree && !isEnrolled && (
                                        <Tag color="green" className="text-xs">Xem thử</Tag>
                                      )}
                                    </div>
                                    {lesson.duration > 0 && (
                                      <span className="text-xs text-gray-400 shrink-0">
                                        {formatDuration(lesson.duration)}
                                      </span>
                                    )}
                                  </div>
                                ))}
                              </div>
                            ),
                          }))}
                        />
                      </div>
                    ),
                  },
                  {
                    key: "description",
                    label: "Mô tả",
                    children: (
                      <div
                        className="prose pb-6 max-w-none"
                        dangerouslySetInnerHTML={{ __html: course.content || course.description || "" }}
                      />
                    ),
                  },
                  {
                    key: "instructor",
                    label: "Giảng viên",
                    children: (
                      <div className="pb-6">
                        <div className="flex items-center gap-4 mb-4">
                          <Avatar src={course.instructorAvatar} icon={<UserOutlined />} size={64} className="bg-indigo-100 text-indigo-600" />
                          <div>
                            <div className="font-bold text-lg text-gray-800">{course.instructorName}</div>
                          </div>
                        </div>
                        {course.instructorBio && (
                          <p className="text-gray-600 text-sm leading-relaxed">{course.instructorBio}</p>
                        )}
                      </div>
                    ),
                  },
                  {
                    key: "reviews",
                    label: `Đánh giá (${reviews.length})`,
                    children: (
                      <div className="pb-6">
                        {reviews.length === 0 ? (
                          <p className="text-gray-400 text-sm">Chưa có đánh giá nào.</p>
                        ) : (
                          <div className="flex flex-col gap-4">
                            {reviews.map((r) => (
                              <div key={r.id} className="flex gap-3">
                                <Avatar src={r.userAvatar} icon={<UserOutlined />} size={40} className="bg-indigo-100 shrink-0" />
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="font-semibold text-sm">{r.userName}</span>
                                    <Rate disabled value={r.rating} className="text-xs" />
                                  </div>
                                  <p className="text-sm text-gray-600">{r.content}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ),
                  },
                ]}
              />
            </div>
          </div>

          {/* Right: sticky card */}
          <div className="md:w-1/3 mt-6 md:mt-0">
            <div className="sticky top-24">
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                {/* Thumbnail / Preview */}
                <div className="aspect-video relative bg-gray-100">
                  <img
                    src={course.thumbnail || "/placeholder-course.jpg"}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  {course.previewVideo && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <a
                        href={course.previewVideo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                      >
                        <PlayCircleOutlined className="text-indigo-600 text-2xl" />
                      </a>
                    </div>
                  )}
                </div>

                <div className="p-5">
                  {/* Price */}
                  <div className="mb-4">
                    {isFree ? (
                      <div className="text-3xl font-bold text-green-600">Miễn phí</div>
                    ) : (
                      <div className="flex items-end gap-3">
                        <span className="text-3xl font-bold text-indigo-600">
                          {displayPrice.toLocaleString("vi-VN")}đ
                        </span>
                        {course.salePrice != null && course.price > course.salePrice && (
                          <span className="text-sm text-gray-400 line-through mb-1">
                            {course.price.toLocaleString("vi-VN")}đ
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {isEnrolled ? (
                    <Link
                      href={`/learn/${course.id}`}
                      className="flex items-center justify-center gap-2 w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition-colors"
                    >
                      <PlayCircleOutlined />
                      Tiếp tục học
                    </Link>
                  ) : (
                    <Button
                      type="primary"
                      size="large"
                      block
                      loading={enrolling}
                      onClick={handleEnroll}
                      className="h-12 font-bold text-base"
                    >
                      {isFree ? "Đăng ký miễn phí" : "Mua ngay"}
                    </Button>
                  )}

                  {/* Course info */}
                  <div className="mt-5 space-y-2.5 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <TrophyOutlined className="text-indigo-400" />
                      <span>Trình độ: <strong>{LEVEL_LABEL[course.level]}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <VideoCameraOutlined className="text-indigo-400" />
                      <span><strong>{totalLessons}</strong> bài học</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ClockCircleOutlined className="text-indigo-400" />
                      <span>Thời lượng: <strong>{formatDuration(totalDuration)}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircleOutlined className="text-indigo-400" />
                      <span>Truy cập trọn đời</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrophyOutlined className="text-indigo-400" />
                      <span>Cấp chứng chỉ hoàn thành</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
