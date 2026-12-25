import Button from "../Header/Button/button";
import "./ArticleCard.css";
import posts from "../../dummyData";
const ArticleCard = (props) => {
    return (
        <article className="article-card">

            <div className="article-image">
                <img src={props.image} alt={props.title} />
              <span className={`article-category ${props.categoryColor}`}>
    {props.category}
</span>
            </div>

            <div className="article-content">

                <h3>{props.title}</h3>

                <div className="article-author">
                 <img src={props.imageauther} />
                    <span>{props.author}</span>
                    <span>·</span>
                    <span>{props.readTime} min read</span>
                </div>
<Button
    to={`/postdeatils/${props.id}`}
    variant="header-outline"
    className="read-more-btn"
>
    Read more
</Button>
            </div>

        </article>
    );
};

export default ArticleCard;
