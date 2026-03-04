import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';

import image1 from '../assets/images/a1.jpg';

import image2 from '../assets/images/m1.jpg';
import image3 from '../assets/images/m2.avif';
import image4 from '../assets/images/m3.jpg';
import image5 from '../assets/images/m4.avif';





function About() {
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
      

      
      
          

  

  
  

  <section class="split-about">
    
    <div class="text">
      <h2>Our Mission</h2>
      <p>Our mission is to make every space green and vibrant. We specialize in indoor plant styling, backyard landscaping, terrace gardens, and eco-friendly solutions.</p>
      <p>We believe plants bring joy, peace, and beauty to daily life. Our team ensures every project is tailored for aesthetics, health, and sustainability.</p>
    </div>
    <div class="image">
      <img src={image1} alt="Plants"/>
    </div>
  </section>
  <section class="timeline">
    <h2>Our Journey 🌻</h2>
    <div class="event">
      <div class="date">2016</div>
      <div class="desc">Founded GreenLeaf Gardens with the goal to bring greenery to urban spaces.</div>
    </div>
    <div class="event">
      <div class="date">2018</div>
      <div class="desc">Expanded services to terrace gardens and eco-friendly landscaping solutions.</div>
    </div>
    <div class="event">
      <div class="date">2021</div>
      <div class="desc">Started indoor plant styling and plant care workshops for enthusiasts.</div>
    </div>
    <div class="event">
      <div class="date">2026</div>
      <div class="desc">Serving 500+ happy clients with customized gardening services.</div>
    </div>
  </section>

  
  <section class="our-values">
  <h2>Our Values 💚</h2>
  <div class="values-grid">
    <div class="value-card">
      <div class="icon">🌱</div>
      <h3>Sustainability</h3>
      <p>Eco-friendly gardening solutions for every space.</p>
    </div>
    <div class="value-card">
      <div class="icon">🌸</div>
      <h3>Creativity</h3>
      <p>Unique garden designs tailored to your style.</p>
    </div>
    <div class="value-card">
      <div class="icon">💧</div>
      <h3>Expertise</h3>
      <p>Professional care and guidance for plants and gardens.</p>
    </div>
    <div class="value-card">
      <div class="icon">🤝</div>
      <h3>Community</h3>
      <p>Connecting plant lovers and nature enthusiasts.</p>
    </div>
  </div>
</section>

  
  <section class="team">
    <h2>Meet Our Team 👩‍🌾👨‍🌾</h2>
    <div class="team-grid">
      <div class="team-member">
        <img src={image2} alt="Member 1"/>
        <h3>Priya</h3>
        <p>Founder & Lead Gardener</p>
      </div>
      <div class="team-member">
        <img src={image3} alt="Member 2"/>
        <h3>Ravi</h3>
        <p>Landscape Designer</p>
      </div>
      <div class="team-member">
        <img src={image4} alt="Member 3"/>
        <h3>Anita</h3>
        <p>Indoor Plant Specialist</p>
      </div>
      <div class="team-member">
        <img src={image5} alt="Member 4"/>
        <h3>Arun</h3>
        <p>Maintenance Expert</p>
      </div>
    </div>
  </section>

  <section class="testimonials">
    <h2>What Our Clients Say 💬</h2>
    <div class="testimonial-grid">
      <div class="testimonial">
        <p>"GreenLeaf transformed my balcony into a lush paradise! Highly recommend their team." 🌿</p>
        <span>- Meera K.</span>
      </div>
      <div class="testimonial">
        <p>"Professional and creative gardening service. My rooftop garden looks amazing!" 🌸</p>
        <span>- Suresh P.</span>
      </div>
      <div class="testimonial">
        <p>"Indoor plant styling done perfectly. My home feels alive and fresh." 💧</p>
        <span>- Anjali R.</span>
      </div>
    </div>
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

export default About;
