import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import AppRouter from './routes/AppRouter';
import { useUIStore } from './store/uiStore';
import CartDrawer from './components/cart/CartDrawer';
import useAuth from './hooks/useAuth';

function App() {
  const theme = useUIStore((state) => state.theme);
  useAuth();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.body.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <HelmetProvider>
      <div className={theme === 'dark' ? 'bg-darkSurface text-white' : 'bg-surface text-text'}>
        <BrowserRouter>
          <AppRouter />
          <CartDrawer />
        </BrowserRouter>
      </div>
    </HelmetProvider>
  );
}

export default App;
