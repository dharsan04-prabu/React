import { Link } from "react-router-dom";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';


function Home() {
  useEffect(() => {
      AOS.init({
        duration: 1000,
        once: true,
      });
    }, []);

  return (
    <>
      <nav className="Nav">
        <h1>Dharshu's Restaurant</h1>
        <div className="navigation">
          <Link to={"/"}><p>Home</p></Link>
          <Link to={"/menus"}><p>Menus</p></Link>
          <Link to={"/login"}><p>Login</p></Link>
        </div>
      </nav>

      <div className="home">
        <div className="background-image">
          <img src="/assetss/backimg1.webp" alt="Restaurant Background" />
        </div>

        <div className="restaurant-name">Dharshu's Restaurant</div>

        <div className="wel-contain">
          <div className="welcome" data-aos="fade-up">
            <div className="wel-card">
              <p>
                Welcome to Dharshu's Restaurant! We're delighted<br />
                to offer you a warm and tasty meal 😊
              </p>
            </div>
          </div>
          <div className="welcome1" data-aos = "fade-up" data-aos-delay="200">
            <div className="wel-card1">
              <p>
                Glad you're here! Dharshu's Restaurant invites you<br />
                to enjoy a cozy meal crafted just for you.😄
              </p>
            </div>
          </div>
        </div>

          {/* About Us */}
            <section className="about-us" data-aos="fade-up">
              <h2>About Us</h2>
              <p>Dharshu's Restaurant has been serving meals since 2020. We mix traditional Indian flavors with modern culinary trends. Our passion is to serve joy on every plate.</p>
            </section>

          {/* Why Choose Us */}
          <section className="specifications" data-aos = "zoom-in">
            <h2>Why Choose Us?</h2>
            <div className="spec-grid">
              <div className="spec-item">🌿 Fresh & Organic Ingredients</div>
              <div className="spec-item">🧼 Hygienic Kitchen</div>
              <div className="spec-item">💰 Affordable Pricing</div>
              <div className="spec-item">👨‍👩‍👧‍👦 Family-Friendly Space</div>
            </div>
          </section>

          {/* Chef Specials */}
          <section className="specials" data-aos="fade-right">
            <h2>Chef’s Specials</h2>
            <div className="special-cards">
              <div className="special-card">
                <img src="/assetss/dish1.jpg" alt="Special Dish 1" />
                <h4>Butter Chicken</h4>
                <p>Creamy, spicy and perfectly cooked.</p>
              </div>
              <div className="special-card">
                <img src="/assetss/dish2.jpg" alt="Special Dish 2" />
                <h4>Paneer Tikka</h4>
                <p>Charred perfection with smoky flavors.</p>
              </div>
              <div className="special-card">
                <img src="/assetss/dish3.webp" alt="Special Dish 3" />
                <h4>Gulab Jamun</h4>
                <p>Soft, syrupy and a perfect sweet ending.</p>
              </div>
            </div>
          </section>

          {/* Reviews */}
          <section className="reviews" data-aos="fade-left">
            <h2>What Our Customers Say</h2>
            <div className="review-cards">
              <div className="review-card">
                <p>"Absolutely loved the food and ambiance!"</p>
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <span>- Riya Sharma</span>
              </div>
              <div className="review-card">
                <p>"Great service and tasty meals. Will visit again!"</p>
                <div className="stars">⭐⭐⭐⭐</div>
                <span>- Arjun Mehta</span>
              </div>
            </div>
          </section>


        {/* ✅ Footer (updated) */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Contact Us</h3>
              <p>Phone: +91-123-456-7890</p>
              <p>Email: info@dharshusrestaurant.com</p>
              <p>Address: 123 Culinary Lane, Mumbai, India</p>
            </div>
            <div className="footer-section">
              <h3>Follow Us</h3>
              <p><a href="https://facebook.com/dharshusrestaurant">Facebook</a></p>
              <p><a href="https://instagram.com/dharshusrestaurant">Instagram</a></p>
              <p><a href="https://twitter.com/dharshusrestaurant">Twitter</a></p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Dharshu's Restaurant. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </>
  );
}

export default Home;
