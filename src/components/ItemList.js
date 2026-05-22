import { addItem } from "../utils/cartSlice"
import { useDispatch } from "react-redux"

//console.log(itemData)

const ItemList = ({itemdata}) => {
    const dispatch = useDispatch();
    console.log("itesm",itemdata)
    const handleAddItems = (item) => {
        console.log("before dispatcj",item)
        dispatch(addItem(item));
    }
   return(
        <>
            <div>
                {itemdata.map(item =>(
                    <div key ={item.card.info.id} className="p-2 bg-gray-100 m-2 ">
                        <div>
                            <span className="font-bold">{item.card.info.name}</span> - ₹{item.card.info.price}
                        </div>
                         <p className="text-xs">
                               {item.card.info.description}
                        </p>
                            <div>
                               <button className="bg-black mx-3 rounded-2xl text-white px-3 py-1 cursor-pointer"
                                    onClick={() => handleAddItems({
                                            id: item.card.info.id,
                                            name: item.card.info.name,
                                            price: item.card.info.price
                                    })}
                               >
                                   Add+
                               </button>
                            </div>
                    </div>
                    
                ))}
                
            </div>
        </>
   ) 
}

export default ItemList ;