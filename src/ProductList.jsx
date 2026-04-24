import { Link } from 'react-router-dom';
import Stars from './Stars';
import { productsData } from './data'; 

const ProductList = () => {
  return (
  
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '20px',
      padding: '20px'
    }}>
  
      {productsData.map(product => ( // мсв бл д в
        <div key={product.id} style={{ border: '1px solid #000', padding: '15px', textAlign: 'center' }}>
          <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'blue' }}>
            <h3 style={{ fontSize: '14px', height: '40px', overflow: 'hidden' }}>{product.title}</h3>
          </Link>
          <Stars rate={product.rating.rate} />
        </div>
      ))}
    </div>
  );
};

export default ProductList;