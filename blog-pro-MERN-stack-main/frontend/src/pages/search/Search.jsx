import ArticleCard from "../../components/ArticleCard/ArticleCard";
import { useEffect, useState } from "react";
import posts from "../../dummyData";
import "./search.css"
const Search = () => 
{  const [search, setSearch] = useState("");
     const filteredPosts = posts.filter((post) => {
        const matchesSearch =
            post.title.toLowerCase().includes(search.toLowerCase());

        return matchesSearch;
    });
    useEffect(()=>{
    window.scrollTo(0,0)
    },[]);
    return(
        <>
               <div className="search">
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
        </>
    );
};

export default Search;
