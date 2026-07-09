import request from "./request";

export const apiCreateOrder = (data: {
  courseIds: number[];
  couponCode?: string;
}) => request.post("/order/create", data);

export const apiMyOrders = () => request.get("/order/my");

export const apiApplyCoupon = (code: string, amount: number) =>
  request.get("/order/apply-coupon", { params: { code, amount } });
