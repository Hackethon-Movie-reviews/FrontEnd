import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from 'axios'
import { BASE_URL } from "../../constant";

export default function Login() {
   
  const [email , setEmail] = useState("")
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  
  

  const handleLogin = async () => {
    if (!email || !password) {
      toast.warning("all field required")
      return ;
    }
    
     const body = {
        email : email,
        password : password,
      
            }

      const res = await axios.post(BASE_URL + "user/login", body);
   
      if (res.data.status == "success"){
            // navigate("/");
            console.log(res.data.data.token);

            localStorage.setItem("token", res.data.data.token)
            localStorage.setItem("firstName", res.data.data.last_name)
            localStorage.setItem("lastName", res.data.data.first_name)

            toast.success("Sign in Successfull !!");
            navigate("/home")

      }
      else {
        toast.error("something went wrong !!!");
      }

  }



  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 to-purple-200 p-4">

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-md p-8">
          
         
          <h1 className="text-4xl font-extrabold text-center 
            bg-gradient-to-r from-indigo-500 to-purple-500 
            bg-clip-text text-transparent mb-8">
            Login
          </h1>

    
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              onChange={e => setEmail(e.target.value)}
              type="email"
              className="w-full border border-gray-300 rounded-lg p-3 
              focus:ring-2 focus:ring-indigo-400 outline-none"
              placeholder="Enter Email"
            />
          </div>

     
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-1">Password</label>
            <input
            onChange={e => setPassword(e.target.value)}
              type="password"
              className="w-full border border-gray-300 rounded-lg p-3 
              focus:ring-2 focus:ring-indigo-400 outline-none"
              placeholder="Enter Password"
            />
          </div>

     
          <div className="flex justify-center gap-4">
            <button className="btn btn-success w-full" 
              onClick={handleLogin}>
              
              Login
            </button>
          
          </div>
        </div>

        <div className='m-3 p-3'>
     
          Don't have an account yet? <Link to='/register'>Sign Up</Link>
        </div>
      </motion.div>

    </div>
  );
}