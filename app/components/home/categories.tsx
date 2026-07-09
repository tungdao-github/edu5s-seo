"use client";

import { useStaggerAnimation } from "@/app/hooks/useGsapAnimation";
import { Quicksand } from "next/font/google";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AppstoreOutlined } from "@ant-design/icons";
import { ICategory } from "@/app/services/typings";
import { apiCategoryList } from "@/app/services/category";
// import { ICategory } from "@/test/services/typings";
// import { apiCategoryList } from "@/test/services/category";

const quicksand = Quicksand({ subsets: ["latin"], weight: ["500", "600", "700"] });

const fallbackCategories = [
  { id: 1, name: "Lập trình", slug: "lap-trinh", icon: "💻", courseCount: 45 },
  { id: 2, name: "Thiết kế", slug: "thiet-ke", icon: "🎨", courseCount: 32 },
  { id: 3, name: "Marketing", slug: "marketing", icon: "📈", courseCount: 28 },
  { id: 4, name: "Kinh doanh", slug: "kinh-doanh", icon: "💼", courseCount: 21 },
  { id: 5, name: "Ngoại ngữ", slug: "ngoai-ngu", icon: "🌍", courseCount: 18 },
  { id: 6, name: "Kỹ năng mềm", slug: "ky-nang-mem", icon: "🧠", courseCount: 15 },
  { id: 7, name: "Tài chính", slug: "tai-chinh", icon: "💰", courseCount: 12 },
  { id: 8, name: "Nhiếp ảnh", slug: "nhiep-anh", icon: "📷", courseCount: 9 },
];

const Categories = () => {
  const [categories, setCategories] = useState<ICategory[]>([]);
  const containerRef = useStaggerAnimation(".category-card", 0.08);

  useEffect(() => {
    apiCategoryList()
      .then((r) => {
        if (r.data?.data?.length) setCategories(r.data.data);
      })
      .catch(() => {});
  }, []);

  const displayCategories = categories.length
    ? categories.slice(0, 8)
    : (fallbackCategories as unknown as ICategory[]);

  return (
    <div className="container mx-auto px-4 py-10 md:py-14" style={quicksand.style}>
      <div className="flex items-center justify-between mb-8">
        <div data-aos="fade-right">
          <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm mb-1">
            <AppstoreOutlined />
            <span>DANH MỤC</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Khám phá theo lĩnh vực
          </h2>
        </div>
        <Link
          href="/courses"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 border-b-2 border-indigo-600 hover:border-indigo-700 transition-colors"
          data-aos="fade-left"
        >
          Xem tất cả
        </Link>
      </div>

      <div ref={containerRef} className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {displayCategories.map((cat: any) => (
          <Link
            key={cat.id}
            href={`/courses?categorySlug=${cat.slug}`}
            className="category-card group flex flex-col items-center text-center p-4 bg-white rounded-xl border border-gray-100 hover:border-indigo-200 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
          >
            <div className="text-3xl mb-2">{cat.icon || "📚"}</div>
            <div className="text-xs font-semibold text-gray-700 group-hover:text-indigo-600 transition-colors line-clamp-2">
              {cat.name}
            </div>
            <div className="text-xs text-gray-400 mt-1">{cat.courseCount} khóa</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
