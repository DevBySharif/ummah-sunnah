import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import AppRouter from './routes/AppRouter';
import Navbar from './components/common/Navbar';
import { useUIStore } from './store/uiStore';
import CartDrawer from './components/cart/CartDrawer';
import useAuth from './hooks/useAuth';

function App() {
  const theme = useUIStore((state) => state.theme);
  useAuth();

  useEffect(() => {
    // Force dark theme
    document.documentElement.classList.add('dark');
    document.body.classList.add('dark');
  }, []);

  return (
    <HelmetProvider>
      <div className="bg-luxury-dark text-luxury-cream min-h-screen">
        <BrowserRouter>
          <Navbar />
          <div className="pt-20">
            <AppRouter />
          </div>
          <CartDrawer />
        </BrowserRouter>
      </div>
    </HelmetProvider>
  );
}

export default App;
