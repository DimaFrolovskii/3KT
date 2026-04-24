import { useParams, useNavigate } from 'react-router-dom';
import Stars from './Stars';
import { productsData } from './data';

const ProductItem = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = productsData.find(item => item.id === parseInt(id));

  if (!product) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Товар не найден</h2>
        <button 
          onClick={() => navigate('/products')} 
          style={{ 
            marginTop: '20px', 
            padding: '10px 30px', 
            cursor: 'pointer',
            border: '2px solid black',
            background: 'white'
          }}
        >
          ВЕРНУТЬСЯ К СПИСКУ ТОВАРОВ
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '20px auto', border: '1px solid #000', textAlign: 'center' }}>
      <h2>{product.title}</h2>
      
      <img 
        src={product.image} 
        alt={product.title} 
        style={{ width: '200px', height: 'auto', marginBottom: '20px' }} 
      />
      
      <p><strong>Price: {product.price} $</strong></p>
      <p style={{ textAlign: 'left' }}><strong>Description:</strong> {product.description}</p>
      
      <Stars rate={product.rating.rate} />
      
      <button 
        onClick={() => navigate(-1)} 
        style={{ 
          marginTop: '20px', 
          padding: '10px 40px', 
          background: 'white', 
          border: '3px solid black', 
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        НАЗАД
      </button>
    </div>
  );
};

export default ProductItem;