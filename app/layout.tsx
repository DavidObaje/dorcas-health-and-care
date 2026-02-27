import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Dorcas Health and Care",
  description: "Professional care services website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <div className="pt-20"> {/* Push content below navbar */}
          {children}
        </div>
      </body>
    </html>
  );
}
