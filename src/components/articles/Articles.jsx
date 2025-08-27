import React, { useEffect, useState } from "react";
import "./Articles.scss";
import axios from "axios";
const Articles = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://dummyjson.com/posts")
      .then((res) => setData(res.data.posts))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="articles" className="articles">
      <div className="container">
        <h2 className="title">Articles</h2>
        <div className="articles-wrapper">
          {error && <div style={{ color: "red" }}>{error?.message}</div>}
          {loading && <div>Loading .....</div>}
          {data?.map((item) => (
            <div className="articles-card" key={item.id}>
              <div className="article-body">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>

              <div className="tags">
                {item.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Articles;
