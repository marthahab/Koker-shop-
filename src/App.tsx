import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Footer from './components/Footer';
import OrderForm from './components/OrderForm';

interface CartState {
  count: number;
  lastUpdated: string | null;
}

function App() {
  const [cart, setCart] = useState<CartState>({
    count: 0,
    lastUpdated: null,
  });

  const handleSetCount = (count: number) => {
    setCart(prev => ({ ...prev, count, lastUpdated: new Date().toLocaleTimeString() }));
  };

  return (
    <div>
      {/* 05 - Props passing */}
      <Navbar count={cart.count} />
      <Hero />
      <About />
      <Menu count={cart.count} setCount={handleSetCount} />
      <OrderForm />
      <Footer />
    </div>
  );
}

export default App;