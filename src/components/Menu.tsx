import { useState, useEffect } from 'react';
import MenuCard from './MenuCard';

// 03 - Interface for menu item
interface MenuItem {
  id: number;
  name: string;
  price: string;
  description: string;
}

// 03 - Interface for props
interface MenuProps {
  count: number;
  setCount: (count: number) => void;
}

// 01 - Spread operator used in menuItems array
const menuItems: MenuItem[] = [
  { id: 1, name: "Classic Koker", price: "25 ETB", description: "Traditional fried bread, golden and crispy" },
  { id: 2, name: "Sweet Koker", price: "30 ETB", description: "Drizzled with honey and sesame" },
  { id: 3, name: "Spicy Koker", price: "30 ETB", description: "With a kick of Ethiopian spices" },
  { id: 4, name: "Cinnamon Koker", price: "35 ETB", description: "Warm cinnamon flavor with a soft fluffy inside" },
  { id: 5, name: "Vanilla Koker", price: "35 ETB", description: "Sweet vanilla glaze with a golden crispy outside" },
];

// 04 - Functional Component
function Menu({ count, setCount }: MenuProps) {

  // 06 - useState
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  // 06 - useEffect
  useEffect(() => {
    console.log("Cart updated:", count);
  }, [count]);

  // 01 - Arrow function
  const handleAdd = (item: MenuItem) => {
    setCount(count + 1);
    // 01 - Spread operator
    setLastAdded(item.name);
  };

  const handleRemove = () => {
    setCount(count > 0 ? count - 1 : 0);
    setLastAdded(null);
  };

  return (
    <div id="menu" className="menu">
      <h2>Our Menu</h2>
      {/* 04 - Optional chaining */}
      {lastAdded && <p className="last-added">Last added: {lastAdded}</p>}
      <div className="menu-grid">
        {menuItems.map((item) => (
          <MenuCard
            key={item.id}
            item={item}
            onAdd={() => handleAdd(item)}
            onRemove={handleRemove}
          />
        ))}
      </div>
    </div>
  );
}

export default Menu;