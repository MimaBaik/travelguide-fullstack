import { useState } from "react";
import { Link } from "react-router-dom";
import { FaMapMarkedAlt, FaInstagram, FaFacebookF, FaYoutube, FaPaperPlane } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSent(true);
      setEmail("");
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <Link to="/" className="footer-logo">
            <FaMapMarkedAlt /> TravelGuide
          </Link>
          <p className="footer-desc">
            Platform panduan wisata Indonesia untuk menemukan destinasi, kuliner, penginapan, dan budaya lokal.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigasi</h4>
          <ul>
            <li><Link to="/">Beranda</Link></li>
            <li><Link to="/#destinasi">Destinasi</Link></li>
            <li><Link to="/#kuliner">Kuliner</Link></li>
            <li><Link to="/#budaya">Budaya</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Bantuan</h4>
          <ul>
            <li><a href="#">Tentang Kami</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Kebijakan Privasi</a></li>
            <li><a href="#">Syarat &amp; Ketentuan</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Newsletter</h4>
          <p className="footer-desc">Dapatkan inspirasi wisata terbaru setiap minggu.</p>
          <form className="footer-newsletter" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Masukkan email Anda"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" aria-label="Kirim">
              <FaPaperPlane />
            </button>
          </form>
          {sent && <p className="footer-newsletter-success">Terima kasih sudah berlangganan!</p>}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© 2026 TravelGuide. All rights reserved.</span>
          <div className="footer-bottom-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
