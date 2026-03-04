import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';

import image1 from '../assets/images/c1.avif';





function Home() {
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'green'}}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
      BLOOMBOX
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white">Plants</Link>
              </li>


              <li className="nav-item mx-1">
                              <Link to="/service" className="nav-link text-white">Services</Link>
                            </li>
              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">Info</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Get in touch</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      

      
      
          

    
<br></br>
     
<section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${image1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '90vh',
        }}
      >
        <div className="container">
          <h1 style={{ fontSize: "3rem", fontFamily: "'Palatino Linotype', serif" }}>Create Your Dream Garden Space</h1>
        <p style={{ fontSize: "1.3rem", margin: "20px 0" }}>Premium Plants • Outdoor Furniture • Garden Decor</p>
          <Link to="Products" className="btn btn-primary btn-lg mt-3">EXPLORE COLLECTIONS</Link>
        </div>
      </section>
  






    <div className="home">

      

      {/* Categories */}
      <section className="categories">
        <h2>Shop By Category</h2>
        <div className="category-grid">
          <div className="category-card">🌱 Indoor Plants</div>
          <div className="category-card">🌳 Outdoor Plants</div>
          <div className="category-card">🪴 Pots & Planters</div>
          <div className="category-card">🛠 Garden Tools</div>
          <div className="category-card">🪑 Outdoor Furniture</div>
          <div className="category-card">💡 Outdoor Lights</div>
        </div>
      </section>

      
     

      

    <div className="home">

      
      {/* Garden of the Month */}
      <section className="wave-section">
        <h2>🌼 Garden of the Month</h2>
        <div className="glass-card">
          <h3>Balcony Garden Setup - March Special</h3>
          <p>Space-saving plants, hanging pots & cozy outdoor seating.</p>
        </div>
      </section>

      {/* Seasonal Guide */}
      <section className="season-section">
        <h2>🌞 Seasonal Plant Guide</h2>
        <div className="season-grid">
          <div className="season-card">🌸 Summer Plants</div>
          <div className="season-card">🌧 Monsoon Plants</div>
          <div className="season-card">🍁 Winter Plants</div>
        </div>
      </section>

      

      

      {/* Eco Friendly Section - Creative Style */}
<section className="eco-creative">
  <div className="eco-left">
    <h2>🌎 Our Eco Commitment</h2>
    <p>
      We believe in sustainable gardening and outdoor living.
      Our products are designed to protect nature and support
      a greener future.
    </p>
    
  </div>
<br></br>
  <div className="eco-right">
    <div className="eco-box">
      ♻ Plastic-Free Packaging
    </div>
    <div className="eco-box">
      🌿 100% Organic Fertilizers
    </div>
    <div className="eco-box">
      💧 Water Saving Irrigation
    </div>
  </div>
</section>

      

    </div>
  


      {/* Garden Setup Services */}
      <section className="services">
        <h2>Garden Setup Services</h2>
        <div className="service-grid">
          <div>🏡 Balcony Garden Setup</div>
          <div>🌿 Terrace Garden Design</div>
          <div>🌳 Backyard Landscaping</div>
          <div>💧 Drip Irrigation Setup</div>
        </div>
      </section>

      

      {/* Seasonal Offer */}
      <section className="offer">
        <h2>🌸 Summer Garden Sale</h2>
        <p>Get up to 15% OFF on selected outdoor furniture</p>
      </section>

      
      


    </div>
  

<br></br>


<footer class="footer-creative">
  <div class="footer-top">
    <div class="footer-about">
      <h3>🌿 BLOOMBOX</h3>
      <p>Bringing life to your spaces with indoor & outdoor gardening solutions. Make every corner green and vibrant!</p>
    </div>
    <div class="footer-links">
      <h4>Quick Links</h4>
      <ul>
        <li>🏠 <a href="#">Home</a></li>
        <li>🌱 <a href="#">Services</a></li>
        <li>🛒 <a href="#">Products</a></li>
        <li>✉️ <a href="#">Contact</a></li>
      </ul>
    </div>
    <div class="footer-contact">
      <h4>Get in Touch</h4>
      <p>📞 +91 8608253137</p>
      <p>✉️ bloombox@.com</p>
      <p>📍 Salem, India</p>
      <div class="social-icons">
        <a href="#">🌐</a>
        <a href="#">📘</a>
        <a href="#">📸</a>
        <a href="#">🐦</a>
      </div>
    </div>
  </div>

  <div class="footer-bottom">
    <p>🌱 &copy; 2026 Bloombox. All rights reserved.</p>
    <p>Designed with 💚 for plant lovers.</p>
  </div>
</footer>



















  

      </>

  );
}

export default Home;
