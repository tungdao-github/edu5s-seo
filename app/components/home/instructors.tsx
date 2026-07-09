"use client";

// import { apiInstructorList } from "@/services/user";
// import { IUser } from "@/services/typings";
import { Quicksand } from "next/font/google";
import Link from "next/link";
import { useEffect, useState } from "react";
import { UserOutlined, TeamOutlined } from "@ant-design/icons";
import { Avatar } from "antd";
import { useStaggerAnimation } from "@/app/hooks/useGsapAnimation";
import { IUser } from "@/app/services/typings";
import { apiInstructorList } from "@/app/services/user";
// import { IUser } from "@/test/services/typings";
// import { apiInstructorList } from "@/test/services/user";

const quicksand = Quicksand({ subsets: ["latin"], weight: ["500", "600", "700"] });

const Instructors = () => {
  const [instructors, setInstructors] = useState<IUser[]>([]);
  const containerRef = useStaggerAnimation(".instructor-card", 0.1);

  useEffect(() => {
    apiInstructorList({ pageSize: 6 })
      .then((r) => { if (r.data?.data) setInstructors(r.data.data); })
      .catch(() => {});
  }, []);

  if (!instructors.length) return null;

  return (
    <div className="container mx-auto px-4 py-12 md:py-16" style={quicksand.style}>
      <div className="flex items-center justify-between mb-8">
        <div data-aos="fade-right">
          <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm mb-1">
            <TeamOutlined />
            <span>GIẢNG VIÊN</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Học từ chuyên gia hàng đầu</h2>
        </div>
        <Link href="/instructors" className="text-sm font-semibold text-indigo-600 border-b-2 border-indigo-600 transition-colors" data-aos="fade-left">
          Xem tất cả
        </Link>
      </div>

      <div ref={containerRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {instructors.map((ins) => (
          <Link
            key={ins.id}
            href={`/instructors/${ins.id}`}
            className="instructor-card group flex flex-col items-center text-center p-5 bg-white rounded-xl border border-gray-100 hover:border-indigo-200 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
          >
            <Avatar
              src={ins.avatar}
              icon={<UserOutlined />}
              size={72}
              className="mb-3 bg-indigo-100 text-indigo-600 ring-2 ring-indigo-100 group-hover:ring-indigo-300 transition-all"
            />
            <div className="font-bold text-sm text-gray-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">
              {ins.name}
            </div>
            {ins.bio && (
              <div className="text-xs text-gray-400 mt-1 line-clamp-2">{ins.bio}</div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Instructors;
