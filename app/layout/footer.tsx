"use client";
import {
  EnvironmentFilled,
  MailFilled,
  PhoneFilled,
  RightCircleFilled,
  CustomerServiceOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import { FloatButton } from "antd";
import { Plus_Jakarta_Sans, Quicksand } from "next/font/google";
import Link from "next/link";
import { useState } from "react";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const primaryColor = "#6366f1";

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const socialLinks = [
    { name: "Facebook", url: "#", icon: "facebook" },
    { name: "YouTube", url: "#", icon: "youtube" },
    { name: "TikTok", url: "#", icon: "tiktok" },
  ];

  const courseLinks = [
    { label: "Lập trình", href: "/courses?category=lap-trinh" },
    { label: "Thiết kế", href: "/courses?category=thiet-ke" },
    { label: "Marketing", href: "/courses?category=marketing" },
    { label: "Kinh doanh", href: "/courses?category=kinh-doanh" },
  ];

  const supportLinks = [
    { label: "Trang chủ", href: "/" },
    { label: "Khóa học", href: "/courses" },
    { label: "Blog", href: "/article" },
    { label: "Liên hệ", href: "/contact" },
  ];

  return (
    <footer
      className="bg-gradient-to-b from-slate-900 to-slate-950 text-white"
      style={quicksand.style}
    >
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                E
              </div>
              <span className="text-xl font-bold text-white">
                EDU<span className="text-indigo-400">5S</span>
              </span>
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed mb-5">
              Nền tảng học trực tuyến hàng đầu. Học mọi thứ, mọi lúc, mọi nơi với hàng trăm khóa học chất lượng cao.
            </p>
            <div className="border-t border-slate-700 pt-5">
              <p className="text-slate-400 text-xs font-semibold mb-3">Theo dõi chúng tôi</p>
              <div className="flex gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.name}
                    className="w-9 h-9 bg-slate-700 hover:bg-indigo-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  >
                    {/* Facebook */}
                    {s.icon === "facebook" && (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.7 10h-2.5v7h-3v-7h-2v-2.5h2V9c0-1.97 1.5-3 3-3 .85 0 1.58.1 1.79.15v2.08h-1.22c-.96 0-1.15.45-1.15 1.12v1.45h2.3l-.3 2.5z" />
                      </svg>
                    )}
                    {/* YouTube */}
                    {s.icon === "youtube" && (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.8 5 12 5 12 5s-4.8 0-7 .1c-.4.1-1.2.1-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.8.8 1.8.8 2.3.8C6.8 19 12 19 12 19s4.8 0 7-.2c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5C22 9.6 21.8 8 21.8 8zM9.7 14.5V9.4l5.5 2.6-5.5 2.5z" />
                      </svg>
                    )}
                    {/* TikTok */}
                    {s.icon === "tiktok" && (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.5a8.19 8.19 0 004.79 1.52V6.55a4.85 4.85 0 01-1.02.14z" />
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3
                className="text-sm font-semibold mb-4 text-white border-b pb-2"
                style={{ ...plusJakarta.style, borderColor: primaryColor }}
              >
                Danh mục
              </h3>
              <ul className="space-y-2">
                {courseLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-slate-300 text-sm hover:text-indigo-400 transition-colors">
                      <RightCircleFilled className="mr-2 text-xs" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3
                className="text-sm font-semibold mb-4 text-white border-b pb-2"
                style={{ ...plusJakarta.style, borderColor: primaryColor }}
              >
                Liên kết
              </h3>
              <ul className="space-y-2">
                {supportLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-slate-300 text-sm hover:text-indigo-400 transition-colors">
                      <RightCircleFilled className="mr-2 text-xs" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3
              className="text-sm font-semibold mb-4 text-white border-b pb-2"
              style={{ ...plusJakarta.style, borderColor: primaryColor }}
            >
              Liên hệ
            </h3>
            <div className="space-y-3 mb-5">
              <div className="flex items-center gap-2 text-sm">
                <PhoneFilled className="text-indigo-400" />
                <a href="tel:0123456789" className="text-slate-300 hover:text-indigo-400 transition-colors">
                  0123.456.789
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MailFilled className="text-indigo-400" />
                <a href="mailto:support@edu5s.vn" className="text-slate-300 hover:text-indigo-400 transition-colors">
                  support@edu5s.vn
                </a>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <EnvironmentFilled className="text-indigo-400 mt-0.5" />
                <span className="text-slate-300">Hải Phòng, Việt Nam</span>
              </div>
            </div>

            <p className="text-slate-400 text-xs font-semibold mb-2">Nhận thông tin mới nhất</p>
            <form onSubmit={handleSubscribe} className="flex">
              <input
                type="email"
                placeholder="Nhập email của bạn"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-3 py-2 bg-white text-slate-900 rounded-l-lg text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-r-lg text-sm font-semibold transition-colors"
              >
                Đăng ký
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-green-400">✓ Đăng ký thành công!</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-700 bg-slate-950 py-5">
        <div className="container mx-auto px-4 md:flex justify-between items-center text-sm text-slate-400">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-indigo-400 font-semibold">EDU5S</span>. All rights reserved.
          </p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <Link href="/privacy-policy" className="hover:text-indigo-400 transition-colors">
              Chính sách bảo mật
            </Link>
            <Link href="/terms" className="hover:text-indigo-400 transition-colors">
              Điều khoản sử dụng
            </Link>
          </div>
        </div>
      </div>

      <FloatButton.Group
        trigger="click"
        type="primary"
        style={{ insetInlineEnd: 24 }}
        icon={<CustomerServiceOutlined />}
      >
        <a href="tel:0123456789">
          <FloatButton icon={<PhoneOutlined />} tooltip="Gọi ngay" />
        </a>
      </FloatButton.Group>
    </footer>
  );
};

export default Footer;
