

import React from 'react'
import Navbar from '../components/organisms/Navbar'
import HomeSection from '../components/organisms/HomeSection'
import Footer from '../components/organisms/Footer'

const Page=()=>{
  return (
    <div className='bg-white  min-h-screen flex flex-col '>
  <Navbar/>
  <HomeSection/>
  <Footer/>
    </div>
  )
}

export default Page