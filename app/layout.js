import "./globals.css";

export const metadata = {
  title: "LawVision AI Demo",
  description: "AI 법률 사건 분석 서비스 데모",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
