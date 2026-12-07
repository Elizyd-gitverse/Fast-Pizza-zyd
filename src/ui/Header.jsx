import { Link } from "react-router-dom";
import SearchOrder from "../Components/Order/SearchOrder";
import { useSelector } from "react-redux";
import { getFullName } from "../Components/User/userSlice";

export default function Header() {

    const fullName = useSelector(getFullName)

    return (
         <header className="bg-yellow-400 px-4 py-4 font-extrabold uppercase flex justify-between items-center text-lg sm:text-3xl sm:p-6">
           <Link to='/' className="tracking-widest"> 🍕 Fast  Pizza  Co.</Link>

         <SearchOrder />
         {fullName && <p className="tracking-wide">{fullName}</p>}   
        </header>
    )
}