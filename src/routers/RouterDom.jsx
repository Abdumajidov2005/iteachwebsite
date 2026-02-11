import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Home from "../pages/Home/Home";
import Courses from "../pages/Courses/Courses";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import Teachers from "../pages/Teachers/Teachers";
import Blog from "../pages/Blog/Blog";
import Admission from "../pages/Admission/Admission";

function RouterDom() {
  return (
    <>
      <BrowserRouter>
        <div className="app">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/teachers" element={<Teachers />} />
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admission" element={<Admission />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </>
  );
}

export default RouterDom;
