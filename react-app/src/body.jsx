import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Body({ image, name, price, rating, id, category }) {
  const navigate = useNavigate();
  const [onProcess, setOnProcess] = useState(false);
  const [displayImage, setDisplayImage] = useState(null);

  useEffect(() => {
    const isValidImage = image && typeof image === 'string' && image.startsWith('http');
    if (isValidImage) {
      setDisplayImage(image);
    } else {
      setDisplayImage('/assetss/fallback.jpg');
    }
  }, [image]);

  function Order(disc) {
    console.log(`${disc}% discount applied for ${name}`);
    setOnProcess(true);
  }

  return (
    <div className="card" onClick={() => navigate(`/details/${category}/${id}`)}>
      <img
        src={displayImage}
        alt={name}
        onError={(e) => {
          console.log(`Image failed to load for ${name}, using fallback`);
          e.target.src = '/assetss/fallback.jpg';
        }}
        style={{ display: displayImage ? 'block' : 'none' }}
      />
      <p>{name}</p>
      <p>${price.toFixed(2)}</p>
      <p className="rating">Rating: {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</p>
      <div className="button-group">
        <button
          className="btn"
          onClick={(e) => {
            e.stopPropagation();
            Order(20);
          }}
        >
          Order Now
        </button>
      </div>
      <p>{onProcess ? 'Order on process' : 'Order now'}</p>
    </div>
  );
}

export default Body;