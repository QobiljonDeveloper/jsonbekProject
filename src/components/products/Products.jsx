import axios from "axios";
import React, { useEffect, useState } from "react";
import "./Products.scss";

const Products = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://jsonbek.uz/api/products")
      .then((res) => setData(res.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="products" className="products">
      <div className="container">
        {error && <div style={{ color: "red" }}>{error?.message}</div>}
        {loading && <div>Loading .....</div>}
        <h1 className="title">Products</h1>

        <div className="products-wrapper">
          {data?.map((item) => (
            <div className="products-card" key={item.id}>
              <img
                src={item.image}
                alt={item.title}
                className="products-card__img"
              />
              <h2 className="products-card__title">{item.title}</h2>
              <p className="products-card__desc">{item.description}</p>
              <ul className="products-card__info">
                <li> Narxi: {item.price} so'm</li>
                <li>Reyting: {item.rate}/10</li>
                <li> Kelib chiqishi: {item.origin}</li>
                <li>{item.available ? "✅ Mavjud" : "❌ Mavjud emas"}</li>
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
