"use client";

import { Button, Form, Input, notification } from "antd";
import Breadcrumb from "@/app/components/breadcrumb";
import { LockOutlined } from "@ant-design/icons";
// import { apiUserChangePassword } from "@/services/user";
import { useState } from "react";
import { apiUserChangePassword } from "@/app/services/user";
// import { apiUserChangePassword } from "@/services/user";

const Page: React.FC = () => {
  const [api, contextHolder] = notification.useNotification();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values: { currentPassword: string; newPassword: string; confirmPassword: string }) => {
    setLoading(true);
    try {
      const res = await apiUserChangePassword(values);
      if (res.data?.succeeded) {
        api.success({ message: "Đổi mật khẩu thành công!" });
        form.resetFields();
      } else {
        api.error({ message: res.data?.message || "Đổi mật khẩu thất bại" });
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
      <Breadcrumb title="Đổi mật khẩu" items={[{ label: "Trang chủ", href: "/" }, { label: "Hồ sơ", href: "/user/profile" }, { label: "Đổi mật khẩu", active: true }]} />
      <div className="container mx-auto px-4 py-8 max-w-md">
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h2 className="font-bold text-xl mb-6 text-gray-800">Đổi mật khẩu</h2>
          <Form form={form} layout="vertical" onFinish={onFinish} size="large">
            <Form.Item label="Mật khẩu hiện tại" name="currentPassword" rules={[{ required: true }]}>
              <Input.Password prefix={<LockOutlined />} />
            </Form.Item>
            <Form.Item label="Mật khẩu mới" name="newPassword" rules={[{ required: true, min: 6 }]}>
              <Input.Password prefix={<LockOutlined />} />
            </Form.Item>
            <Form.Item
              label="Xác nhận mật khẩu mới"
              name="confirmPassword"
              dependencies={["newPassword"]}
              rules={[
                { required: true },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("newPassword") === value) return Promise.resolve();
                    return Promise.reject("Mật khẩu không khớp!");
                  },
                }),
              ]}
            >
              <Input.Password prefix={<LockOutlined />} />
            </Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>Đổi mật khẩu</Button>
          </Form>
        </div>
      </div>
    </main>
  );
};

export default Page;
