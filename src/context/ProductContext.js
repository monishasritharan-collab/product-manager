import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { fetchProducts, createProduct, updateProduct, deleteProduct } from '../services/productService';

const ProductContext = createContext();

const productReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };

    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };

    case 'SET_PRODUCTS':
      return { ...state, products: action.payload, loading: false, error: null };

    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] };

    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };

    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
      };

    case 'SET_NOTIFICATION':
      return { ...state, notification: action.payload };

    default:
      return state;
  }
};

const initialState = {
  products: [],
  loading: true,
  error: null,
  notification: null, // { type: 'success' | 'error', message: string }
};

export function ProductProvider({ children }) {
  const [state, dispatch] = useReducer(productReducer, initialState);

  const showNotification = useCallback((type, message) => {
    dispatch({ type: 'SET_NOTIFICATION', payload: { type, message } });
    setTimeout(() => {
      dispatch({ type: 'SET_NOTIFICATION', payload: null });
    }, 3000);
  }, []);

  const loadProducts = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const data = await fetchProducts();
      dispatch({ type: 'SET_PRODUCTS', payload: data });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load products. Make sure json-server is running.' });
    }
  }, []);

  const handleAdd = async (newProduct) => {
    try {
      const created = await createProduct(newProduct);
      dispatch({ type: 'ADD_PRODUCT', payload: created });
      showNotification('success', `"${created.name}" added successfully.`);
    } catch (err) {
      showNotification('error', 'Failed to add product. Please try again.');
    }
  };

  const handleEdit = async (id, updatedProduct) => {
    try {
      const updated = await updateProduct(id, updatedProduct);
      dispatch({ type: 'UPDATE_PRODUCT', payload: updated });
      showNotification('success', `"${updated.name}" updated successfully.`);
    } catch (err) {
      showNotification('error', 'Failed to update product. Please try again.');
    }
  };

  const handleDelete = async (id, name) => {
    try {
      await deleteProduct(id);
      dispatch({ type: 'DELETE_PRODUCT', payload: id });
      showNotification('success', `"${name}" deleted.`);
    } catch (err) {
      showNotification('error', 'Failed to delete product. Please try again.');
    }
  };

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return (
    <ProductContext.Provider
      value={{
        ...state,
        loadProducts,
        handleAdd,
        handleEdit,
        handleDelete,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}
//custom hook for using the context in components
export const useProducts = () => useContext(ProductContext);