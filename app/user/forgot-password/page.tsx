"use client";

import { useState } from "react";
import { Button, Form, Input, notification, Result } from "antd";
import Breadcrumb from "@/app/components/breadcrumb";
import Link from "next/link";
import { MailOutlined } from "@ant-design/icons";
import request from "@/app/services/request";

const Page: React.FC = () => {
  const [api, contextHolder] = notification.useNotification();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onFinish = async (values: { email: string }) => {
    setLoading(true);
    try {
      const res = await request.post("/user/forgot-password", values);
      if (res.data?.succeeded) {
        setSent(true);
      } else {
        api.error({ message: res.data?.message || "Gửi email thất bại" });
      }
    } catch {
      api.error({ message: "Lỗi kết nối" });
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <main>
        <Breadcrumb title="Quên mật khẩu" items={[{ label: "Trang chủ", href: "/" }, { label: "Quên mật khẩu", active: true }]} />
        <div className="container mx-auto px-4 py-16 max-w-md">
          <Result
            status="success"
            title="Đã gửi email!"
            subTitle="Vui lòng kiểm tra email và làm theo hướng dẫn để đặt lại mật khẩu."
            extra={<Link href="/login"><Button type="primary">Quay lại đăng nhập</Button></Link>}
          />
        </div>
      </main>
    );
  }

  return (
    <main>
      {contextHolder}
      <Breadcrumb title="Quên mật khẩu" items={[{ label: "Trang chủ", href: "/" }, { label: "Quên mật khẩu", active: true }]} />

      <div className="container mx-auto px-4 py-12 max-w-md">
        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
          <div className="text-center mb-6">
            <div className="text-5xl mb-3">🔑</div>
            <h2 className="text-2xl font-bold text-gray-800">Quên mật khẩu?</h2>
            <p className="text-gray-500 text-sm mt-1">
              Nhập email của bạn và chúng tôi sẽ gửi link đặt lại mật khẩu.
            </p>
          </div>

          <Form layout="vertical" onFinish={onFinish} size="large">
            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, type: "email", message: "Email không hợp lệ!" }]}
            >
              <Input prefix={<MailOutlined />} placeholder="email@example.com" />
            </Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Gửi link đặt lại mật khẩu
            </Button>
          </Form>

          <p className="text-center text-sm text-gray-500 mt-5">
            Nhớ mật khẩu rồi?{" "}
            <Link href="/login" className="text-indigo-600 font-semibold hover:underline">
              Đăng nhập
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Page;
