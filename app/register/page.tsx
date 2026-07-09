"use client";

import { useState } from "react";
import { Button, Form, Input, notification, Radio } from "antd";
import Breadcrumb from "../components/breadcrumb";
import Link from "next/link";
import { LockOutlined, MailOutlined, PhoneOutlined, UserOutlined } from "@ant-design/icons";
import { apiRegister } from "../services/user";
// import { apiRegister } from "@/test/services/user";
// import { apiRegister } from "@/services/user";

const Page: React.FC = () => {
  const [api, contextHolder] = notification.useNotification();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: Record<string, string>) => {
    setLoading(true);
    try {
      const res = await apiRegister(values);
      if (res.data?.succeeded) {
        api.success({ message: "Đăng ký thành công!", description: "Hãy đăng nhập để bắt đầu học." });
        setTimeout(() => { window.location.href = "/login"; }, 1500);
      } else {
        api.error({ message: "Lỗi", description: res.data?.message || "Đăng ký thất bại" });
      }
    } catch {
      api.error({ message: "Lỗi kết nối", description: "Không thể kết nối máy chủ" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      {contextHolder}
      <Breadcrumb
        title="Đăng ký"
        items={[{ label: "Trang chủ", href: "/" }, { label: "Đăng ký", active: true }]}
      />
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <h1 className="text-3xl font-bold text-indigo-600 mb-2 text-center">Tạo tài khoản</h1>
        <p className="text-gray-500 text-center mb-8">Tham gia EDU5S và bắt đầu học ngay hôm nay</p>

        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
          <Form layout="vertical" onFinish={onFinish} size="large">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
              <Form.Item label="Họ và tên" name="name" rules={[{ required: true, message: "Vui lòng nhập họ tên!" }]}>
                <Input prefix={<UserOutlined />} placeholder="Nguyễn Văn A" />
              </Form.Item>
              <Form.Item label="Tên đăng nhập" name="username" rules={[{ required: true, message: "Vui lòng nhập tên đăng nhập!" }]}>
                <Input prefix={<UserOutlined />} placeholder="nguyenvana" />
              </Form.Item>
              <Form.Item label="Email" name="email" rules={[{ required: true, type: "email", message: "Email không hợp lệ!" }]}>
                <Input prefix={<MailOutlined />} placeholder="email@example.com" />
              </Form.Item>
              <Form.Item label="Số điện thoại" name="phoneNumber">
                <Input prefix={<PhoneOutlined />} placeholder="0912345678" />
              </Form.Item>
              <Form.Item label="Mật khẩu" name="password" rules={[{ required: true, min: 6, message: "Mật khẩu tối thiểu 6 ký tự!" }]}>
                <Input.Password prefix={<LockOutlined />} placeholder="Tối thiểu 6 ký tự" />
              </Form.Item>
              <Form.Item
                label="Xác nhận mật khẩu"
                name="confirmPassword"
                dependencies={["password"]}
                rules={[
                  { required: true, message: "Vui lòng xác nhận mật khẩu!" },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("password") === value) return Promise.resolve();
                      return Promise.reject("Mật khẩu không khớp!");
                    },
                  }),
                ]}
              >
                <Input.Password prefix={<LockOutlined />} placeholder="Nhập lại mật khẩu" />
              </Form.Item>
            </div>

            <Form.Item label="Giới tính" name="gender">
              <Radio.Group>
                <Radio value={true}>Nam</Radio>
                <Radio value={false}>Nữ</Radio>
              </Radio.Group>
            </Form.Item>

            <Button htmlType="submit" type="primary" block loading={loading}>
              Đăng ký
            </Button>
          </Form>

          <p className="text-center text-gray-500 text-sm mt-5">
            Đã có tài khoản?{" "}
            <Link href="/login" className="text-indigo-600 font-semibold hover:underline">
              Đăng nhập
            </Link>
          </p>

          <div className="mt-4 pt-4 border-t text-center">
            <p className="text-xs text-gray-400 mb-2">Bạn muốn dạy học?</p>
            <Link href="/register/instructor" className="text-sm text-indigo-600 font-semibold hover:underline">
              Đăng ký làm giảng viên →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Page;
