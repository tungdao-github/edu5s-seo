"use client";

// import { apiCourseFeatured } from "@/services/course";
// import { ICourseListItem } from "@/services/typings";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Quicksand } from "next/font/google";
import Link from "next/link";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { StarFilled, UserOutlined, ClockCircleOutlined, FireOutlined } from "@ant-design/icons";
import { ICourseListItem } from "@/app/services/typings";
import { apiCourseFeatured } from "@/app/services/course";
// import { ICourseListItem } from "@/test/services/typings";
// import { apiCourseFeatured } from "@/test/services/course";

const quicksand = Quicksand({ subsets: ["latin"], weight: ["500", "600", "700"] });

const LEVEL_LABEL = ["Cơ bản", "Trung cấp", "Nâng cao"];
const LEVEL_COLOR = ["text-green-600 bg-green-50", "text-yellow-600 bg-yellow-50", "text-red-600 bg-red-50"];

function formatDuration(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}g ${m}p`;
  return `${m} phút`;
}

function CourseCard({ course }: { course: ICourseListItem }) {
  const discount = course.salePrice && course.price > 0
    ? Math.round((1 - course.salePrice / course.price) * 100)
    : 0;

  return (
    <Link href={`/courses/${course.slug}`} className="group block bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
      <div className="relative overflow-hidden aspect-video">
        <img
          src={course.thumbnail || "/placeholder-course.jpg"}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded">
            -{discount}%
          </span>
        )}
        <span className={`absolute top-2 right-2 text-xs font-semibold px-2 py-0.5 rounded ${LEVEL_COLOR[course.level] || LEVEL_COLOR[0]}`}>
          {LEVEL_LABEL[course.level] || "Cơ bản"}
        </span>
      </div>
      <div className="p-4">
        <div className="text-xs text-indigo-600 font-semibold mb-1">{course.categoryName}</div>
        <h3 className="font-bold text-gray-800 text-sm line-clamp-2 mb-2 group-hover:text-indigo-600 transition-colors">
          {course.title}
        </h3>
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
          <UserOutlined className="text-xs" />
          <span className="truncate">{course.instructorName}</span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1">
            <StarFilled className="text-yellow-400 text-xs" />
            <span className="text-xs font-semibold text-gray-700">
              {course.averageRating?.toFixed(1) || "Mới"}
            </span>
            <span className="text-xs text-gray-400">({course.reviewCount || 0})</span>
          </div>
          {course.duration > 0 && (
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <ClockCircleOutlined />
              <span>{formatDuration(course.duration)}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {course.salePrice != null ? (
            <>
              <span className="font-bold text-indigo-600 text-base">
                {course.salePrice === 0 ? "Miễn phí" : course.salePrice.toLocaleString("vi-VN") + "đ"}
              </span>
              {course.price > 0 && (
                <span className="text-xs text-gray-400 line-through">
                  {course.price.toLocaleString("vi-VN")}đ
                </span>
              )}
            </>
          ) : (
            <span className="font-bold text-indigo-600 text-base">
              {course.price === 0 ? "Miễn phí" : course.price.toLocaleString("vi-VN") + "đ"}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

const FeaturedCourses = () => {
  const [courses, setCourses] = useState<ICourseListItem[]>([]);

  useEffect(() => {
    apiCourseFeatured()
      .then((r) => { if (r.data?.data) setCourses(r.data.data); })
      .catch(() => {});
  }, []);

  if (!courses.length) return null;

  return (
    <div className="bg-gray-50 py-12 md:py-16" style={quicksand.style}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div data-aos="fade-right">
            <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm mb-1">
              <FireOutlined />
              <span>NỔI BẬT</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Khóa học được yêu thích</h2>
          </div>
          <Link
            href="/courses"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 border-b-2 border-indigo-600 transition-colors"
            data-aos="fade-left"
          >
            Xem tất cả
          </Link>
        </div>

        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={20}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          loop={courses.length > 4}
          navigation
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
        >
          {courses.map((course) => (
            <SwiperSlide key={course.id}>
              <CourseCard course={course} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default FeaturedCourses;
