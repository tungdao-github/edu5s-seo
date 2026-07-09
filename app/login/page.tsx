"use client";

import { Suspense, useState } from "react";
import { Button, Form, Input, notification } from "antd";
import Breadcrumb from "../components/breadcrumb";
import Link from "next/link";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
// import { apiLogin } from "@/services/user";
import { useSearchParams } from "next/navigation";
import { apiLogin } from "../services/user";
// import { apiLogin } from "@/test/services/user";

const LoginContent: React.FC = () => {
  const [api, contextHolder] = notification.useNotification();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");
  const redirectPath =
    redirect && redirect.startsWith("/") && !redirect.startsWith("//")
      ? redirect
      : "/";

  const onFinish = async (values: { userName: string; password: string }) => {
    try {
      const res = await apiLogin(values);
      if (res.data?.succeeded) {
        localStorage.setItem("edu5s_token", res.data.data);
        window.location.href = redirectPath;
      } else {
        api.error({ message: "Lỗi đăng nhập", description: res.data?.message || "Sai tài khoản hoặc mật khẩu" });
      }
    } catch {
      api.error({ message: "Lỗi", description: "Không thể kết nối máy chủ" });
    }
  };

  return (
    <main>
      {contextHolder}
      <Breadcrumb
        title="Đăng nhập"
        items={[{ label: "Trang chủ", href: "/" }, { label: "Đăng nhập", active: true }]}
      />
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="md:flex gap-12 items-center">
          <div className="md:w-1/2">
            <h1 className="text-3xl font-bold text-indigo-600 mb-2 text-center">Đăng nhập</h1>
            <p className="text-gray-500 text-center mb-8">Chào mừng bạn quay trở lại EDU5S</p>

            <Form layout="vertical" onFinish={onFinish} size="large">
              <Form.Item label="Tài khoản" name="userName" rules={[{ required: true, message: "Vui lòng nhập tài khoản!" }]}>
                <Input prefix={<UserOutlined />} placeholder="Nhập tài khoản" />
              </Form.Item>
              <Form.Item label="Mật khẩu" name="password" rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}>
                <Input.Password prefix={<LockOutlined />} placeholder="Nhập mật khẩu" />
              </Form.Item>
              <div className="flex justify-end mb-4">
                <Link href="/user/forgot-password" className="text-sm text-indigo-600 hover:underline">
                  Quên mật khẩu?
                </Link>
              </div>
              <Button htmlType="submit" type="primary" block>
                Đăng nhập
              </Button>
            </Form>

            <p className="text-center text-gray-500 text-sm mt-6">
              Chưa có tài khoản?{" "}
              <Link href="/register" className="text-indigo-600 font-semibold hover:underline">
                Đăng ký ngay
              </Link>
            </p>
          </div>

          <div className="hidden md:flex md:w-1/2 flex-col items-center justify-center">
            <div className="w-72 h-72 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center">
              <span className="text-8xl">🎓</span>
            </div>
            <p className="text-gray-500 text-sm mt-4 text-center max-w-xs">
              Đăng nhập để tiếp tục hành trình học tập của bạn
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

const Page: React.FC = () => (
  <Suspense fallback={null}>
    <LoginContent />
  </Suspense>
);

export default Page;
