import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Bunihayu Forest",
  description: "Website resmi Bunihayu Forest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* NAVBAR */}
        <nav className="navbar">
          <div className="navbar-logo">BUNIHAYU Forest</div>
          <ul className="navbar-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/room">Room</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
          <button className="book-btn">Book Now</button>
        </nav>

        {/* Halaman yang sedang dibuka */}
        {children}
      </body>
    </html>
  );
}
