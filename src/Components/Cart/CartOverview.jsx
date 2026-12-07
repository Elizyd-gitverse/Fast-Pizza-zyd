import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getPriceAllPizza, getQtyAllPizza } from "./cartSlice";
import { formatCurrency } from "../../utils/helpers";

function CartOverview() {
  const allPizzaQty = useSelector(getQtyAllPizza)
  const allPizzaPrice = useSelector(getPriceAllPizza)

  return (
      <div className="bg-stone-900 text-stone-200 flex justify-between px-4 py-5 uppercase sm:px-8 sm:py-10">
      <p className="flex gap-4 text-xl sm:text-3xl">
        <span>{allPizzaQty} pizzas</span>
        <span>{formatCurrency(allPizzaPrice)}</span>
      </p>
      <Link to='/cart' className="text-xl sm:text-3xl">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
