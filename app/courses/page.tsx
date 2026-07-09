"use client";

import { Suspense, useEffect, useState } from "react";
// import { apiCourseList } from "@/services/course";
// import { apiCategoryList } from "@/services/category";
// import { ICourseListItem, ICategory } from "@/services/typings";
import Breadcrumb from "../components/breadcrumb";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Empty, Pagination, Select, Spin } from "antd";
import { StarFilled, UserOutlined, ClockCircleOutlined, FilterOutlined } from "@ant-design/icons";
import { ICategory, ICourseListItem } from "../services/typings";
import { apiCategoryList } from "../services/category";
import { apiCourseList } from "../services/course";
// import { ICategory, ICourseListItem } from "@/test/services/typings";
// import { apiCategoryList } from "@/test/services/category";
// import { apiCourseList } from "@/test/services/course";

const LEVEL_LABEL = ["Cơ bản", "Trung cấp", "Nâng cao"];

function formatDuration(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h > 0 ? `${h}g ${m}p` : `${m}p`;
}

function CourseCard({ course }: { course: ICourseListItem }) {
  const discount = course.salePrice != null && course.price > 0
    ? Math.round((1 - course.salePrice / course.price) * 100) : 0;

  return (
    <Link href={`/courses/${course.slug}`} className="group flex gap-4 bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md transition-all">
      <div className="w-40 h-28 shrink-0 rounded-lg overflow-hidden">
        <img src={course.thumbnail || "/placeholder-course.jpg"} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-indigo-600 font-semibold mb-1">{course.categoryName}</div>
        <h3 className="font-bold text-gray-800 line-clamp-2 mb-1 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
        <div className="text-xs text-gray-500 mb-2 flex items-center gap-1"><UserOutlined />{course.instructorName}</div>
        <div className="flex items-center gap-3 flex-wrap">
          <span className="flex items-center gap-1 text-xs"><StarFilled className="text-yellow-400" /><span className="font-semibold">{course.averageRating?.toFixed(1) || "Mới"}</span><span className="text-gray-400">({course.reviewCount})</span></span>
          {course.duration > 0 && <span className="flex items-center gap-1 text-xs text-gray-400"><ClockCircleOutlined />{formatDuration(course.duration)}</span>}
          <span className="text-xs px-2 py-0.5 bg-gray-100 rounded text-gray-600">{LEVEL_LABEL[course.level]}</span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          {course.salePrice != null ? (
            <>
              <span className="font-bold text-indigo-600">{course.salePrice === 0 ? "Miễn phí" : course.salePrice.toLocaleString("vi-VN") + "đ"}</span>
              {course.price > 0 && <span className="text-xs text-gray-400 line-through">{course.price.toLocaleString("vi-VN")}đ</span>}
              {discount > 0 && <span className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-semibold">-{discount}%</span>}
            </>
          ) : (
            <span className="font-bold text-indigo-600">{course.price === 0 ? "Miễn phí" : course.price.toLocaleString("vi-VN") + "đ"}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

const CoursesContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [courses, setCourses] = useState<ICourseListItem[]>([]);
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const current = Number(searchParams.get("current") || 1);
  const pageSize = Number(searchParams.get("pageSize") || 12);
  const searchTerm = searchParams.get("searchTerm") || "";
  const categoryId = searchParams.get("categoryId") || "";
  const level = searchParams.get("level") || "";
  const sortBy = searchParams.get("sortBy") || "";

  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value); else params.delete(key);
    params.delete("current");
    router.push(`/courses?${params}`);
  };

  useEffect(() => {
    apiCategoryList().then((r) => { if (r.data?.data) setCategories(r.data.data); }).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    apiCourseList({ current, pageSize, searchTerm: searchTerm || undefined, categoryId: categoryId ? Number(categoryId) : undefined, level: level !== "" ? Number(level) : undefined, sortBy: sortBy || undefined })
      .then((r) => { setCourses(r.data?.data || []); setTotal(r.data?.total || 0); })
      .catch(() => { setCourses([]); setTotal(0); })
      .finally(() => setLoading(false));
  }, [current, pageSize, searchTerm, categoryId, level, sortBy]);

  return (
    <main>
      <Breadcrumb title="Khóa học" items={[{ label: "Trang chủ", href: "/" }, { label: "Khóa học", active: true }]} />
      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-6 p-4 bg-white rounded-xl border border-gray-100">
          <FilterOutlined className="text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm khóa học..."
            defaultValue={searchTerm}
            onKeyDown={(e) => { if (e.key === "Enter") updateParams("searchTerm", (e.target as HTMLInputElement).value); }}
            className="flex-1 min-w-[200px] px-3 py-1.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-indigo-400"
          />
          <Select
            placeholder="Danh mục"
            allowClear
            style={{ minWidth: 150 }}
            value={categoryId || undefined}
            onChange={(v) => updateParams("categoryId", v || "")}
            options={categories.map((c) => ({ label: c.name, value: String(c.id) }))}
          />
          <Select
            placeholder="Trình độ"
            allowClear
            style={{ minWidth: 130 }}
            value={level !== "" ? level : undefined}
            onChange={(v) => updateParams("level", v ?? "")}
            options={[{ label: "Cơ bản", value: "0" }, { label: "Trung cấp", value: "1" }, { label: "Nâng cao", value: "2" }]}
          />
          <Select
            placeholder="Sắp xếp"
            allowClear
            style={{ minWidth: 160 }}
            value={sortBy || undefined}
            onChange={(v) => updateParams("sortBy", v || "")}
            options={[{ label: "Mới nhất", value: "newest" }, { label: "Phổ biến nhất", value: "popular" }, { label: "Giá thấp nhất", value: "price_asc" }, { label: "Đánh giá cao nhất", value: "rating" }]}
          />
        </div>

        <p className="text-sm text-gray-500 mb-4">Tìm thấy <span className="font-semibold text-gray-800">{total}</span> khóa học</p>

        <Spin spinning={loading}>
          {courses.length === 0 && !loading ? (
            <div className="py-20"><Empty description="Không tìm thấy khóa học nào" /></div>
          ) : (
            <div className="flex flex-col gap-4">
              {courses.map((c) => <CourseCard key={c.id} course={c} />)}
            </div>
          )}
        </Spin>

        {total > pageSize && (
          <div className="flex justify-center mt-8">
            <Pagination
              current={current}
              pageSize={pageSize}
              total={total}
              onChange={(page) => { const p = new URLSearchParams(searchParams.toString()); p.set("current", String(page)); router.push(`/courses?${p}`); }}
              showSizeChanger={false}
            />
          </div>
        )}
      </div>
    </main>
  );
};

const Page = () => (
  <Suspense fallback={<div className="flex justify-center py-20"><Spin size="large" /></div>}>
    <CoursesContent />
  </Suspense>
);

export default Page;