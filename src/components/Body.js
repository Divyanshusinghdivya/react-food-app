
import React from 'react'
import RestaurantCard, {withPromotedLabel} from './RestaurantCard'
import { restaurantList } from '../utils/constants'
import { useState,useEffect } from 'react'
import Shimmer from './Shimmer'
import UseOnlineStatus from '../utils/UseOnlineStatus'
//{console.log(restaurantList)}
const Body = () => {
  const [restaurantData,setrestaurantData] = useState(restaurantList);
  const[filteredRest,setfilteredRest]  = useState();
  const [searchText, setsearchText] = useState("");

  //to get higher oreder component 
  const ResturantCardPromoted = withPromotedLabel(restaurantData)
  //when ever state variable changes react triggers a reconsillliation cycle (re -render the component )
  console.log("rerendering")
  
  const onlineStatus = UseOnlineStatus();
if(onlineStatus == false) return <h3>Looks like you are offline, try check your internet</h3>

  return restaurantData.length == 0 ? <Shimmer/> : (
        <div className="body">
            {/* <div className="search">Search</div> */}
              <div className='filter_button'>
                <button className="mr-4 ml-4 px-2 py-2 bg-green-500 "
                onClick={() => {
                const filteredList = restaurantData.filter((res) => res.data.avgRating > 4)
                  // console.log(filteredList);
                  setrestaurantData(filteredList); 
                }}
                >Top Rated</button>
               <input type="text" className='border border-2'  id="search-box" value={searchText} onChange={(e) => {setsearchText(e.target.value)}}/>
                <button className='px-4 py-2 bg-green-500 m-4' onClick={() => {
                  //console.log("after onclick");
                
                  const fileteredrest = restaurantData.filter((res) => res.data.name.includes(searchText))
                  if(fileteredrest != ''){
                        setrestaurantData(fileteredrest);
                  }
                   
                }}>Search</button>
              </div>
            <div className="res-container flex flex-wrap justify-center">         
                {
                  restaurantData.map((restaurant) => (
                    <RestaurantCard
                      key={restaurant.data.id}
                      resData={restaurant}
                    />
                  ))
              }
                 
            </div>
        </div>
  )
}

export default Body