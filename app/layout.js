import "./globals.css";

export const metadata = {
  title: "周玉桂宠物洗护 | 精致洗护广告页",
  description: "周玉桂宠物洗护提供猫狗洗护、美容修剪、皮毛护理和预约服务。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
