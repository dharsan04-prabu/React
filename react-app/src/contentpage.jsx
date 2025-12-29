import { useParams, useNavigate } from 'react-router-dom';
import useFetch from './useFetch.jsx';

function Content() {
  const { id, category } = useParams();
  const navigate = useNavigate();
  const validCategories = ['burgers', 'pizzas', 'desserts', 'drinks'];

  if (!validCategories.includes(category)) {
    return <div>Invalid category</div>;
  }

  const baseUrl = 'https://free-food-menus-api-two.vercel.app/';
  const [menu, setMenu, error, loading] = useFetch(`${baseUrl}${category}`);

  const dish = menu ? menu.find((item) => item.id === id) : null; // Removed parseInt

  if (loading) {
    return (
      <div>
        <img
          src="/assetss/loading.gif"
          alt="Loading..."
          style={{ width: '100px', display: 'block', margin: '30px auto' }}
        />
      </div>
    );
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!dish) {
    return <div>Dish not found</div>;
  }

  return (
    <div>
      <button onClick={() => navigate('/menus')}>Back to Menu</button>
      <h2>{dish.name}</h2>
      <img
        src={dish.img}
        alt={dish.name}
        onError={(e) => {
          e.target.src = '/assetss/fallback.jpg';
        }}
        style={{ width: '300px', height: 'auto' }}
      />
      <p>Price: ${dish.price.toFixed(2)}</p>
      <p>Rating: {'★'.repeat(dish.rate)}{'☆'.repeat(5 - dish.rate)}</p>
      <p>Description: {dish.desc || 'No description available'}</p>
    </div>
  );
}

export default Content;