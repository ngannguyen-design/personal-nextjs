import "./globals.css";

export const metadata = {
  title: "Trang web cá nhân",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
