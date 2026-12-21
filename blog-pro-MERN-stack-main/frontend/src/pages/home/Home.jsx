import Button from "../../components/Header/Button/button";
import { Link } from "react-router-dom";
import "./Home.css";
import posts from "../../dummyData";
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
    {posts.slice(0,3).map((post) => (
        <ArticleCard
            key={post.id}
            {...post}
        />
    ))}
    </div>

</section>
    </section>
    
  );
};

export default Home;
