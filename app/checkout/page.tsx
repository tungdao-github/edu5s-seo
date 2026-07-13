"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { apiCourseDetail } from "@/app/services/course";
import { apiCreateOrder, apiApplyCoupon } from "@/app/services/order";
import { ICourseDetail } from "@/app/services/typings";
import Breadcrumb from "@/app/components/breadcrumb";
import { Button, Form, Input, notification, Spin } from "antd";
import {
  CheckCircleOutlined,
  GiftOutlined,
  SafetyOutlined,
  ShoppingCartOutlined,
  TagOutlined,
} from "@ant-design/icons";

const CheckoutContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const courseId = Number(searchParams.get("courseId"));

  const [course, setCourse] = useState<ICourseDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [api, contextHolder] = notification.useNotification();

  useEffect(() => {
    const token = localStorage.getItem("edu5s_token");
    if (!token) { router.push(`/login?redirect=/checkout?courseId=${courseId}`); return; }
    if (!courseId) { router.push("/courses"); return; }

    apiCourseDetail(String(courseId))
      .then((r) => setCourse(r.data?.data || r.data))
      .catch(() => router.push("/courses"))
      .finally(() => setLoading(false));
  }, [courseId, router]);

  const displayPrice = course ? (course.salePrice != null ? course.salePrice : course.price) : 0;
  const finalPrice = Math.max(0, displayPrice - discount);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    try {
      const res = await apiApplyCoupon(couponCode, displayPrice);
      if (res.data?.succeeded) {
        setDiscount(res.data.data || 0);
        setCouponApplied(true);
        api.success({ message: "Áp dụng mã giảm giá thành công!" });
      } else {
        api.error({ message: res.data?.message || "Mã không hợp lệ" });
      }
    } catch {
      api.error({ message: "Không thể kiểm tra mã giảm giá" });
    }
  };

  const handleCheckout = async () => {
    if (!course) return;
    setPlacing(true);
    try {
      const res = await apiCreateOrder({
        courseIds: [course.id],
        couponCode: couponApplied ? couponCode : undefined,
      });
      if (res.data?.succeeded) {
        if (finalPrice === 0) {
          // Miễn phí hoặc giảm 100% — enroll ngay
          api.success({ message: "Đăng ký thành công!" });
          setTimeout(() => router.push(`/learn/${course.id}`), 1000);
        } else {
          // Redirect sang trang thanh toán PayOS
          const paymentUrl = res.data.data?.paymentUrl;
          if (paymentUrl) {
            window.location.href = paymentUrl;
          } else {
            api.error({ message: "Không lấy được link thanh toán" });
          }
        }
      } else {
        api.error({ message: res.data?.message || "Tạo đơn hàng thất bại" });
      }
    } catch {
      api.error({ message: "Lỗi kết nối" });
    } finally {
      setPlacing(false);
    }
  };

  if (loading) return <div className="flex justify-center py-32"><Spin size="large" /></div>;
  if (!course) return null;

  return (
    <main>
      {contextHolder}
      <Breadcrumb
        title="Thanh toán"
        items={[{ label: "Trang chủ", href: "/" }, { label: "Khóa học", href: "/courses" }, { label: "Thanh toán", active: true }]}
      />

      <div className="container mx-auto px-4 py-10 max-w-5xl">
        <div className="md:flex gap-8">
          {/* Left: Order summary */}
          <div className="md:w-7/12 mb-6 md:mb-0">
            <div className="bg-white rounded-xl border border-gray-100 p-6 mb-4 shadow-sm">
              <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                <ShoppingCartOutlined className="text-indigo-600" />
                Đơn hàng của bạn
              </h2>

              {/* Course item */}
              <div className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                <img
                  src={course.thumbnail || "/placeholder-course.jpg"}
                  alt={course.title}
                  className="w-24 h-16 object-cover rounded-lg shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-800 line-clamp-2">{course.title}</div>
                  <div className="text-xs text-gray-500 mt-1">{course.instructorName}</div>
                </div>
                <div className="text-indigo-600 font-bold shrink-0">
                  {displayPrice === 0 ? "Miễn phí" : displayPrice.toLocaleString("vi-VN") + "đ"}
                </div>
              </div>

              {/* Coupon */}
              <div className="mt-5">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-1 mb-2">
                  <TagOutlined />
                  Mã giảm giá
                </label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Nhập mã giảm giá..."
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    disabled={couponApplied}
                    onPressEnter={handleApplyCoupon}
                    prefix={<GiftOutlined className="text-gray-300" />}
                  />
                  <Button
                    onClick={handleApplyCoupon}
                    disabled={couponApplied || !couponCode.trim()}
                    type={couponApplied ? "default" : "dashed"}
                  >
                    {couponApplied ? "Đã áp dụng" : "Áp dụng"}
                  </Button>
                </div>
                {couponApplied && (
                  <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                    <CheckCircleOutlined /> Giảm {discount.toLocaleString("vi-VN")}đ
                  </p>
                )}
              </div>
            </div>

            {/* Security note */}
            <div className="flex items-center gap-2 text-xs text-gray-400 px-2">
              <SafetyOutlined className="text-green-500" />
              Thanh toán an toàn qua PayOS. Thông tin của bạn được bảo mật tuyệt đối.
            </div>
          </div>

          {/* Right: Price summary */}
          <div className="md:w-5/12">
            <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm sticky top-24">
              <h3 className="font-bold text-lg mb-5">Tổng cộng</h3>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Giá khóa học</span>
                  <span>{displayPrice === 0 ? "Miễn phí" : displayPrice.toLocaleString("vi-VN") + "đ"}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Giảm giá</span>
                    <span>-{discount.toLocaleString("vi-VN")}đ</span>
                  </div>
                )}
                <div className="border-t border-dashed pt-3 flex justify-between font-bold text-lg">
                  <span>Thành tiền</span>
                  <span className="text-indigo-600">
                    {finalPrice === 0 ? "Miễn phí" : finalPrice.toLocaleString("vi-VN") + "đ"}
                  </span>
                </div>
              </div>

              <Button
                type="primary"
                size="large"
                block
                loading={placing}
                onClick={handleCheckout}
                className="h-12 font-bold text-base"
              >
                {finalPrice === 0 ? (
                  <span className="flex items-center gap-2 justify-center"><CheckCircleOutlined />Đăng ký ngay</span>
                ) : (
                  `Thanh toán ${finalPrice.toLocaleString("vi-VN")}đ`
                )}
              </Button>

              <div className="mt-4 text-center">
                <p className="text-xs text-gray-400">Bạn sẽ được truy cập trọn đời sau khi thanh toán</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

const Page = () => (
  <Suspense fallback={<div className="flex justify-center py-20"><Spin size="large" /></div>}>
    <CheckoutContent />
  </Suspense>
);

export default Page;
