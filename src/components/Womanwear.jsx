import React, { useEffect, useState } from "react";
import { getProducts } from "../data/products";
import { Link } from "react-router-dom";
import '../styles/Womanwear.css'

export default function Womanwear() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    Promise.resolve({ data: getProducts("women") })
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <section className="mens-section">
      <div className="container-fluid">

        <h2 className="mens-title">
          Woman's Activewear
        </h2>

        <div className="mens-grid">

          {products.map((item) => (
            <Link
              key={item.id}
              to={`/${item.category}`}
              className="mens-card"
            >

              <div className="category-tag">
                {item.category.replace("_", " ")}
              </div>

              <img
                src={item.img}
                alt={item.category}
              />

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}