import { FaPlay, FaMapMarkerAlt } from "react-icons/fa";
import "./VideoCard.css";

const VideoCard = ({ video, onPlay }) => {
  const { title, location, category, duration, thumbnail } = video;

  return (
    <button type="button" className="card video-card" onClick={() => onPlay(video)}>
      <div className="video-card-thumb">
        <img src={thumbnail} alt={title} loading="lazy" />
        <span className="video-card-play">
          <FaPlay />
        </span>
        <span className="video-card-duration">{duration}</span>
        <span className="badge video-card-badge">{category}</span>
      </div>
      <div className="video-card-body">
        <h3 className="video-card-title">{title}</h3>
        <p className="video-card-location">
          <FaMapMarkerAlt /> {location}
        </p>
      </div>
    </button>
  );
};

export default VideoCard;
