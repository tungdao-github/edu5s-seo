"use client";

import { useState } from "react";
import { Button, Form, Input, notification } from "antd";
import Breadcrumb from "@/app/components/breadcrumb";
import Link from "next/link";
import { LockOutlined, LinkOutlined, MailOutlined, PhoneOutlined, UserOutlined } from "@ant-design/icons";
import { apiRegisterInstructor } from "@/app/services/user";

const Page: React.FC = () => {
  const [api, contextHolder] = notification.useNotification();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: Record<string, string>) => {
    setLoading(true);
    try {
      const res = await apiRegisterInstructor(values);
      if (res.data?.succeeded) {
        api.success({ message: "Đăng ký giảng viên thành công!", description: "Tài khoản đang chờ xét duyệt." });
        setTimeout(() => { window.location.href = "/login"; }, 1500);
      } else {
        api.error({ message: "Lỗi", description: res.data?.message || "Đăng ký thất bại" });
      }
    } catch {
      api.error({ message: "Lỗi kết nối" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      {contextHolder}
      <Breadcrumb
        title="Đăng ký giảng viên"
        items={[{ label: "Trang chủ", href: "/" }, { label: "Đăng ký", href: "/register" }, { label: "Giảng viên", active: true }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="md:flex gap-10 items-start">
          {/* Benefits */}
          <div className="md:w-5/12 mb-8 md:mb-0">
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-7 border border-indigo-100">
              <div className="text-4xl mb-4">🎓</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Trở thành giảng viên EDU5S</h2>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                Chia sẻ kiến thức của bạn với hàng nghìn học viên trên toàn quốc. Tạo thu nhập thụ động từ các khóa học của bạn.
              </p>
              <ul className="space-y-3">
                {[
                  "Tạo và bán khóa học không giới hạn",
                  "Nhận 70% doanh thu từ mỗi khóa học",
                  "Hỗ trợ công cụ tạo nội dung chuyên nghiệp",
                  "Dashboard theo dõi doanh thu & học viên",
                  "Cộng đồng giảng viên hỗ trợ lẫn nhau",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="md:w-7/12">
            <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Thông tin đăng ký</h2>
              <Form layout="vertical" onFinish={onFinish} size="large">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                  <Form.Item label="Họ và tên" name="name" rules={[{ required: true }]}>
                    <Input prefix={<UserOutlined />} placeholder="Nguyễn Văn A" />
                  </Form.Item>
                  <Form.Item label="Tên đăng nhập" name="username" rules={[{ required: true }]}>
                    <Input prefix={<UserOutlined />} placeholder="nguyenvana" />
                  </Form.Item>
                  <Form.Item label="Email" name="email" rules={[{ required: true, type: "email" }]}>
                    <Input prefix={<MailOutlined />} placeholder="email@example.com" />
                  </Form.Item>
                  <Form.Item label="Số điện thoại" name="phoneNumber">
                    <Input prefix={<PhoneOutlined />} placeholder="0912345678" />
                  </Form.Item>
                  <Form.Item label="Mật khẩu" name="password" rules={[{ required: true, min: 6 }]}>
                    <Input.Password prefix={<LockOutlined />} placeholder="Tối thiểu 6 ký tự" />
                  </Form.Item>
                  <Form.Item
                    label="Xác nhận mật khẩu"
                    name="confirmPassword"
                    dependencies={["password"]}
                    rules={[
                      { required: true },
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

                <Form.Item label="Giới thiệu bản thân" name="bio" rules={[{ required: true, message: "Vui lòng giới thiệu ngắn về bạn!" }]}>
                  <Input.TextArea
                    rows={3}
                    placeholder="Bạn có kinh nghiệm gì? Chuyên môn ở lĩnh vực nào?..."
                    maxLength={500}
                    showCount
                  />
                </Form.Item>

                <Form.Item label="Website / LinkedIn" name="website">
                  <Input prefix={<LinkOutlined />} placeholder="https://..." />
                </Form.Item>

                <Button htmlType="submit" type="primary" block loading={loading} className="h-12 font-bold text-base">
                  Đăng ký làm giảng viên
                </Button>
              </Form>

              <p className="text-center text-xs text-gray-400 mt-4">
                Đã có tài khoản?{" "}
                <Link href="/login" className="text-indigo-600 hover:underline">
                  Đăng nhập
                </Link>{" "}
                hoặc{" "}
                <Link href="/register" className="text-indigo-600 hover:underline">
                  Đăng ký học viên
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Page;
