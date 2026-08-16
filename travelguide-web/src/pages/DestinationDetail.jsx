import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaRegBookmark,
  FaTag,
  FaClock,
  FaTicketAlt,
  FaThumbsUp,
  FaExternalLinkAlt,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Rating from "../components/Rating";
import FacilityCard from "../components/FacilityCard";
import DestinationCard from "../components/DestinationCard";
import ArticleCard from "../components/ArticleCard";
import destinations from "../data/destinations";
import { relatedArticles } from "../data/articles";
import "./DestinationDetail.css";

const TABS = ["Ringkasan", "Informasi", "Lokasi", "Galeri", "Ulasan"];

const DestinationDetail = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("Ringkasan");
  const [saved, setSaved] = useState(false);

  const destination = destinations.find((d) => d.id === Number(id)) || destinations[0];
  const similar = destinations.filter((d) => d.id !== destination.id).slice(0, 4);

  const infoCards = [
    { icon: FaTag, label: destination.category },
    { icon: FaClock, label: destination.hours },
    { icon: FaTicketAlt, label: `Tiket ${destination.ticket}` },
    { icon: FaThumbsUp, label: `Terbaik untuk ${destination.bestFor}` },
  ];

  return (
    <>
      <Navbar />

      <div className="container detail-breadcrumb">
        <Link to="/">Beranda</Link> / <Link to="/#destinasi">Destinasi</Link> / {destination.name}
      </div>

      <section className="detail-hero container">
        <div className="detail-hero-main">
          <img src={destination.image} alt={destination.name} />
        </div>
        <div className="detail-hero-side">
          {destination.gallery.slice(0, 4).map((img, i) => (
            <div className="detail-hero-thumb" key={i}>
              <img src={img} alt={`${destination.name} ${i + 1}`} />
              {i === 3 && <span className="detail-hero-more">Lihat Semua Foto</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="container detail-info-bar">
        <div>
          <h1 className="detail-title">{destination.name}</h1>
          <p className="detail-location">
            <FaMapMarkerAlt /> {destination.location}
          </p>
          <Rating value={destination.rating} reviews={destination.reviews} size="lg" />
        </div>
        <button
          type="button"
          className={`btn btn-outline detail-save-btn ${saved ? "is-saved" : ""}`}
          onClick={() => setSaved((s) => !s)}
        >
          <FaRegBookmark /> {saved ? "Tersimpan" : "Simpan"}
        </button>
      </section>

      <section className="container detail-tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`detail-tab ${activeTab === tab ? "is-active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </section>

      <section className="container detail-info-cards">
        {infoCards.map((c, i) => (
          <div className="detail-info-card" key={i}>
            <span className="detail-info-icon"><c.icon /></span>
            <span>{c.label}</span>
          </div>
        ))}
      </section>

      <section className="container detail-description">
        <h2>Deskripsi</h2>
        <p>{destination.description}</p>
      </section>

      <section className="container detail-facilities">
        <h2>Fasilitas</h2>
        <div className="detail-facilities-grid">
          {destination.facilities.map((f) => (
            <FacilityCard key={f} label={f} />
          ))}
        </div>
      </section>

      <section className="container detail-location-section">
        <h2>Lokasi</h2>
        <div className="detail-location-grid">
          <div className="detail-map">
            <iframe
              title="map"
              src={`https://maps.google.com/maps?q=${destination.lat},${destination.lng}&z=13&output=embed`}
              loading="lazy"
            />
          </div>
          <div className="detail-location-card">
            <p className="detail-location-name">{destination.location}, Indonesia</p>
            <a
              className="btn btn-primary btn-block"
              href={`https://www.google.com/maps?q=${destination.lat},${destination.lng}`}
              target="_blank"
              rel="noreferrer"
            >
              Buka di Google Maps <FaExternalLinkAlt />
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Destinasi Serupa</h2>
          </div>
          <div className="grid-4">
            {similar.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Artikel Terkait</h2>
          </div>
          <div className="grid-4">
            {relatedArticles.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default DestinationDetail;
