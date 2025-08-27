import React from "react";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Articles from "./components/articles/Articles";
import Users from "./components/users/Users";
import Products from "./components/products/Products";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Users />
        <Products />
        <Articles />
      </main>
      <Footer />
    </>
  );
};

export default App;
