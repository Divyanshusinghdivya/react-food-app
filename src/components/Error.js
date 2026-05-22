import React from 'react'
import { useRouteError } from 'react-router-dom'

const Error = () => {
    const err = useRouteError();
    console.log(err);
  return (
    <>
      <h2>
        Ops !!!
        Something went wrong
   
        {err.status}: {err.statusText}
      </h2>
    </>
  )
}

export default Error