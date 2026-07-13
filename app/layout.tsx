import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import AOSInit from "./components/aos";
import AntMotionLayout from "./AntMotionLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EDU5S - Nền tảng học trực tuyến",
  description:
    "EDU5S - Học mọi thứ, mọi lúc, mọi nơi với hàng trăm khóa học chất lượng cao từ các giảng viên hàng đầu.",
  icons: "/Edu-5s.jpg"
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body style={inter.style}>
        <AntdRegistry>
          <ConfigProvider
            theme={{
              token: {
                fontFamily: inter.style.fontFamily,
                fontSize: 16,
                colorPrimary: "#6366f1",
              },
              components: {
                Input: { fontSizeLG: 16 },
                Select: { fontSizeLG: 16 },
                Button: { fontSizeLG: 16 },
              },
            }}
          >
            <AOSInit />
            <AntMotionLayout>
              {children}
            </AntMotionLayout>
            {/* {children} */}

          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
