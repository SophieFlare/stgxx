import React from 'react'
import Navbar from "../layouts/Navbar"
import Hero from "./Hero"
import About from "./About"
import NetworkMap from "./NetworkMap"
const ITSupport = ({ setMpt }) => {

return (
    <div><Navbar setMpt={setMpt} />
    <div className='bg-terminal'>
         <Hero/>
    
      <NetworkMap />
      
    </div>
 </div>
  )
}

export default ITSupport