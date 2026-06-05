import "./globals.css";

export const metadata = {
  title: "泡泡爪爪高端宠物洗护店",
  description: "泡泡爪爪高端宠物洗护店，提供犬猫洗护、精修造型和皮毛护理服务。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
