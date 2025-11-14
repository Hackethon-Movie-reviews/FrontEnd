import { useState } from 'react'
import { ToastContainer } from 'react-toastify'
import React from 'react'
import './App.css'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import ChangePassword from './pages/ChangePassword/ChangePassword'
import AllMovie from './pages/AllMovies/AllMovie'
import EditProfile from './pages/EditProfile/EditProfile'
import MyRevies from './pages/MyRevies/MyRevies'
import AllRevies from './pages/AllRevies/AllRevies'
import GiveReview from './pages/GiveRevies/GiveReview'

function App() {


  const token = localStorage.getItem("token")
  console.log(token);
  return (
     <div>
       <Routes>
         <Route path='/' 
            element={<Login />}
            />
          

        <Route path='register'
          element={<Register />}/>

          <Route path="home/"
            element={token ? <Home /> : <Navigate to="/" /> } >
              <Route path='changepassword' element={<ChangePassword />}/>
              <Route path='allmovies' element={<AllMovie />} />
              <Route path='editprofile' element={<EditProfile />} />
               <Route path='myreview' element={<MyRevies />} />
               <Route path="allreview" element={<AllRevies />} />
               <Route path='givereview/:id' element={<GiveReview />} />

              
             </Route>


       

       </Routes>
        
      
         <ToastContainer />
      </div>
  )
}

export default App
