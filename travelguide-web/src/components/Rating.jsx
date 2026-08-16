import { FaStar } from "react-icons/fa";
import "./Rating.css";

const Rating = ({ value, reviews, size = "md" }) => {
  return (
    <div className={`rating rating-${size}`}>
      <FaStar className="rating-star" />
      <span className="rating-value">{value}</span>
      {reviews != null && <span className="rating-reviews">({reviews} ulasan)</span>}
    </div>
  );
};

export default Rating;
