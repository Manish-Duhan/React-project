import { useCart } from "../context/CartContext";

export const Cart = () => {
  const { cart, increaseQty, decreaseQty } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex items-center justify-center flex-1 text-white text-3xl">
        Cart is Empty
      </div>
    );
  }

  return (
    <div className="p-6 text-white">
      <h1 className="text-3xl mb-4">Your Cart</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-4 mb-4 bg-gray-900 p-4 rounded"
        >
          <img
            src={item.download_url}
            alt={item.author}
            className="w-24 h-24 object-cover rounded"
          />

          <div className="flex-1">
            <h2>{item.author}</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => decreaseQty(item.id)}
              className="px-3 bg-gray-700"
            >
              -
            </button>
            <span>{item.qty}</span>
            <button
              onClick={() => increaseQty(item.id)}
              className="px-3 bg-gray-700"
            >
              +
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
