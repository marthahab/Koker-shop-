// 03 - Interface for props
interface MenuItemProps {
  item: {
    id: number;
    name: string;
    price: string;
    description: string;
  };
  onAdd: () => void;
  onRemove: () => void;
}

// 04 - Functional Component with typed props
function MenuCard({ item, onAdd, onRemove }: MenuItemProps) {
  return (
    <div className="menu-card">
      {/* 04 - optional chaining */}
      <h3>{item?.name}</h3>
      <p>{item?.description}</p>
      <span>{item?.price}</span>
      <div className="card-buttons">
        {/* 07 - Events */}
        <button onClick={onAdd}>Add to Cart</button>
        <button className="remove-btn" onClick={onRemove}>Remove</button>
      </div>
    </div>
  );
}

export default MenuCard;