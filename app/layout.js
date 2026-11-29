import BodyWrapper from "@/components/common/BodyWrapper";
import "./globals.css";

export const metadata = {
  title: "Vishwas Portfolio",
  description: "Portfolio created with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head></head>
      <body>
        <BodyWrapper>{children}</BodyWrapper>
      </body>
    </html>
  );
}
