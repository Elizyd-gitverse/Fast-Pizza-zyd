import { useDispatch, useSelector } from "react-redux";
import Button from "./Button";
import { DecreaseQty, getQtyPerPizza, IncreaseQty } from "../Components/Cart/cartSlice";

export default function UpdateItemQty({pizzaId}) {
    const dispatch = useDispatch()
    const qtyPerPizza = useSelector(getQtyPerPizza(pizzaId))
    
    return (
         <div className="flex items-center gap-2 mx-4">
          <Button type='circle' onClick={() => dispatch(IncreaseQty(pizzaId))}> + </Button>
          <span className="text-xl font-bold sm:text-2xl">{qtyPerPizza}</span>
          <Button type='circle' onClick={() => dispatch(DecreaseQty(pizzaId))}> - </Button>
        </div>
    )
}