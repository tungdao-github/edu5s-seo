"use client";

import { useEffect, useState } from "react";
// import { apiUserProfile, apiUserUpdateProfile, apiUserChangeAvatar } from "@/services/user";
import Breadcrumb from "@/app/components/breadcrumb";
import { Avatar, Button, DatePicker, Form, Input, notification, Radio, Spin, Tabs, Upload } from "antd";
import { CameraOutlined, LockOutlined, MailOutlined, PhoneOutlined, UserOutlined } from "@ant-design/icons";
import Link from "next/link";
import dayjs from "dayjs";
import { IUser } from "@/app/services/typings";
import { apiUserChangeAvatar, apiUserProfile, apiUserUpdateProfile } from "@/app/services/user";
// import { apiUserChangeAvatar, apiUserProfile, apiUserUpdateProfile } from "@/test/services/user";
// import { IUser } from "@/test/services/typings";

const Page: React.FC = () => {
  const [user, setUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [api, contextHolder] = notification.useNotification();
  const [form] = Form.useForm();

  useEffect(() => {
    const token = localStorage.getItem("edu5s_token");
    if (!token) { window.location.href = "/login?redirect=/user/profile"; return; }
    apiUserProfile()
      .then((r) => {
        if (r.data?.data) {
          setUser(r.data.data);
          form.setFieldsValue({ ...r.data.data, dateOfBirth: r.data.data.dateOfBirth ? dayjs(r.data.data.dateOfBirth) : undefined });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [form]);

  const onSave = async (values: Record<string, any>) => {
    setSaving(true);
    try {
      const res = await apiUserUpdateProfile({ ...values, dateOfBirth: values.dateOfBirth?.toISOString() });
      if (res.data?.succeeded) {
        api.success({ message: "Cập nhật thành công!" });
        setUser((prev) => prev ? { ...prev, ...values } : prev);
      } else {
        api.error({ message: res.data?.message || "Cập nhật thất bại" });
      }
    } catch {
      api.error({ message: "Lỗi kết nối" });
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarChange = async (file: File) => {
    try {
      const res = await apiUserChangeAvatar(file);
      if (res.data?.succeeded) {
        api.success({ message: "Cập nhật ảnh thành công!" });
        setUser((prev) => prev ? { ...prev, avatar: res.data.data } : prev);
      }
    } catch {
      api.error({ message: "Tải ảnh thất bại" });
    }
    return false;
  };

  if (loading) return <div className="flex justify-center py-20"><Spin size="large" /></div>;

  return (
    <main>
      {contextHolder}
      <Breadcrumb title="Hồ sơ cá nhân" items={[{ label: "Trang chủ", href: "/" }, { label: "Hồ sơ", active: true }]} />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Tabs
          items={[
            {
              key: "profile",
              label: "Thông tin cá nhân",
              children: (
                <div className="bg-white rounded-xl border border-gray-100 p-6">
                  <div className="flex items-center gap-6 mb-8">
                    <div className="relative">
                      <Avatar src={user?.avatar} icon={<UserOutlined />} size={80} className="bg-indigo-100 text-indigo-600" />
                      <Upload
                        accept="image/*"
                        showUploadList={false}
                        beforeUpload={handleAvatarChange}
                      >
                        <button className="absolute bottom-0 right-0 w-7 h-7 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 transition-colors">
                          <CameraOutlined className="text-xs" />
                        </button>
                      </Upload>
                    </div>
                    <div>
                      <div className="font-bold text-lg text-gray-800">{user?.name}</div>
                      <div className="text-sm text-gray-500">@{user?.userName}</div>
                    </div>
                  </div>

                  <Form form={form} layout="vertical" onFinish={onSave} size="large">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                      <Form.Item label="Họ và tên" name="name" rules={[{ required: true }]}>
                        <Input prefix={<UserOutlined />} />
                      </Form.Item>
                      <Form.Item label="Email" name="email" rules={[{ type: "email" }]}>
                        <Input prefix={<MailOutlined />} />
                      </Form.Item>
                      <Form.Item label="Số điện thoại" name="phoneNumber">
                        <Input prefix={<PhoneOutlined />} />
                      </Form.Item>
                      <Form.Item label="Ngày sinh" name="dateOfBirth">
                        <DatePicker className="w-full" format="DD/MM/YYYY" />
                      </Form.Item>
                      <Form.Item label="Giới tính" name="gender">
                        <Radio.Group>
                          <Radio value={true}>Nam</Radio>
                          <Radio value={false}>Nữ</Radio>
                        </Radio.Group>
                      </Form.Item>
                    </div>
                    <Button type="primary" htmlType="submit" loading={saving}>Lưu thay đổi</Button>
                  </Form>
                </div>
              ),
            },
            {
              key: "security",
              label: "Bảo mật",
              children: (
                <div className="bg-white rounded-xl border border-gray-100 p-6">
                  <h3 className="font-bold text-lg mb-4">Đổi mật khẩu</h3>
                  <Link
                    href="/user/change-password"
                    className="inline-flex items-center gap-2 px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
                  >
                    <LockOutlined /> Đổi mật khẩu
                  </Link>
                </div>
              ),
            },
          ]}
        />
      </div>
    </main>
  );
};

export default Page;
