"use client";

import { useEffect, useState } from "react";
// import { apiMyEnrollments } from "@/services/enrollment";
// import { IEnrollment } from "@/services/typings";
import Breadcrumb from "@/app/components/breadcrumb";
import Link from "next/link";
import { Empty, Progress, Spin, Tag } from "antd";
import { BookOutlined, PlayCircleOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { IEnrollment } from "@/app/services/typings";
import { apiMyEnrollments } from "@/app/services/enrollment";
// import { IEnrollment } from "@/test/services/typings";
// import { apiMyEnrollments } from "@/test/services/enrollment";

const STATUS_LABEL: Record<number, string> = { 0: "Đang học", 1: "Hoàn thành", 2: "Đã hủy" };
const STATUS_COLOR: Record<number, string> = { 0: "processing", 1: "success", 2: "default" };

const Page: React.FC = () => {
  const [enrollments, setEnrollments] = useState<IEnrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("edu5s_token");
    if (!token) { window.location.href = "/login?redirect=/user/my-courses"; return; }
    apiMyEnrollments()
      .then((r) => { if (r.data?.data) setEnrollments(r.data.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <Breadcrumb
        title="Khóa học của tôi"
        items={[{ label: "Trang chủ", href: "/" }, { label: "Khóa học của tôi", active: true }]}
      />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-6 text-gray-600">
          <BookOutlined />
          <span className="font-semibold">{enrollments.length} khóa học</span>
        </div>

        <Spin spinning={loading}>
          {enrollments.length === 0 && !loading ? (
            <div className="py-20 text-center">
              <Empty description="Bạn chưa đăng ký khóa học nào" />
              <Link href="/courses" className="mt-4 inline-block px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                Khám phá khóa học
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {enrollments.map((enr) => (
                <div key={enr.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-all">
                  <div className="aspect-video overflow-hidden">
                    <img src={enr.courseThumbnail || "/placeholder-course.jpg"} alt={enr.courseTitle} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-gray-800 line-clamp-2 text-sm">{enr.courseTitle}</h3>
                      <Tag color={STATUS_COLOR[enr.status]}>{STATUS_LABEL[enr.status]}</Tag>
                    </div>
                    <p className="text-xs text-gray-400 mb-3">Đăng ký: {dayjs(enr.enrolledDate).format("DD/MM/YYYY")}</p>
                    <Progress percent={enr.progress || 0} size="small" strokeColor="#6366f1" className="mb-3" />
                    <Link
                      href={`/learn/${enr.courseId}`}
                      className="flex items-center justify-center gap-2 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-sm transition-colors"
                    >
                      <PlayCircleOutlined />
                      {(enr.progress || 0) > 0 ? "Tiếp tục học" : "Bắt đầu học"}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Spin>
      </div>
    </main>
  );
};

export default Page;
