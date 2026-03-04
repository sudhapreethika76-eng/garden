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





function Contact() {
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
      

      
      
          

  

  
  <section class="contact-hero">
    <h1>Contact BOLLMBOX 🌿</h1>
    <p>We’d love to hear from you! Reach out for services, inquiries, or gardening tips.</p>
  </section>

  
  <section class="contact-info">
    <div class="info-card">
      <h3>📍 Address</h3>
      <p>12/673 adayar Street, Salem, India</p>
      <h3>📞 Phone</h3>
      <p>+91 8608253137</p>
      <h3>✉️ Email</h3>
      <p>bloombox@.com</p>
    </div>
    
    
  </section>

  
  <section class="contact-form-section">
    <h2>Send Us a Message 💚</h2>
    <form class="contact-form">
      <label for="name">Full Name</label>
      <input type="text" id="name" name="name" placeholder="Your Name"/>

      <label for="email">Email</label>
      <input type="email" id="email" name="email" placeholder="you@example.com"/>

      <label for="subject">Subject</label>
      <input type="text" id="subject" name="subject" placeholder="Subject"/>

      <label for="message">Message</label>
      <textarea id="message" name="message" rows="5" placeholder="Write your message here..."></textarea>

      <button type="submit">Send Message</button>
    </form>
  </section>

  
  


 
  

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

export default Contact;
