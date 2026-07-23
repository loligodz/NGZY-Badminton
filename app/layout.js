import "./globals.css";

export const metadata = {
  title: "NGZY Badminton | Attitude",
  description:
    "NGZY Badminton — recreational and competitive badminton training for kids, teens, and adults.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body
        className="min-h-full flex flex-col antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
