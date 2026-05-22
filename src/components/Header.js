
import { useEffect, useState,useContext } from "react"
import { Link } from "react-router-dom"
import UseOnlineStatus from "../utils/UseOnlineStatus"
import UserContext from "../utils/UserContext"
import { useSelector } from "react-redux"


const Header = () => {
  const [btnName,setBtnNameReact] = useState("Login");
  const onlinestatus = UseOnlineStatus();
  const data = useContext(UserContext);
  // console.log("usercotezt",data);
//if dependacy array is empty => called only once after first render 
//if dependancy array is not used than it will be called on every render
//if dependancy array is [btnName] tham => called everytime btnName is updated

  useEffect(() => {
    console.log("use effect is being called");
  },[btnName])

//subscribing to the store using selector 
const cartitem = useSelector((store) => store.cart.items);
console.log("cartitem",cartitem);

  // var btnName = "Login"
  return (
    <div className="flex justify-between shadow-lg m-2 mb-2">
      <img
        className="w-40"
        src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
      />

      <div className="nav-items">
        <ul className="flex p-4 m-4">
          <li className="px-4">
            Status: {onlinestatus?"ONLINE":"OFFLINE"}
          </li>
          <li className="px-4">
            <Link to="/">
            Home
            </Link>  
          </li>
          <li className="px-4">
            <Link to="/about">
            About us
            </Link>
            
          </li>
          <li className="px-4">
            <Link to="/contact">
               Contact us
            </Link>
          </li>
           <li className="px-4">
            <Link to="/grocery">
               Groceries
            </Link>
          </li>
          {/* <li className="px-4 font-bold text-xl">Cart {cartitem.length + " items"}</li> */}
          <li className="px-4 font-bold text-xl">
              <Link to="/cart">
                Cart {cartitem.length + " items"}
              </Link>
          </li>

           <li className="px-4 font-bold text-lg">{data.loggedInuser.name}</li>
          <button className="login" onClick={() => {
            if(btnName == 'Login'){
               setBtnNameReact("Logout");
            }else{
                setBtnNameReact("Login");
            }
            }}>{btnName}</button>
            
        </ul>
      </div>
    </div>
  )
}

export default Header