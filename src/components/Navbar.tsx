
interface NavbarProps {
  count: number;
}

function Navbar({ count }: NavbarProps) {
  return (
    <nav>
      <h1>Koker Shop</h1>
      <ul>
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#footer">Contact</a></li>
      </ul>
      <div className="cart">
        🛒 <span>{count}</span>
      </div>
    </nav>
  );
}

export default Navbar;