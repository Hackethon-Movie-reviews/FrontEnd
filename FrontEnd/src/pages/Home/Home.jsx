import React from 'react'
import Navbar from '../../component/Navbar'
import { Outlet, useNavigate } from 'react-router-dom'

const Home = () => {

   const navigate = useNavigate();

   
   


  return (
    <div>
      <Navbar />

      <Outlet />
    </div>
  )
}

export default Home
