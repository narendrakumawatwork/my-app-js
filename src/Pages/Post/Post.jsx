import { useEffect, useState } from "react";
import { getPosts } from "../../data/Service";
import { Link } from "react-router-dom";
import "./Post.css";

const Post = () => {
  const [posts, setPost] = useState([]);

  useEffect(() => {
    getPosts().then(setPost);
  }, []);

  return (
    <div className="page-wrapper local-post-page">
      <div className="container">
        <div className="section-header">
          <h1>Latest Articles</h1>
          <p>Read our thoughts on design, art, and technology.</p>
        </div>
        <div className="post-grid">
          {posts.map((p) => (
            <div className="post-card" key={p.id}>
              <h2 className="post-title">{p.title}</h2>
              <p className="post-excerpt">{p.body.substring(0, 100)}...</p>
              <Link to={`/post-detail?id=${p.id}`} className="read-more-link">
                Read Article &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Post;
