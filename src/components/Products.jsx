import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';

import image1 from '../assets/images/p1.avif';
import image2 from '../assets/images/p2.avif';
import image3 from '../assets/images/p3.jpg';
import image4 from '../assets/images/p4.avif';
import image5 from '../assets/images/p5.avif';
import image6 from '../assets/images/p6.jpg';
import image7 from '../assets/images/p7.jpg';
import image8 from '../assets/images/p8.jpg';
import image9 from '../assets/images/p9.avif';
import image10 from '../assets/images/p10.avif';
import image11 from '../assets/images/p11.jpg';
import image12 from '../assets/images/p12.jpg';
import image13 from '../assets/images/p13.jpg';
import image14 from '../assets/images/p14.jpg';
import image15 from '../assets/images/p15.avif';
import image16 from '../assets/images/p16.jpg';
import image17 from '../assets/images/p17.avif';
import image18 from '../assets/images/p18.jpg';








function Products() {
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
      

      
      
          

    

    <div className="products-page">

      <section className="products-header">
        <h1>Our Garden & Outdoor Collection</h1>
        <p>Everything you need to create your perfect outdoor space</p>
      </section>

      {/* Indoor Plants */}
      <section className="category-section">
        <h2>🌱 Indoor Plants</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src={image1} alt="Snake Plant"/>
            <div className="card-info">
              <h3>Snake Plant</h3>
              <p>₹249</p>
              <button>Buy Now</button>
            </div>
          </div>

          <div className="product-card">
            <img src={image2} alt="Aloe Vera"/>
            <div className="card-info">
              <h3>Aloe Vera</h3>
              <p>₹199</p>
              <button>Buy Now</button>
            </div>
          </div>


          <div className="product-card">
            <img src={image3} alt="Aloe Vera"/>
            <div className="card-info">
              <h3>Peace lily</h3>
              <p>₹169</p>
              <button>Buy Now</button>
            </div>
          </div>
          <div className="product-card">
            <img src={image4} alt="Aloe Vera"/>
            <div className="card-info">
              <h3>Spider Plant</h3>
              <p>₹299</p>
              <button>Buy Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Outdoor Plants */}
      <section className="category-section">
        <h2>🌳 Outdoor Plants</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src={image5} alt="Rose"/>
            <div className="card-info">
              <h3>Rose Plant</h3>
              <p>₹299</p>
              <button>Buy Now</button>
            </div>
          </div>

          <div className="product-card">
            <img src={image6} alt="Hibiscus"/>
            <div className="card-info">
              <h3>Hibiscus</h3>
              <p>₹349</p>
              <button>Buy Now</button>
            </div>
          </div>

          <div className="product-card">
            <img src={image7} alt="Hibiscus"/>
            <div className="card-info">
              <h3>Jasmine</h3>
              <p>₹299</p>
              <button>Buy Now</button>
            </div>

          </div><div className="product-card">
            <img src={image8} alt="Hibiscus"/>
            <div className="card-info">
              <h3>Ixora</h3>
              <p>₹149</p>
              <button>Buy Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Pots & Planters */}
      <section className="category-section">
        <h2>🪴 Pots & Planters</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src={image9} alt="Clay Pot"/>
            <div className="card-info">
              <h3>Clay Pot</h3>
              <p>₹199</p>
              <button>Buy Now</button>
            </div>
          </div>

          <div className="product-card">
            <img src={image10}alt="Hanging Planter"/>
            <div className="card-info">
              <h3>Hanging Planter</h3>
              <p>₹299</p>
              <button>Buy Now</button>
            </div>
          </div>



          <div className="product-card">
            <img src={image15}alt="Hanging Planter"/>
            <div className="card-info">
              <h3>Mini pots</h3>
              <p>₹399</p>
              <button>Buy Now</button>
            </div>
          </div>

          <div className="product-card">
            <img src={image16}alt="Hanging Planter"/>
            <div className="card-info">
              <h3> Wall Hanging Planter</h3>
              <p>₹499</p>
              <button>Buy Now</button>
            </div>
          </div>
        </div>






      </section>

      {/* Garden Tools */}
      <section className="category-section">
        <h2>🛠 Garden Tools</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src={image11} alt="Tool Kit"/>
            <div className="card-info">
              <h3>Tool Kit Set</h3>
              <p>₹899</p>
              <button>Buy Now</button>
            </div>
          </div>
          <div className="product-card">
            <img src={image12} alt="Watering Can"/>
            <div className="card-info">
              <h3>Watering Can</h3>
              <p>₹399</p>
              <button>Buy Now</button>
            </div>
          </div>

          <div className="product-card">
            <img src={image17} alt="Watering Can"/>
            <div className="card-info">
              <h3>Mini Tool KIt</h3>
              <p>₹299</p>
              <button>Buy Now</button>
            </div>
          </div>

          <div className="product-card">
            <img src={image18} alt="Watering Can"/>
            <div className="card-info">
              <h3>Tool Kit</h3>
              <p>₹499</p>
              <button>Buy Now</button>
            </div>
          </div>
        </div>
      </section>

     

      {/* Outdoor Decor & Lights */}
      <section className="category-section">
        <h2>💡 Outdoor Decor & Lights</h2>
        <div className="product-grid">
          <div className="product-card">
            <img src={image13} alt="Lantern"/>
            <div className="card-info">
              <h3>Garden Lantern</h3>
              <p>₹799</p>
              <button>Buy Now</button>
            </div>
          </div>

          <div className="product-card">
            <img src={image14} alt="Lights"/>
            <div className="card-info">
              <h3>LED String Lights</h3>
              <p>₹599</p>
              <button>Buy Now</button>
            </div>
          </div>
        </div>
      </section>

    </div>
  
  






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





<br></br>










  

      </>

  );
}

export default Products;
