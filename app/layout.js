import "./globals.css";

export const metadata = {
  title: "Harshit Kumar Patel | Associate Product Manager & Product OS",
  description:
    "Product OS portfolio for Harshit Kumar Patel, showcasing AI product execution, case studies, PRD specifications, and product strategy."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased selection:bg-cyan-500/20 selection:text-cyan-900 dark:selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
