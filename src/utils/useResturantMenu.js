import { useEffect } from "react";
const useResturantMenu = (resId) => {
//fetch data and  return the information
  useEffect(() => {
           fetchData();
  },[])  

const fetchData = async () => {
    const data = await fetch("https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.62448069999999&page_type=DESKTOP_WEB_LISTING")
}

return resInfo;

}


export default useResturantMenu;