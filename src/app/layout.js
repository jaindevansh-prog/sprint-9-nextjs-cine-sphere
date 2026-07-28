import "./globals.css";

export const metadata = {
  title: "CineSphere",
  description: "Movie Discovery App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}