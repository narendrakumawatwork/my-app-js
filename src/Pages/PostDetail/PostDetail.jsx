import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { getPosts } from "../../data/Service";
import "./PostDetail.css";

const PostDetail = () => {
  const [searchParams] = useSearchParams();
  const postId = searchParams.get("id");
  console.log(postId);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts().then((posts) => {
      const selected = posts.find((p) => p.id === parseInt(postId));
      setPost(selected);
      setLoading(false);
    });
  }, [postId]);

  if (loading) {
    return <div className="container loading-state">Loading article...</div>;
  }

  return (
    <div className="page-wrapper post-detail-page">
      <div className="container">
        <Link to="/post" className="back-link">
          &larr; Back to Articles
        </Link>

        {post ? (
          <article className="article-content">
            <header className="article-header">
              <h1 className="article-title">{post.title}</h1>
              <div className="article-meta">
                <span>
                  By <strong>Unknown Author</strong>
                </span>
                <span>&bull;</span>
                <span>October 24, 2023</span>
              </div>
            </header>
            <div className="article-body">
              <p className="lead-paragraph">{post.body}</p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum.
              </p>
            </div>
          </article>
        ) : (
          <div className="error-state">
            <h2>Post not found</h2>
            <Link to="/post" className="btn-primary">
              Return to Blog
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostDetail;
