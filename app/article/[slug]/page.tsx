/* eslint-disable @next/next/no-img-element */
import Breadcrumb from "@/app/components/breadcrumb";
import { apiArticleDetail, apiArticleList } from "@/app/services/article";
import { IArticle, IArticleListItem } from "@/app/services/typings";
import { CalendarOutlined, EyeOutlined } from "@ant-design/icons";
import Link from "next/link";
import dayjs from "dayjs";

type Params = Promise<{ slug: string }>;

const Page: React.FC<{ params: Params }> = async ({ params }) => {
  const { slug } = await params;

  let article: IArticle | null = null;
  let related: IArticleListItem[] = [];

  try {
    const res = await apiArticleDetail(slug);
    article = res.data?.data || res.data;
  } catch {
    article = null;
  }

  try {
    const res2 = await apiArticleList({ current: 1, pageSize: 5, published: true });
    related = (res2.data?.data || []).filter((a: IArticleListItem) => a.slug !== slug);
  } catch {}

  if (!article) {
    return (
      <main>
        <Breadcrumb title="Không tìm thấy" items={[{ label: "Trang chủ", href: "/" }, { label: "Blog", href: "/article" }, { label: "Không tìm thấy", active: true }]} />
        <div className="container mx-auto px-4 py-20 text-center text-gray-500">Bài viết không tồn tại.</div>
      </main>
    );
  }

  return (
    <main className="bg-gray-50 min-h-screen">
      <Breadcrumb
        title={article.title}
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Blog", href: "/article" },
          { label: article.title, active: true },
        ]}
      />

      <div className="container mx-auto px-4 py-8 md:flex gap-6 max-w-6xl">
        {/* Main content */}
        <div className="md:w-2/3 mb-6 md:mb-0">
          <div className="bg-white rounded-xl overflow-hidden shadow-sm">
            {/* Thumbnail */}
            <div className="relative w-full h-56 md:h-80">
              <img
                src={article.thumbnail}
                alt={article.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <h1 className="text-2xl md:text-3xl font-bold text-white drop-shadow leading-tight">
                  {article.title}
                </h1>
              </div>
            </div>

            {/* Meta */}
            <div className="px-6 pt-5 pb-2 flex flex-wrap gap-4 text-sm text-gray-500 border-b border-gray-100">
              {article.createdBy && (
                <span className="font-semibold text-indigo-600">{article.createdBy}</span>
              )}
              <span className="flex items-center gap-1">
                <CalendarOutlined />
                {dayjs(article.createdDate).format("DD/MM/YYYY")}
              </span>
              <span className="flex items-center gap-1">
                <EyeOutlined />
                {article.viewCount} lượt xem
              </span>
            </div>

            {/* Content */}
            <div
              className="prose px-6 py-6 max-w-none"
              dangerouslySetInnerHTML={{ __html: article.content || "" }}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="md:w-1/3">
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h3 className="font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">
              Bài viết mới nhất
            </h3>
            <div className="flex flex-col gap-4">
              {related.slice(0, 5).map((a) => (
                <Link
                  key={a.id}
                  href={`/article/${a.slug}`}
                  className="group flex gap-3"
                >
                  <div className="w-20 h-14 shrink-0 rounded-lg overflow-hidden">
                    <img
                      src={a.thumbnail}
                      alt={a.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                      {a.title}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {dayjs(a.createdDate).format("DD/MM/YYYY")}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Page;
