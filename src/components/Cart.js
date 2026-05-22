import { useDispatch, useSelector } from "react-redux";
import CartList from "./CartList";
// import { clearItem } from "../utils/cartSlice";

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();

  const handleClearCart = () => {
    dispatch(clearItem());
  };

  return (
    <div className="text-center m-5 p-5">
      <h2 className="text-2xl font-bold">Cart</h2>

      <button
        className="text-white rounded-lg bg-red-500 mt-4 px-4 py-2 hover:bg-red-600"
        onClick={handleClearCart}
      >
        Clear Cart
      </button>

      <div className="w-6/12 m-auto mt-6">
        <CartList cartData={cartItems} />
      </div>
    </div>
  );
};

export default Cart;