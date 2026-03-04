import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';

import image1 from '../assets/images/s1.jpg';
import image2 from '../assets/images/s2.jpg';
import image3 from '../assets/images/s3.avif';
import image4 from '../assets/images/s4.jpg';





function Service() {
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
      

      
      
          

  



    <div className="service-page">

      
<h3 className="mt-3"> ECO- Friendly  Services</h3>
      {/* Services Grid */}
      <section className="services-grid">

        <div className="service-card">
          <img src={image1} alt="Balcony Garden" />
          <h3>Balcony Garden Setup</h3>
          <p>Create a cozy balcony garden with planters, pots, and indoor-friendly plants.</p>
        </div>

        <div className="service-card">
          <img src={image2} alt="Terrace Garden" />
          <h3>Terrace Garden Design</h3>
          <p>Creative terrace gardens with vertical walls, seating areas, and water features.</p>
        </div>

        <div className="service-card">
          <img src={image3} alt="Backyard Landscaping" />
          <h3>Backyard Landscaping</h3>
          <p>Lawns, decorative plants, and outdoor furniture for your backyard.</p>
        </div>

        <div className="service-card">
          <img src={image4} alt="Irrigation Setup" />
          <h3>Irrigation & Watering</h3>
          <p>Efficient drip irrigation and watering systems to keep your garden healthy.</p>
        </div>

       

</section>


  


  
  <section class="services-grid">
    <div class="service-card card1">
      <div class="icon">🌿</div>
      <h3>Indoor Plant Styling</h3>
      <p>Enhance interiors with aesthetically arranged houseplants and planters.</p>
    </div>
    
  
    <div class="service-card card2">
      <div class="icon">🌳</div>
      <h3>Tree & Shrub Care</h3>
      <p>Pruning, trimming, and maintenance to keep trees and shrubs healthy.</p>
    </div>
    <div class="service-card card3">
      <div class="icon">🪴</div>
      <h3>Pots & Planter Design</h3>
      <p>Creative planters and arrangements to elevate your garden aesthetics.</p>
    </div>
    
    <div class="service-card card2">
      <div class="icon">🌱</div>
      <h3>Herb & Vegetable Garden</h3>
      <p>Grow fresh herbs and vegetables in small spaces or full-sized gardens.</p>
    </div>
    <div class="service-card card3">
      <div class="icon">✨</div>
      <h3>Outdoor Decor & Lighting</h3>
      <p>Install decorative lights and garden accessories to create magical evenings.</p>
    </div>
  </section>

  





      {/* Call to Action */}
      <section className="service-cta">
        <h3>Ready to Beautify Your Garden?</h3>
        <p>Contact us today for a free consultation and custom garden design.</p>
        <Link
            to="/Contact"
          
          >
            Book A Service
          </Link>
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
      <p>✉️ bloombox.com</p>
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

export default Service;
