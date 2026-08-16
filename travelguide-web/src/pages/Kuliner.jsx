import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import FilterPills from "../components/FilterPills";
import FoodCard from "../components/FoodCard";
import foods from "../data/foods";
import "./Kuliner.css";

const Kuliner = () => {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["Semua", ...new Set(foods.map((f) => f.category))],
    []
  );

  const filteredFoods = useMemo(() => {
    return foods.filter((f) => {
      const matchesCategory = activeCategory === "Semua" || f.category === activeCategory;
      const matchesQuery =
        !query || f.name.toLowerCase().includes(query.toLowerCase()) || f.location.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <>
      <Navbar />

      <section className="kuliner-hero">
        <div className="container kuliner-hero-inner">
          <h1>Kuliner Nusantara</h1>
          <p>
            Cicipi kekayaan rasa dari berbagai daerah di Indonesia, dari makanan berat, camilan, hingga minuman khas.
          </p>
          <SearchBar
            variant="hero"
            placeholder="Cari nama makanan atau daerah..."
            onSearch={setQuery}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="kuliner-filter-row">
            <FilterPills options={categories} active={activeCategory} onChange={setActiveCategory} />
            <span className="kuliner-count">{filteredFoods.length} makanan ditemukan</span>
          </div>

          {filteredFoods.length > 0 ? (
            <div className="grid-4 kuliner-grid">
              {filteredFoods.map((f) => (
                <FoodCard key={f.id} food={f} detailed />
              ))}
            </div>
          ) : (
            <div className="kuliner-empty">
              <p>Tidak ada makanan yang cocok dengan pencarianmu.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Kuliner;
