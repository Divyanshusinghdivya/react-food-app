

// import React from 'react'
const CartList = (props) => {
    console.log("cartData0",props);
    return (
        <>

          {/* {
           cartData((data,index) => (
              <div key={index} className="cart-item">
                <h4>{data.name}</h4>


              </div>
           ))
          } */}
          {
            props.cartData.map((cardData, index) => (
             <div  key={index} className="w-full flex justify-center items-center py-6">
                <div
                   
                    className="w-80 bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:shadow-2xl transition duration-300"
                  >
                    <h4 className="text-xl font-semibold text-gray-800 mb-2">
                      {cardData.name}
                    </h4>

                    <p className="text-2xl font-bold text-green-600">
                      ₹{cardData.price}
                    </p>

                    <button className="mt-4 px-5 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition">
                      Add to Cart
                    </button>
                </div>
              </div>
            ))
          }
        </>
    )
}

export default CartList;