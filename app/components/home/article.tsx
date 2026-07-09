"use client";

import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Quicksand } from "next/font/google";
import { useEffect, useState } from "react";
// import { IArticleListItem } from "@/services/typings";
// import { apiArticleList } from "@/services/article";
import dayjs from "dayjs";
import Link from "next/link";
import { CalendarOutlined, EyeOutlined, ReadOutlined } from "@ant-design/icons";
import { IArticleListItem } from "@/app/services/typings";
import { apiArticleList } from "@/app/services/article";
// import { IArticleListItem } from "@/test/services/typings";
// import { apiArticleList } from "@/test/services/article";

const quicksand = Quicksand({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], display: "swap" });

const Article: React.FC = () => {
  const [articles, setArticles] = useState<IArticleListItem[]>([]);

  useEffect(() => {
    apiArticleList({ current: 1, pageSize: 10, published: true })
      .then((r) => { if (r.data?.data) setArticles(r.data.data); })
      .catch(() => {});
  }, []);

  if (!articles.length) return null;

  return (
    <div className="container mx-auto px-4 py-12 md:py-16" style={quicksand.style}>
      <div className="flex items-center justify-between mb-8">
        <div data-aos="fade-right">
          <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm mb-1">
            <ReadOutlined />
            <span>BLOG</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Tin tức & Bài viết</h2>
        </div>
        <Link href="/article" className="text-sm font-semibold text-indigo-600 border-b-2 border-indigo-600 transition-colors" data-aos="fade-left">
          Xem thêm
        </Link>
      </div>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={24}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={articles.length > 4}
        speed={800}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
      >
        {articles.map((article) => (
          <SwiperSlide key={article.id}>
            <div className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-200">
              <Link href={`/article/${article.slug}`}>
                <div className="overflow-hidden aspect-video">
                  <img
                    src={article.thumbnail}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </Link>
              <div className="p-4">
                <Link href={`/article/${article.slug}`}>
                  <h3 className="font-semibold text-sm text-gray-800 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                    {article.title}
                  </h3>
                </Link>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <CalendarOutlined />
                    {dayjs(article.createdDate).format("DD/MM/YYYY")}
                  </span>
                  <span className="flex items-center gap-1">
                    <EyeOutlined />
                    {article.viewCount}
                  </span>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Article;
