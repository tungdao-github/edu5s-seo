/* eslint-disable @next/next/no-img-element */
"use client";

// import { IUser } from "@/test/services/typings";
// import { getUser } from "@/test/services/user";
// import { IUser } from "@/services/typings";
// import { getUser } from "@/services/user";
import {
  BookOutlined,
  CaretDownOutlined,
  LogoutOutlined,
  MenuOutlined,
  ReadOutlined,
  SearchOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Avatar, Drawer, Dropdown } from "antd";
import { Quicksand } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getUser } from "../services/user";
import { IUser } from "../services/typings";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-quicksand",
});

const Header: React.FC = () => {
  const [user, setUser] = useState<IUser | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // scroll-fixed pattern từ zip
  useEffect(() => {
    const handleScroll = () => setIsFixed(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("edu5s_token");
    if (token) {
      getUser()
        .then((res) => {
          if (res.data?.data) setUser(res.data.data);
          else localStorage.removeItem("edu5s_token");
        })
        .catch(() => localStorage.removeItem("edu5s_token"));
    }
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname?.startsWith(href + "/");

  const navLinks = [
    { label: "Khóa học", href: "/courses" },
    { label: "Blog", href: "/article" },
    { label: "Giảng viên", href: "/instructors" },
  ];

  const userMenu = [
    {
      key: "my-courses",
      label: <Link href="/user/my-courses">Khóa học của tôi</Link>,
      icon: <BookOutlined />,
    },
    {
      key: "profile",
      label: <Link href="/user/profile">Hồ sơ cá nhân</Link>,
      icon: <UserOutlined />,
    },
    { type: "divider" as const },
    {
      key: "logout",
      label: "Đăng xuất",
      icon: <LogoutOutlined />,
      danger: true,
      onClick: () => {
        localStorage.removeItem("edu5s_token");
        window.location.href = "/";
      },
    },
  ];

  return (
    <>
      {/* placeholder để tránh layout shift khi header fixed */}
      <div ref={navRef} className="h-[68px]" />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isFixed
            ? "bg-white/95 backdrop-blur shadow-md"
            : "bg-white border-b border-gray-100"
        }`}
        style={quicksand.style}
      >
        <div className="container mx-auto px-4 h-[68px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <ReadOutlined className="text-white text-lg" />
            </div>
            <span className="text-xl font-bold text-indigo-600 hidden sm:block">
              EDU<span className="text-gray-800">5S</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                  isActive(link.href)
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Search + Auth */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/courses?focus=search"
              className="flex items-center gap-2 px-3 py-2 text-gray-500 hover:text-indigo-600 rounded-lg hover:bg-gray-100 transition-colors text-sm"
            >
              <SearchOutlined />
              <span>Tìm kiếm...</span>
            </Link>

            {user ? (
              <Dropdown menu={{ items: userMenu }} placement="bottomRight">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                  <Avatar
                    src={user.avatar}
                    icon={<UserOutlined />}
                    size={32}
                    className="bg-indigo-100 text-indigo-600"
                  />
                  <span className="text-sm font-semibold text-gray-700 max-w-[100px] truncate">
                    {user.name}
                  </span>
                  <CaretDownOutlined className="text-xs text-gray-400" />
                </button>
              </Dropdown>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-indigo-600 transition-colors"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Đăng ký
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <MenuOutlined className="text-gray-700 text-lg" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <Drawer
        open={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        placement="left"
        width={280}
        title={
          <span className="text-indigo-600 font-bold text-lg">EDU5S</span>
        }
      >
        <div className="flex flex-col gap-1" style={quicksand.style}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`px-4 py-3 rounded-lg font-semibold transition-colors ${
                isActive(link.href)
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="border-t mt-4 pt-4 flex flex-col gap-2">
            {user ? (
              <>
                <div className="flex items-center gap-3 px-4 py-2">
                  <Avatar src={user.avatar} icon={<UserOutlined />} size={36} />
                  <span className="font-semibold">{user.name}</span>
                </div>
                <Link href="/user/my-courses" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-2 text-gray-700 hover:text-indigo-600">
                  Khóa học của tôi
                </Link>
                <Link href="/user/profile" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-2 text-gray-700 hover:text-indigo-600">
                  Hồ sơ cá nhân
                </Link>
                <button
                  onClick={() => { localStorage.removeItem("edu5s_token"); window.location.href = "/"; }}
                  className="px-4 py-2 text-left text-red-500 font-semibold"
                >
                  Đăng xuất
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-center font-semibold border border-indigo-600 text-indigo-600 rounded-lg">
                  Đăng nhập
                </Link>
                <Link href="/register" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-center font-semibold bg-indigo-600 text-white rounded-lg">
                  Đăng ký
                </Link>
              </>
            )}
          </div>
        </div>
      </Drawer>
    </>
  );
};

export default Header;
