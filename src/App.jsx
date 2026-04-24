import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import ProductList from './ProductList';
import ProductItem from './ProductItem';

const NotFoundPage = () => (
  <div style={{ textAlign: 'center', marginTop: '50px' }}>
    <h1>404 - Страница не найдена</h1>
    <Link to="/products"><button>Вернуться к списку</button></Link>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/products" />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductItem />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;