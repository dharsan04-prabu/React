import Body from './body.jsx';
import useFetch from './useFetch.jsx';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function MenuList() {
  const [category, setCategory] = useState('burgers');
  const baseUrl = 'https://free-food-menus-api-two.vercel.app/';
  const [menus, setMenus, error, loading] = useFetch(`${baseUrl}${category}`);
  const categories = ['burgers', 'pizzas', 'desserts', 'drinks'];

  if (loading || !menus) {
    return (
      <>
        {loading && (
          <img
            src="/assetss/loading.gif"
            alt="Loading..."
            style={{ width: '100px', display: 'block', margin: '30px auto' }}
          />
        )}
        {error && <p>{error}</p>}
      </>
    );
  }

  const menuList = menus.map((menu) => (
    <Body
      key={menu.id} // Use the correct unique key from API
      id={menu.id} // Update to menu.slug or the correct ID field
      image={menu.img}
      name={menu.name}
      price={menu.price}
      rating={menu.rate}
      category={category}
    />
  ));

  return (
    <>
      <nav className="Nav">
        <h1 className="brand">Dharshu's Restaurant</h1>
        <div className="navigation">
          <Link to="/"><p>Home</p></Link>
          <Link to="/menus"><p>Menus</p></Link>
          <Link to="/login"><p>Login</p></Link>
        </div>
      </nav>

      <div className="category-filter">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={category === cat ? 'active' : ''}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="container">{menuList}</div>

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
    </>
  );
}

export default MenuList;