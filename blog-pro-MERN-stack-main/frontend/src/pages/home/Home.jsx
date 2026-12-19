import Button from "../../components/Header/Button/button";
import "./Home.css";
const Home = () => {
  return (
   <section className="home">
    <div className="home-hero-header">
       <div className="home-hero-text">
        <p>THE CREATIVE BLOG</p>
        <h1 className="home-hero-heading">Ideas Stories Prespectives</h1>
        <img src="/images/hero/line.svg" alt="" className="home-hero-line" />
        <p className="home-hero-paragraph">
A space for curious minds to read, write, and share ideas about life, technology, creativity, and everything in between.</p>
<Button text="Explore" variant="primary" />
<Button text="Join MARGINALIA" variant="outline" />

      </div>
      <div className="home-hero-image">
        <img src="/images/hero/hero-home.png" alt="Hero" className="home-hero-img" />
    </div>
  </div>
    </section>
  );
};

export default Home;
