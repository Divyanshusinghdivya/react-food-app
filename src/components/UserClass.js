import React from "react";

class UserClass extends React.Component{

    constructor(props){
        super(props);
        console.log(props);
        this.state = {
           count: 0,
            userInfo: {} 
        };
    }
    async componentDidMount(){
        console.log("componenetdidmount  be called");
       const data =  await fetch("https://api.github.com/users/akshaymarch7");
       const json =  await  data.json();
       console.log("json",json);

       this.setState({
        userInfo : json
       })
       console.log(json);
    }
    componentDidUpdate(){
        console.log("componenet did update called")
    }
    componentWillUnmount(){
        console.log("component will unmount will called");
    }

   render() {
console.log("here");
    const {name,location} = this.state.userInfo;
        return(

          <div className="user-card">
                <h2>
                    Name:{name}
                </h2>
            
                <h3>
                    Location: {location}
                </h3>
                <h4>
                    Contact: 6386192132
                </h4>
          </div>  
        );
   }
}

export default UserClass;