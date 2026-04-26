import React from 'react'
import Navbar from "../layouts/Navbar"
import Hero from "./Hero"
import About from "./About"
import NetworkMap from "./NetworkMap"
import OSI from "./OSI"
import Ftr from '../layouts/Ftr'
import StarsBgIT from '../atoms/StarsBgIT'

const ITSupport = ({ setMpt }) => {

return (
    <div><Navbar setMpt={setMpt} />
    <div className='bg-terminal relative'>
        
         
         <StarsBgIT/> <Hero/>
    
      <NetworkMap /></div>
   <Ftr/>
    
 </div>
  )
}

export default ITSupport