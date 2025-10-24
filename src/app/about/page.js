"use client";
import "./about.css";
import Link from "next/link";

export default function AboutPage() {
  // Navbar langsung didefinisikan di sini agar tidak error
  const Navbar = () => (
    <header className="navbar-centered">
      <div className="navbar-inner">
        <div className="logo">BUNIHAYU Forest</div>
        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/room">Room</a>
          <a href="/gallery">Gallery</a>
          <a href="/contact">Contact</a>
        </nav>
        <a href="/book" className="book-btn">Book Now</a>
      </div>
    </header>
  );

  return (
    <>
      <Navbar />
      <main style={{ padding: "2rem", textAlign: "center" }}>
        <h1>About Us</h1>
        <p style={{ maxWidth: "700px", margin: "1rem auto", lineHeight: "1.8" }}>
          Selamat datang di <b>BUNIHAYU Forest</b> — destinasi wisata alam yang
          menawarkan pengalaman <i>glamping</i> di tengah hutan pinus dengan
          suasana sejuk, tenang, dan menyegarkan. Kami menghadirkan konsep
          <b> glamping berkelanjutan</b> yang memadukan kenyamanan modern dengan
          keindahan alam, sehingga setiap tamu dapat menikmati keindahan alam
          tanpa mengorbankan kenyamanan.
        </p>
        <p style={{ maxWidth: "700px", margin: "1rem auto", lineHeight: "1.8" }}>
          Di sini, Anda bisa beristirahat di tengah pepohonan rindang, menikmati
          udara segar pegunungan, dan merasakan ketenangan alam yang sulit
          ditemukan di kota besar. Kami juga berkomitmen pada prinsip
          keberlanjutan dengan mengutamakan penggunaan sumber daya ramah
          lingkungan.
        </p>
        <p style={{ fontWeight: "bold", marginTop: "2rem" }}>
          “Experience the Forest, Embrace the Serenity.”
        </p>
      </main>
    </>
  );
}