import './App.css';
import { ProductProvider } from './context/ProductContext';
import ProductCard from './components/ProductCard';
import ProductForm from './components/ProductForm';
import { useProducts } from './context/ProductContext';


function ProductList() {
  const { products, loading, error, loadProducts } = useProducts();

  if (loading) {
    return <p className="status-message">Loading products...</p>;
  }

  if (error) {
    return (
      <div className="status-message status-message--error">
        <p>{error}</p>
        <button className="btn btn--ghost" onClick={loadProducts}>Retry</button>
      </div>
    );
  }

  if (products.length === 0) {
    return <p className="status-message">No products yet. Add your first one above.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function Notification() {
  const { notification } = useProducts();
  if (!notification) return null;

  return (
    <div className={`notification notification--${notification.type}`}>
      {notification.message}
    </div>
  );
}

function AppLayout() {
  const { products } = useProducts();

  return (
    <div className="app">

      <header className="header">
        <div className="header__inner container">
          <h1 className="header__logo">Product List</h1>
          <span className="header__item-count">{products.length} items</span>
        </div>
      </header>

      <main className="main">
        <div className="container">

          <div className="toolbar">
            <div className="toolbar__title-group">
              <h2 className="toolbar__heading">Products</h2>
              <p className="toolbar__subheading">Manage your inventory</p>
            </div>
            <ProductForm />
          </div>

          <ProductList />

        </div>
      </main>

      <Notification />

      <footer className="footer">
        <div className="footer__inner container">
          <p className="footer__copy">© 2025 ProductVault</p>
          <p className="footer__stack">React · json-server · Context API</p>
        </div>
      </footer>

    </div>
  );
}

// ProductProvider wraps everything so all components can access context
function App() {
  return (
    <ProductProvider>
      <AppLayout />
    </ProductProvider>
  );
}

export default App;