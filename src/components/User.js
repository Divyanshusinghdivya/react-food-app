import React from "react"
import { useState } from "react"
const User = (props) => {
const [count,setCount] = useState(3);
const [count2] = useState(2);
    return (
        <div className="user-card">
            <h2>
                Name: {props.name}  
            </h2>
            <h3>Count: {count}</h3>
            <h3>Count2: {count2}</h3> 
            <h3>
                Location: Banglore
            </h3>
            <h4>
                Contact: 6386192132
            </h4>
        </div>
    )
}

export default User;