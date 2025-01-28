import React, { useState } from "react";
import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";
import Addproduct from "./Addproduct";

function Home({ ping, setping }) {
  const [category, setcategory] = useState("all");
  const products = useSelector((state) => state.product.productList);
  console.log(products);
  return (
    <div>
      {/* caroussel */}
      <div
        id="carouselExampleAutoplaying"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="//greenbee-1.myshopify.com/cdn/shop/files/s-1_1920x.jpg?v=1613554779"
              className="d-block w-100"
              alt="..."
            />
          </div>
          <div className="carousel-item">
            <img
              src="//greenbee-1.myshopify.com/cdn/shop/files/s-3_1920x.jpg?v=1613554779"
              className="d-block w-100"
              alt="..."
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://greenbee-1.myshopify.com/cdn/shop/files/s-2_1920x.jpg?v=1613554779"
              className="d-block w-100"
              alt="..."
            />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleAutoplaying"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleAutoplaying"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>
      {/* services */}
      <div className="services">
        <img
          src="//greenbee-1.myshopify.com/cdn/shop/files/img-1_1920x1920.jpg?v=1613554787"
          className="service-img"
        />
        <img
          src="//greenbee-1.myshopify.com/cdn/shop/files/img-2_1920x1920.jpg?v=1613554787"
          className="service-img"
        />
        <img
          src="//greenbee-1.myshopify.com/cdn/shop/files/img-3_1920x1920.jpg?v=1613554787"
          className="service-img"
        />
      </div>
      {/* products */}
      <div
        style={{
          background:
            "url(//greenbee-1.myshopify.com/cdn/shop/files/deal_300x.png?v=1613554805) no-repeat top center",
        }}
        className="productsec"
      >
        <div className="info">
          <h1>Discover Our Products</h1>
          <p>
            At vero eos et accusamus et iusto odio dignissimos ducimus qui
            blanditiis praesentium.
          </p>
        </div>
        <div className="category-items">
          <button onClick={() => setcategory("all")} className="allproducts">
            <img src="//greenbee-1.myshopify.com/cdn/shop/files/icon-7_150x.png?v=1613554924" />
            <p>All products</p>
          </button>
          <button
            onClick={() => setcategory("vegetable")}
            className="vegetables"
          >
            <img src="//greenbee-1.myshopify.com/cdn/shop/files/icon-8_150x.png?v=1613554924" />
            <p>Vegetables</p>
          </button>
          <button onClick={() => setcategory("fruit")} className="fruits">
            <img src="//greenbee-1.myshopify.com/cdn/shop/files/icon-9_150x.png?v=1613554924" />
            <p>Fruits</p>
          </button>
          <button onClick={() => setcategory("juice")} className="juices">
            <img src="//greenbee-1.myshopify.com/cdn/shop/files/icon-11_150x.png?v=1613554924" />
            <p>Juices</p>
          </button>
        </div>
        <Addproduct ping={ping} setping={setping} />
      </div>
      {/* product list */}
      <div className="productlist">
        {category == "all"
          ? products.map((el) => <ProductCard product={el} ping={ping} setping={setping}/>)
          : products
              ?.filter((el) => el.category == category)
              .map((el) => (
                <ProductCard product={el} ping={ping} setping={setping} />
              ))}
      </div>
    </div>
  );
}

export default Home;
