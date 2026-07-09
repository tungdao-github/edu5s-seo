"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Quicksand } from "next/font/google";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
// import { apiCourseCount } from "@/services/course";
import { SearchOutlined, PlayCircleOutlined } from "@ant-design/icons";
import gsap from "gsap";
import { apiCourseCount } from "@/app/services/course";
// import { apiCourseCount } from "@/test/services/course";

const quicksand = Quicksand({ subsets: ["latin"], weight: ["500", "600", "700"] });

const slides = [
  {
    id: 1,
    gradient: "from-indigo-600 via-purple-600 to-pink-500",
    label: "🚀 Nền tảng học trực tuyến #1",
    title: "Nâng cao kỹ năng,\nMở rộng tương lai",
    sub: "Hàng trăm khóa học chất lượng cao từ các giảng viên hàng đầu",
  },
  {
    id: 2,
    gradient: "from-blue-600 via-indigo-600 to-violet-600",
    label: "🎓 Chứng chỉ được công nhận",
    title: "Học từ chuyên gia,\nLàm chủ ngành nghề",
    sub: "Lộ trình học rõ ràng — từ cơ bản đến nâng cao",
  },
  {
    id: 3,
    gradient: "from-violet-600 via-purple-600 to-fuchsia-600",
    label: "💡 Học mọi lúc, mọi nơi",
    title: "Đầu tư vào bản thân —\nKhoản đầu tư sinh lời nhất",
    sub: "Truy cập trọn đời, học theo tốc độ của bạn",
  },
];

export default function Hero() {
  const [courseCount, setCourseCount] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    apiCourseCount()
      .then((res) => setCourseCount((res.data?.data || 0) + 120))
      .catch(() => setCourseCount(120));
  }, []);

  // GSAP animate card — pattern từ zip
  useEffect(() => {
    if (cardRef.current) {
      gsap.from(cardRef.current, {
        opacity: 0,
        x: -60,
        duration: 0.9,
        ease: "power2.out",
        delay: 0.2,
      });
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      window.location.href = `/courses?searchTerm=${encodeURIComponent(searchTerm)}`;
    } else {
      window.location.href = "/courses";
    }
  };

  return (
    <div className="relative w-full md:h-[580px] mb-6" style={quicksand.style}>
      {/* Search card — pattern từ zip */}
      <div
        ref={cardRef}
        className="hidden md:block absolute left-16 lg:left-28 xl:left-40 top-1/2 -translate-y-1/2 z-10 w-[420px]"
      >
        <div className="card-ios p-8 rounded-2xl shadow-2xl">
          <div className="mb-1 text-sm font-medium text-gray-600">
            Khám phá ngay với
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-1">
            {courseCount.toLocaleString()}+ khóa học
          </h3>
          <p className="text-sm text-gray-500 mb-5">
            đa dạng lĩnh vực, cập nhật liên tục
          </p>

          <form onSubmit={handleSearch} className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tìm kiếm khóa học
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Nhập từ khóa..."
                className="w-full px-3 py-2.5 outline-none bg-white border border-gray-200 rounded-lg text-sm focus:border-indigo-400 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors uppercase text-sm tracking-wide"
            >
              <SearchOutlined className="mr-2" />
              Tìm khóa học
            </button>
          </form>

          <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
            <span>Phổ biến:</span>
            {["React", "Python", "UI/UX", "Excel"].map((tag) => (
              <Link
                key={tag}
                href={`/courses?searchTerm=${tag}`}
                className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Swiper — giống zip */}
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop
        className="w-full h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className={`w-full h-full min-h-[320px] md:h-[580px] bg-gradient-to-br ${slide.gradient} flex items-center justify-end`}
            >
              {/* Right content — desktop */}
              <div className="hidden md:flex flex-col items-end justify-center h-full pr-16 lg:pr-28 xl:pr-40 text-white text-right max-w-[500px] ml-auto">
                <span className="text-sm font-medium bg-white/20 backdrop-blur px-3 py-1 rounded-full mb-4">
                  {slide.label}
                </span>
                <h2 className="text-3xl xl:text-4xl font-bold leading-tight whitespace-pre-line mb-4">
                  {slide.title}
                </h2>
                <p className="text-white/80 text-sm mb-6">{slide.sub}</p>
                <Link
                  href="/courses"
                  className="flex items-center gap-2 px-5 py-2.5 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors text-sm"
                >
                  <PlayCircleOutlined />
                  Khám phá ngay
                </Link>
              </div>

              {/* Mobile content */}
              <div className="md:hidden flex flex-col items-center justify-center h-full text-white text-center px-6 w-full">
                <span className="text-xs font-medium bg-white/20 px-3 py-1 rounded-full mb-3">
                  {slide.label}
                </span>
                <h2 className="text-xl font-bold whitespace-pre-line mb-3">
                  {slide.title}
                </h2>
                <p className="text-white/80 text-sm mb-4">{slide.sub}</p>
                <Link
                  href="/courses"
                  className="px-5 py-2 bg-white text-indigo-600 font-semibold rounded-lg text-sm"
                >
                  Khám phá ngay
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
