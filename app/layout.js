import "./globals.css";

export const metadata = {
  title: "Gen AI Code Review & Optimizer",
  description: "AI powered code review using HuggingFace"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
