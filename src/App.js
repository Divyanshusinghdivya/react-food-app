import React, {lazy,Suspense, useEffect,useState} from "react";
import ReactDOM from "react-dom/client";
// import "./";
import Header from "./components/Header";
import Body from "./components/Body";
// import "./index.css";
import "../index.css"
import About from "./components/About";
import Contact from "./components/Contact";
import Error from "./components/Error";
import Resaturantmenu from "./components/Resaturantmenu";
import UserContext from "./utils/UserContext";
// import Grocery from "./components/Grocery";
import { Provider } from "react-redux";
import Cart from "./components/Cart";

const Grocery = lazy(() => import("./components/Grocery"))

import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import appStore from "./utils/appStore";

// const [Username, setUsername] = useState("");
const AppLayout = () => {
    
    // useEffect(() => {
    //     const data = {
    //         name : "AKshay Saini"
    //     }

    //    setUsername(data.name)
    
    // },[])
    return (

         <Provider store={appStore}>
            <div className="app">
                <Header/>
                <Outlet/>
                {/* if path = /
                <Body/>
                {/* if path /about */}
                {/* <About/> */}
                {/* if path contact */}
                {/* <Contact/> */} 
            </div>

         </Provider>
   
    )
}

const appRouter = createBrowserRouter([
    {
        path:"/",
        element :<AppLayout/>,
        children: [
            {
                path: "/",
                element:<Body/>,
            },
            {
                path: "/about",
                element:<About/>,
            },
            {
                path: "/contact",
                element: <Contact/>
            },
             {
                path: "/restaurantmenus/:resId",
                element: <Resaturantmenu/>
            },
            {
                path:"/grocery",
                element:(
                    // <Suspense fallback={<h1>Loading.....</h1>}>
                    //     <Grocery/>
                    // </Suspense>
                  <Grocery/>
                ),
            
            },
            {
                path:"/cart",
                element:(
                    <Cart/>
                )
            }
        ],
        errorElement: <Error/>
    }
])


const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(<AppLayout/>)
root.render(<RouterProvider router={appRouter} />)
