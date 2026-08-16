import { useMemo, useState } from "react";
import { FaTimes } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import FilterPills from "../components/FilterPills";
import VideoCard from "../components/VideoCard";
import videos from "../data/videos";
import "./Video.css";

const Video = () => {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [query, setQuery] = useState("");
  const [activeVideo, setActiveVideo] = useState(null);

  const categories = useMemo(
    () => ["Semua", ...new Set(videos.map((v) => v.category))],
    []
  );

  const filteredVideos = useMemo(() => {
    return videos.filter((v) => {
      const matchesCategory = activeCategory === "Semua" || v.category === activeCategory;
      const matchesQuery =
        !query ||
        v.title.toLowerCase().includes(query.toLowerCase()) ||
        v.location.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <>
      <Navbar />

      <section className="video-hero">
        <div className="container video-hero-inner">
          <h1>Video Wisata Indonesia</h1>
          <p>
            Nikmati keindahan Indonesia lewat video, dari alam, budaya, hingga kuliner khas berbagai daerah.
          </p>
          <SearchBar
            variant="hero"
            placeholder="Cari video destinasi..."
            onSearch={setQuery}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="video-filter-row">
            <FilterPills options={categories} active={activeCategory} onChange={setActiveCategory} />
            <span className="video-count">{filteredVideos.length} video ditemukan</span>
          </div>

          {filteredVideos.length > 0 ? (
            <div className="grid-3 video-grid">
              {filteredVideos.map((v) => (
                <VideoCard key={v.id} video={v} onPlay={setActiveVideo} />
              ))}
            </div>
          ) : (
            <div className="video-empty">
              <p>Tidak ada video yang cocok dengan pencarianmu.</p>
            </div>
          )}
        </div>
      </section>

      {activeVideo && (
        <div className="video-modal" onClick={() => setActiveVideo(null)}>
          <div className="video-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="video-modal-close"
              onClick={() => setActiveVideo(null)}
              aria-label="Tutup"
            >
              <FaTimes />
            </button>
            <div className="video-modal-player">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="video-modal-info">
              <h3>{activeVideo.title}</h3>
              <p>{activeVideo.location}</p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Video;
