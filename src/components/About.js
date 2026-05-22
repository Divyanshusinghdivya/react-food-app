import React from 'react'
import User from './User'
import UserClass from './UserClass'
// import UserContext from '../utils/UserContext'

const About = () => {
  return (
    <>
        <div>
            <h1>

              Logged In User
                {/* <UserContext.Consumer>
                {(data) => console.log()}
                </UserContext.Consumer> */}

            </h1>
            <h3>
              This is the About Page
            </h3>

            {/* <User name="Divyanshu (function)"/> */}
            <UserClass name="Divyansshu (class based)" as="deharadun class"/>
        </div>
    </>
  )
}

export default About