"use client";
import "./room.css";
import Link from "next/link";

export default function RoomPage() {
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

      <section className="room-container">
        <div className="room-grid">
          <div className="room-card">
            <img src="glamping1.jpg" alt="Luxury Tent" />
            <h3>Luxury Tent</h3>
            <p>
              A cozy stay with a queen bed, private bathroom, and scenic forest views.
            </p>
            <p className="price">Rp 1.200.000 / night</p>
            <a href="/book" className="room-btn">Book Now</a>
          </div>

          <div className="room-card">
            <img src="glamping3.jpg" alt="Family Cabin" />
            <h3>Family Cabin</h3>
            <p>
              Spacious cabin with two bedrooms, kitchen, and a bonfire area.
            </p>
            <p className="price">Rp 1.800.000 / night</p>
            <a href="/book" className="room-btn">Book Now</a>
          </div>

          <div className="room-card">
            <img src="glamping2.jpg" alt="Eco Dome" />
            <h3>Eco Dome</h3>
            <p>
              Futuristic dome with glass ceiling for stargazing.
            </p>
            <p className="price">Rp 2.000.000 / night</p>
            <a href="/book" className="room-btn">Book Now</a>
          </div>
        </div>
      </section>
    </>
  );
}

      {/* ===== FOOTER ===== */}
      <footer>
        <div className="footer-content">
          <form className="newsletter">
            <label htmlFor="email">Subscribe to Our Newsletter</label>
            <input type="email" id="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>

          <div className="social-links">
            <a
              href="https://www.instagram.com/bunihayu.forest/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://youtu.be/e5zIXf1thbw?si=ZBhzeVvoLh8D1J8i"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube
            </a>
          </div>
        </div>
        <p className="footer-note">© 2025 Bunihayu Forest Glamping. All rights reserved.</p>
      </footer>
