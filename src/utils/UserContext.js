import {createContext} from 'react'
const UserContext = createContext({
  loggedInuser: {
    name: "Default User",
    email: "dummy@gmail.com",
  },
}); 

UserContext.displayName = "UserContext";

export default UserContext;