"use client";
import "./contact.css";

export default function ContactPage() {
  return (
    <section className="contact-section">
      <h1>Hubungi Kami</h1>
      <p>Silakan hubungi kami melalui kontak berikut</p>

      <div className="contact-container">
        <div className="contact-card">
          <h3>📍 Alamat Kantor (Head Office)</h3>
          <p>Jl. Cikutra Baru Raya No.28, Bandung</p>
        </div>

        <div className="contact-card">
          <h3>✉️ Email</h3>
          <p><a href="mailto:info@bunihayu.com">RM.bunihayuforest@temp.co.id</a></p>
        </div>

        <div className="contact-card">
          <h3>📞 Call Center</h3>
          <p><strong>+62 857-2929-6893 (whatsapp)</strong></p>
        </div>
      </div>
    </section>
  );
}
