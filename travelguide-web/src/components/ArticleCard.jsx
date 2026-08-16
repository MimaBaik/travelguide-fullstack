import "./ArticleCard.css";

const ArticleCard = ({ article }) => {
  const { title, category, date, image } = article;

  return (
    <div className="card article-card">
      <div className="article-card-image">
        <img src={image} alt={title} loading="lazy" />
        <span className="badge article-card-badge">{category}</span>
      </div>
      <div className="article-card-body">
        <h3 className="article-card-title">{title}</h3>
        <span className="article-card-date">{date}</span>
      </div>
    </div>
  );
};

export default ArticleCard;
