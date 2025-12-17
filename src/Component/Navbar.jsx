import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ShoppingCart } from "lucide-react";

const Navbar = () => {
  const { cart } = useCart();

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="flex justify-between items-center px-6 py-4 bg-blue-900">
      <h1 className="text-white text-2xl">Shopping</h1>

      <Link to="/cart" className="relative">
        <ShoppingCart/>
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 rounded-full">
            {totalItems}
          </span>
        )}
      </Link>
    </div>
  );
};

export default Navbar;
