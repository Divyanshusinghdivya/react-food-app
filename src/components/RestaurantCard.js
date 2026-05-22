import React from 'react'
import { IMG_CDN_URL } from '../utils/constants'
import { Link } from 'react-router-dom'
                                                            
const RestaurantCard = ({resData}) => {
  //  console.log("resData",resData.data.cloudinaryImageId);
    console.log("resData.data",resData);
    const {id,name,cuisines,cloudinaryImageId,lastMileTravelString,avgRating} = resData.data
  return (
    <Link to={"/restaurantmenus/" + id}>    
          <div className="w-72 p-4 m-3 shadow-lg bg-pink-50 flex">
              <img src={IMG_CDN_URL + cloudinaryImageId} alt="restaurant" />

              <div className="ml-4">
                  <h2 className="font-bold text-xl">{name}</h2>
                  <h3 className="text-sm">{cuisines.join(", ")}</h3>
                  <h4 className="text-sm">{lastMileTravelString}</h4>
                  <h5>{avgRating}</h5>
                </div>
            </div>
    </Link>
  )
}

 export const withPromotedLabel = () => {
  return () => {
    return(
      <div>
        <label>
          Promoted
        </label>
        <RestaurantCard />
      </div>

    )
  }
}

export default RestaurantCard