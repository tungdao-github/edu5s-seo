"use client";

import { useEffect, useState } from "react";
import { apiInstructorList } from "@/app/services/user";
import { IUser } from "@/app/services/typings";
import Breadcrumb from "@/app/components/breadcrumb";
import { Avatar, Empty, Input, Pagination, Spin } from "antd";
import { SearchOutlined, UserOutlined } from "@ant-design/icons";
import { useStaggerAnimation } from "@/app/hooks/useGsapAnimation";

const Page: React.FC = () => {
  const [instructors, setInstructors] = useState<IUser[]>([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useStaggerAnimation(".instructor-card", 0.06);

  useEffect(() => {
    setLoading(true);
    apiInstructorList({ current, pageSize: 12, searchTerm: search || undefined })
      .then((r) => { setInstructors(r.data?.data || []); setTotal(r.data?.total || 0); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [current, search]);

  return (
    <main>
      <Breadcrumb title="Giảng viên" items={[{ label: "Trang chủ", href: "/" }, { label: "Giảng viên", active: true }]} />

      <div className="container mx-auto px-4 py-10">
        <div className="mb-6 max-w-md">
          <Input
            prefix={<SearchOutlined className="text-gray-300" />}
            placeholder="Tìm kiếm giảng viên..."
            size="large"
            onPressEnter={(e) => { setSearch((e.target as HTMLInputElement).value); setCurrent(1); }}
            allowClear
            onClear={() => setSearch("")}
          />
        </div>

        <Spin spinning={loading}>
          {instructors.length === 0 && !loading ? (
            <div className="py-20"><Empty description="Không tìm thấy giảng viên nào" /></div>
          ) : (
            <div ref={containerRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-5">
              {instructors.map((ins) => (
                <div
                  key={ins.id}
                  className="instructor-card group flex flex-col items-center text-center p-5 bg-white rounded-xl border border-gray-100 hover:border-indigo-200 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                >
                  <Avatar
                    src={ins.avatar}
                    icon={<UserOutlined />}
                    size={80}
                    className="mb-3 bg-indigo-100 text-indigo-600 ring-2 ring-indigo-100 group-hover:ring-indigo-300 transition-all"
                  />
                  <div className="font-bold text-gray-800 text-sm line-clamp-1 group-hover:text-indigo-600 transition-colors">
                    {ins.name}
                  </div>
                  {ins.bio && (
                    <div className="text-xs text-gray-400 mt-1 line-clamp-2">{ins.bio}</div>
                  )}
                </div>
              ))}
            </div>
          )}
        </Spin>

        {total > 12 && (
          <div className="flex justify-center mt-8">
            <Pagination current={current} pageSize={12} total={total} onChange={setCurrent} showSizeChanger={false} />
          </div>
        )}
      </div>
    </main>
  );
};

export default Page;
