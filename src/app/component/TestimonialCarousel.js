"use client";
import { useState, useEffect } from "react";
import React from "react";
import "./testimonial-carousel.css"; 

const testimonials = [
  {
    name: "Taylor Swift",
    quote:
      "Staying at Bunihayu was an unforgettable experience. The villas are beautifully designed, and the surroundings are peaceful and serene.",
  },
  {
    name: "Sabrina Carpenter",
    quote:
      "I loved the tranquility and natural atmosphere. Perfect for a weekend escape from the city!",
  },
  {
    name: "Harry Styles",
    quote:
      "The glamping experience exceeded my expectations. Everything was clean, cozy, and surrounded by nature.",
  },
  {
    name: "Olivia Rodrigo",
    quote:
      "The staff were friendly and accommodating, and the scenery was breathtaking. Highly recommend Bunihayu Forest!",
  },
  {
    name: "Shawn Mendes",
    quote:
      "A perfect blend of comfort and adventure. I’ll definitely come back again!",
  },
];

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () =>
    setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));

  return (
    <section className="testimonial-section">
      <h2 className="testimonial-title">What Our Guests Say</h2>

      <div className="testimonial-wrap">
        <button className="nav-btn left" aria-label="Previous" onClick={prev}>
          ‹
        </button>

        <div className="testimonial-card">
          <p className="quote">“{testimonials[index].quote}”</p>
          <p className="author">- {testimonials[index].name}</p>
        </div>

        <button className="nav-btn right" aria-label="Next" onClick={next}>
          ›
        </button>
      </div>

      <div className="dots">
        {testimonials.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
