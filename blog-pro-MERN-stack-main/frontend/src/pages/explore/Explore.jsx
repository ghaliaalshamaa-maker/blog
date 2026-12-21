
import "./Explore.css";
import ArticleCard from "../../components/ArticleCard/ArticleCard";
import posts, { categories } from "../../dummyData";
import { useEffect, useState } from "react";

const Explore = () => {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredPosts = posts.filter((post) => {
        const matchesCategory =
            selectedCategory === "All" ||
            post.category === selectedCategory;

        const matchesSearch =
            post.title.toLowerCase().includes(search.toLowerCase());

        return matchesCategory && matchesSearch;
    });
useEffect(()=>{
window.scrollTo(0,0)
},[]);
    return (
        <section className="Explore-page">

            <div className="explore-hero-header">
                <h4>EXPLORE</h4>
                <div className="title">
                    <h1>Discover<br />New Ideas</h1>
                    <img src="/images/shapes/yello.png" alt="" />
                </div>
                <p>
                    Browse articles, find new perspectives,
                    and read what inspires you.
                </p>
            </div>

            <div className="explore-search">
                <div className="search-input">
                    <i className="bi bi-search"></i>
                    <input
                        type="text"
                        placeholder="Search for articles, topics, or writers..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <button className="search-btn">
                    Search
                </button>
            </div>

            <div className="category-filters">
                {categories.map((category) => (
                    <button
                        key={category}
                        className={`category-btn ${
                            selectedCategory === category ? "active" : ""
                        }`}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <section className="post-page">
                {filteredPosts.length > 0 ? (
                    filteredPosts.map((post) => (
                        <ArticleCard
                            key={post.id}
                            {...post}
                        />
                    ))
                ) : (
                    <p>No articles found.</p>
                )}
            </section>

        </section>
    );
};

export default Explore;

