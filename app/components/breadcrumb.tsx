"use client";
import Link from "next/link";
import { HomeOutlined, RightOutlined } from "@ant-design/icons";
import { Quicksand } from "next/font/google";

const quicksand = Quicksand({ subsets: ["latin"], weight: ["500", "600", "700"] });

interface BreadcrumbItem {
  label: string;
  href?: string;
  active?: boolean;
}

interface BreadcrumbProps {
  title?: string;
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ title, items }) => {
  return (
    <div
      className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-8 px-4"
      style={quicksand.style}
    >
      <div className="container mx-auto">
        {title && (
          <h1 className="text-2xl font-bold mb-2">{title}</h1>
        )}
        <nav className="flex items-center gap-2 text-sm text-indigo-200">
          <Link href="/" className="hover:text-white transition-colors">
            <HomeOutlined />
          </Link>
          {items.map((item, idx) => (
            <span key={idx} className="flex items-center gap-2">
              <RightOutlined className="text-xs" />
              {item.active || !item.href ? (
                <span className="text-white font-medium">{item.label}</span>
              ) : (
                <Link href={item.href} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              )}
            </span>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Breadcrumb;
