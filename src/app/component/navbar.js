"use client";
import Link from "next/link";
import "./navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">BUNIHAYU Forest</div>

      <ul className="navbar-links">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About Us</Link></li>
        <li><Link href="/room">Room</Link></li>
        <li><Link href="/gallery">Gallery</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>

      <div className="navbar-button">
        <button>Book Now</button>
      </div>
    </nav>
  );
}
