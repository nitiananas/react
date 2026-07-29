import React from 'react'

const Home = ({greet}) => {
    greet();
    console.log("Home rendering...")
  return (
    <div>
      Home page 
    </div>
  )
}

export default React.memo(Home)
