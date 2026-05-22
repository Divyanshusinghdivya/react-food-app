import ItemList from "./ItemList";
import { useState } from "react";
const FoodOptionsCard = ({ optionData, showitems, setshowitems }) => {
  // Guard: if optionData or its nested card is missing, render nothing
  if (!optionData?.card?.itemCards) return null;

  console.log("FoodOptionsCardprops", optionData.card);

  return (
    <div className="w-6/12 bg-gray-50 shadow-lg mx-auto my-2 p-4">
      <div className="cursor-pointer" onClick={setshowitems}>
        <span className="font-bold">
          {optionData.card.title} ({optionData.card.itemCards.length})
        </span>
        <span className="flex justify-end cursor-cell">⬇️</span>
      </div>
      {showitems && <ItemList itemdata={optionData.card.itemCards} />}
    </div>
  );
};

export default FoodOptionsCard;