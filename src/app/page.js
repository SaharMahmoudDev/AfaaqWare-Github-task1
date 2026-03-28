

import React from 'react'
import Navbar from '../components/organisms/Navbar'
import HomeSection from '../components/organisms/HomeSection'

const Page=()=>{
  return (
    <div className='bg-white  min-h-screen flex flex-col '>
  <Navbar/>
  <HomeSection/>
    </div>
  )
}

export default Page