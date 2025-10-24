// src/app/page.js
import './globals.css';


export const metadata = {
  title: 'Bunihayu Forest Glamping',
  description: 'Experience the Forest - Book your glamping adventure now!',
  icons: { icon: '/favicon.ico' },
};

export default function Home() {
  return (
    <main>
      {/* NAVBAR */}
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

      {/* ===== HERO SECTION ===== */}
      <section
        className="hero"
        style={{
          backgroundImage: 'url("https://www.bunihayu.com/images/gallery-15.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#fff',
        }}
      >
        <div className="hero-overlay">
          <h1>Reconnect with <span>Nature</span></h1>
          <p>
            Book your unforgettable glamping experience at Bunihayu Forest 
            where tranquility meets comfort.
          </p>
          <button>Book Now</button>
        </div>
      </section>

<section className="experience-section">
  <h2>Experience the <span>Forest</span></h2>
  <div className="experience-grid">
    <div className="experience-card">
      <img src="https://www.bunihayu.com/images/image-waterfall.jpg" alt="Waterfall" />
      <h3>Waterfall</h3>
      <p>
        Curug Cinangrang, air terjun tersembunyi dengan ketinggian 20 meter, 
        menghadirkan suasana tenang dengan gemericik air alami dan udara segar pegunungan.
      </p>
    </div>
<div className="experience-card">
      <img src="https://www.bunihayu.com/images/image-hot-spring-pools.jpg" alt="Hot Spring Pools" />
      <h3>Hot Spring Pools</h3>
      <p>
        Curug Cinangrang, air terjun tersembunyi dengan ketinggian 20 meter, 
        menghadirkan suasana tenang dengan gemericik air alami dan udara segar pegunungan.
      </p>
    </div>
    
    <div className="experience-card">
      <img src="https://www.bunihayu.com/images/image-glamping.jpg" alt="Glamping" />
      <h3>Glamping</h3>
      <p>
        Nikmati sensasi berendam di kolam air panas alami di tengah hutan, 
        ditemani suara sungai yang menenangkan dan panorama alam yang memanjakan mata.
      </p>
    </div>
  </div>
</section>

      {/* ===== FACILITIES SECTION ===== */}
      <section className="facilities">
        <h2>Our Glamping Facilities</h2>
        <p>
          Enjoy modern comfort and nature-inspired experiences designed to make
          your stay unforgettable at Bunihayu Forest.
        </p>

        <div className="facility-grid">
          <div className="facility-card">
            <img src="kitchen.png" alt="Kitchen" />
            <h3>Kitchen</h3>
            <p>
              Relax in our crystal-clear mountain pool surrounded by lush forest views.
            </p>
          </div>

          <div className="facility-card">
            <img src="mosque.png" />
            <h3>Mosque</h3>
            <p>
              Gather around a warm campfire under the stars with family and friends.
            </p>
          </div>

          <div className="facility-card">
            <img src="toilet.png" alt="Toilet" />
            <h3>Toilet</h3>
            <p>
              Dine with a view — serving fresh local dishes and forest-inspired drinks.
            </p>
          </div>

          <div className="facility-card">
            <img src="bbq.png" alt="BBQ-Package" />
            <h3>BBQ Package</h3>
            <p>
              Start your morning with peaceful yoga surrounded by the sounds of nature.
            </p>
          </div>
        </div>
      </section>

      {/* ===== ACCOMMODATION OPTIONS ===== */}
      <section className="accommodation">
        <h2>Where Would You Like to Stay?</h2>
        <div className="accommodation-options">
          <div className="option">
            <h3>Villa Bunihayu</h3>
            <p>Modern minimalist villas with stunning panoramic forest views.</p>
          </div>
          <div className="option">
            <h3>Nature Camp</h3>
            <p>Comfortable glamping tents with the authentic sound of the forest.</p>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}

      
      <section className="testimonials">
        <h2>What Our Guests Say</h2>
        <div className="testimonial-list">
          <div className="testimonial">
            <p>
              “Staying at Bunihayu was an unforgettable experience. The villas are
              beautifully designed, and the surroundings are peaceful and serene.”
            </p>
            <cite>- Taylor Swift</cite>
          </div>

          <div className="testimonial">
            <p>
              “I loved the tranquility and natural atmosphere. Perfect for a weekend
              escape from the city!”
            </p>
            <cite>- Sabrina Carpenter</cite>
          </div>
        </div>
      </section>

      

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
    </main>
  );
}
