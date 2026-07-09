"use client";

import { useEffect, useState } from "react";
// import { apiArticleList } from "@/services/article";
// import { IArticleListItem } from "@/services/typings";
import Breadcrumb from "../components/breadcrumb";
import Link from "next/link";
import dayjs from "dayjs";
import { CalendarOutlined, EyeOutlined } from "@ant-design/icons";
import { Empty, Pagination, Spin } from "antd";
import { IArticleListItem } from "../services/typings";
import { apiArticleList } from "../services/article";
// import { apiArticleList } from "@/test/services/article";
// import { IArticleListItem } from "@/test/services/typings";

const Page: React.FC = () => {
  const [articles, setArticles] = useState<IArticleListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [loading, setLoading] = useState(false);
  const pageSize = 12;

  useEffect(() => {
    setLoading(true);
    apiArticleList({ current, pageSize, published: true })
      .then((r) => { setArticles(r.data?.data || []); setTotal(r.data?.total || 0); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [current]);

  return (
    <main>
      <Breadcrumb title="Blog" items={[{ label: "Trang chủ", href: "/" }, { label: "Blog", active: true }]} />
      <div className="container mx-auto px-4 py-10">
        <Spin spinning={loading}>
          {articles.length === 0 && !loading ? (
            <div className="py-20"><Empty description="Chưa có bài viết nào" /></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {articles.map((a) => (
                <div key={a.id} className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                  <Link href={`/article/${a.slug}`}>
                    <div className="overflow-hidden aspect-video">
                      <img src={a.thumbnail} alt={a.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                  </Link>
                  <div className="p-4">
                    <Link href={`/article/${a.slug}`}>
                      <h3 className="font-semibold text-gray-800 line-clamp-2 mb-2 group-hover:text-indigo-600 transition-colors">{a.title}</h3>
                    </Link>
                    {a.description && <p className="text-xs text-gray-500 line-clamp-2 mb-3">{a.description}</p>}
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><CalendarOutlined />{dayjs(a.createdDate).format("DD/MM/YYYY")}</span>
                      <span className="flex items-center gap-1"><EyeOutlined />{a.viewCount}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Spin>
        {total > pageSize && (
          <div className="flex justify-center mt-8">
            <Pagination current={current} pageSize={pageSize} total={total} onChange={setCurrent} showSizeChanger={false} />
          </div>
        )}
      </div>
    </main>
  );
};

export default Page;
