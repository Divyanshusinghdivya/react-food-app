
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import { mockMenu } from "../utils/constants";
import { foodoptions } from "../utils/foodoptions";
import FoodOptionsCard from "./FoodOptionsCard";


const Resaturantmenu = () => {
  const { resId } = useParams();
  //const restaurant1 = useResturantMenu();
  // console.log("foodoptions",foodoptions);
  const [foodoptionsData,setFoodOptionsData] = useState(foodoptions);
const [showitems, setshowitems] = useState(null);

const handleToggle = (index) => {
  setshowitems((prev) => (prev === index ? null : index));
};

    useEffect(() => {
      console.log("here");
      setFoodOptionsData(foodoptions);
    }, []);
    console.log("foodoptionsData", foodoptionsData);
         const categories = foodoptionsData?.data?.cards?.[0]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter((c) => c.card?.["card"]?.["@type"] == "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory");
     console.log("category",categories);
  // console.log("foodoptions",foodoptions);
  const restaurant1 = mockMenu[resId];
  if (!restaurant1) {
    return <h1>No Restaurant Found</h1>;
  }
  return (
    <div className="p-5">

      <h1 className="text-3xl font-bold">
        {restaurant1.name}
      </h1>

      <h3>
        {restaurant1.cuisines.join(", ")}
      </h3>

      <h3>
        ⭐{restaurant1.avgRating}
      </h3>

      <h2 className="text-2xl font-bold mt-5">
        Menu
      </h2>

      {
        restaurant1.items.map((item) => (
          <div
            key={item.id}
            className="border-b-2 p-3"
          >
            <h3>{item.name}</h3>

            <p>₹ {item.price}</p>
          </div>
        ))
      }
     <div>
  {categories.length > 0 ? (
    categories.map((category, index) => (
      <FoodOptionsCard
        key={category.card.card.categoryId}
        optionData={category.card}
        showitems={index === showitems}   // simplified — no need for ternary
        setshowitems={() => handleToggle(index)}
      />
    ))
  ) : (
    <p>No categories found</p>  // or null if you want nothing
  )}
</div>

    </div>
  );
};

export default Resaturantmenu;