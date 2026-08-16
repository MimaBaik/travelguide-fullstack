import { FaMapMarkerAlt, FaTag } from "react-icons/fa";
import "./FoodCard.css";

const FoodCard = ({ food, detailed = false }) => {
  const { name, location, image, category, price, description } = food;

  return (
    <div className={`card food-card ${detailed ? "food-card-detailed" : ""}`}>
      <div className="food-card-image">
        <img src={image} alt={name} loading="lazy" />
        {detailed && category && <span className="badge food-card-badge">{category}</span>}
      </div>
      <div className="food-card-body">
        <h3 className="food-card-name">{name}</h3>
        <p className="food-card-location">
          <FaMapMarkerAlt /> {location}
        </p>
        {detailed && description && <p className="food-card-desc">{description}</p>}
        {detailed && price && (
          <p className="food-card-price">
            <FaTag /> {price}
          </p>
        )}
      </div>
    </div>
  );
};

export default FoodCard;
