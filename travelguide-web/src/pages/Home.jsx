import { Link, useNavigate } from "react-router-dom";
import { FaUmbrellaBeach, FaUtensils, FaHotel, FaLandmark, FaMapMarkedAlt } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import CategoryIcon from "../components/CategoryIcon";
import DestinationCard from "../components/DestinationCard";
import HotelCard from "../components/HotelCard";
import FoodCard from "../components/FoodCard";
import ArticleCard from "../components/ArticleCard";
import VideoCard from "../components/VideoCard";
import destinations from "../data/destinations";
import hotels from "../data/hotels";
import foods from "../data/foods";
import articles from "../data/articles";
import videos from "../data/videos";
import "./Home.css";

const CATEGORIES = [
  { icon: FaUmbrellaBeach, label: "Wisata" },
  { icon: FaUtensils, label: "Kuliner" },
  { icon: FaHotel, label: "Penginapan" },
  { icon: FaLandmark, label: "Budaya" },
  { icon: FaMapMarkedAlt, label: "Peta" },
];

const Home = () => {
  const navigate = useNavigate();
  const popularDestinations = destinations.slice(0, 4);
  const favoriteFoods = foods.slice(0, 4);
  const featuredVideos = videos.slice(0, 4);

  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <h1>Jelajahi Keindahan Indonesia</h1>
            <p>
              Temukan destinasi wisata, kuliner, penginapan, dan budaya lokal terbaik di berbagai daerah.
            </p>
            <SearchBar variant="hero" placeholder="Cari destinasi, kota, atau kuliner..." />
          </div>
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1573790387438-4da905039392?w=900&q=80"
              alt="Laut Indonesia"
            />
          </div>
        </div>
      </section>

      <section className="section quick-category">
        <div className="container quick-category-inner">
          {CATEGORIES.map((cat) => (
            <CategoryIcon key={cat.label} icon={cat.icon} label={cat.label} />
          ))}
        </div>
      </section>

      <section className="section" id="destinasi">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Destinasi Populer</h2>
            <Link to="/#destinasi" className="section-link">Lihat Semua</Link>
          </div>
          <div className="grid-4">
            {popularDestinations.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Penginapan</h2>
            <Link to="/#destinasi" className="section-link">Lihat Semua</Link>
          </div>
          <div className="grid-4">
            {hotels.map((h) => (
              <HotelCard key={h.id} hotel={h} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="kuliner">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Makanan Favorit</h2>
            <Link to="/kuliner" className="section-link">Lihat Semua</Link>
          </div>
          <div className="grid-4">
            {favoriteFoods.map((f) => (
              <FoodCard key={f.id} food={f} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft" id="budaya">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Artikel Terbaru</h2>
            <Link to="/#budaya" className="section-link">Lihat Semua</Link>
          </div>
          <div className="grid-4">
            {articles.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="video">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Video Wisata</h2>
            <Link to="/video" className="section-link">Lihat Semua</Link>
          </div>
          <div className="grid-4">
            {featuredVideos.map((v) => (
              <VideoCard key={v.id} video={v} onPlay={() => navigate("/video")} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
