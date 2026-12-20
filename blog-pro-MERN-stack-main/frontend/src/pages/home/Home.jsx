import Button from "../../components/Header/Button/button";
import { Link } from "react-router-dom";
import "./Home.css";
import ArticleCard from "../../components/ArticleCard/ArticleCard";
const Home = () => {
  return (
    <section className="home">
      <div className="home-hero-header">
        <div className="home-hero-text">
          <p>THE CREATIVE BLOG</p>
          <h1 className="home-hero-heading">
            Ideas
            <br />
            Stories
            <br />
            Perspectives
          </h1>
          <img src="/images/hero/line.svg" alt="" className="home-hero-line" />
          <p className="home-hero-paragraph">
            A space for curious minds to read, write, and share ideas about
            life, technology, creativity, and everything in between.
          </p>
          <div className="home-hero-buttons">
            <Button to="/explore" text="Explore Articles →" variant="primary" />
            <Button to="/signup" text="Join MARGINALIA" variant="outline" />
          </div>
        </div>
        <div className="home-hero-image">
          <img
            src="/images/hero/hero-home.png"
            alt="Hero"
            className="home-hero-img"
          />
        </div>
      </div>
      <section className="trending-section">

    <div className="trending-header">
        <h2>Trending Articles</h2>

        <Link to="/explore" className="view-all">
            View All →
        </Link>
    </div>
    <div className="trending-grid">
<ArticleCard
    title="The Art of Slow Travel"
    category="Travel"
        categoryColor="category-travel"
    author="Lina Haddad"
    readTime="8"
    image="/images/articles/article-1.png"
  imageauther="/images/avatars/avatar-1.png"
/>

<ArticleCard
    title="Small Habits for a Happier Mind"
    category="Lifestyle"
       categoryColor="category-lifestyle"
    author="Omar Ali"
    readTime="6"
    image="/images/articles/article-2.png"
      imageauther="/images/avatars/avatar-2.png"
/>

<ArticleCard
    title="A Weekend in Cinque Terre"
    category="Culture"
    categoryColor="category-culture"
    author="Sara Nabil"
    readTime="9"
    image="/images/articles/article-3.png"
      imageauther="/images/avatars/avatar-3.png"
/>
    </div>

</section>
    </section>
    
  );
};

export default Home;
