"use client";
import "./book.css";
import { useState } from "react";

export default function BookPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");

  // === Handle Submit WhatsApp ===
  const handleSubmit = (e) => {
    e.preventDefault();

    // Nomor WhatsApp tujuan (tanpa tanda +)
    const adminNumber = "6281915010690"; 

    // Pesan otomatis
    const message = `Halo Bunihayu Forest! %0A
Saya ingin melakukan booking:%0A
- Nama: ${name}%0A
- Nomor HP: ${phone}%0A
- Check-in: ${checkIn}%0A
- Check-out: ${checkOut}%0A
- Jumlah tamu: ${guests}%0A
Mohon konfirmasinya, terima kasih banyak yaaa!😊`;

    // Buka WhatsApp dengan pesan
    const whatsappURL = `https://wa.me/${adminNumber}?text=${message}`;
    window.open(whatsappURL, "_blank");
  };

  // === Navbar ===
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
        <a href="/book" className="book-btn">
          Book Now
        </a>
      </div>
    </header>
  );

  return (
    <>
      <Navbar />
      <section className="book-container">
        <div className="book-card">
          <h1 className="book-title">Book Your Glamping Experience</h1>
          <p className="book-desc">
            Escape the city and enjoy a cozy night under the stars. <br />
            Fill out your booking details below.
          </p>

          <form onSubmit={handleSubmit} className="booking-form">
            {/* Nama & Nomor Telepon */}
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  placeholder="Enter your phone"
                />
              </div>
            </div>

            {/* Check-in & Check-out */}
            <div className="form-row">
              <div className="form-group">
                <label>Check-in Date</label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Check-out Date</label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Jumlah tamu */}
            <div className="form-group">
              <label>Number of Guests</label>
              <input
                type="number"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                required
                min="1"
                placeholder="1 or more"
              />
            </div>

            <button type="submit" className="book-btn">
              Book Now via WhatsApp
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
