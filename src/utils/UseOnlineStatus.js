// import { useEffect, useState } from "react";

// const UseOnlineStatus = () => {
//     const [onlineStatus,setOnlinestatus]=   useState(true)
//     useEffect(() => {
    
//        window.addEventListener("offline", () => {
//             setOnlinestatus(false);
//        })
//        window.addEventListener("online",() => {
//         setOnlinestatus(true);
//        })

//         return onlineStatus ;
//     },[])

// }


// export default UseOnlineStatus ;

import { useEffect, useState } from "react";

const UseOnlineStatus = () => {
    const [onlineStatus,setOnlinestatus] = useState(true)

    useEffect(() => {

       const handleOffline = () => {
            setOnlinestatus(false);
       }

       const handleOnline = () => {
            setOnlinestatus(true);
       }

       window.addEventListener("offline", handleOffline)
       window.addEventListener("online", handleOnline)

       // ⭐ yaha change — cleanup function return karo
       return () => {
            window.removeEventListener("offline", handleOffline)
            window.removeEventListener("online", handleOnline)
       }

    },[])

    return onlineStatus;   
}

export default UseOnlineStatus;