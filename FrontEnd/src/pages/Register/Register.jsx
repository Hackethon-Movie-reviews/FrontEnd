import React, { useState } from "react";
import { data, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { BASE_URL } from "../../constant";
import axios from 'axios'


const Register = () => {

    const [first_name, setfirst_name] = useState("om");
    const [last_name, setlast_name] = useState("mm");
    const [email, setEmail] = useState("omkarrewf");
    const [password, setPassword] = useState("test");
    const [phone, setPhone] = useState("8874454122")
    const [birth, setBirth] = useState("2003-05-06");
    const [confirmPassword, setConfirmPassword] = useState("test")
    const navigate = useNavigate();




    const handleSignUp = async () => {



      console.log(first_name)
      console.log(last_name)
      console.log(email)
      console.log(password)
      console.log(birth);

      if (!first_name || !last_name || !email || !password || !birth || !phone) {
        toast.warning("All Field Required")
        return;
      }

      if (password !== confirmPassword){
        toast.warning("password and confirm password should be same")
        return;
      }

      const body = {
        first_name : first_name,
        last_name : last_name,
        email : email,
        password : password,
        birth : birth,
        phone : phone
            }

   

      const res = await axios.post(BASE_URL + "user/register", body);
      console.log(res)
      console.log(res.data);
      if (res.data.status == "success"){
            navigate("/");
            toast.success("Sign up Successfull !!");
      }
      else {
        toast.error("something went wrong !!!");
      }

    
              // toast.success('login successful')
              
    //             const response = await axios.get(url, {
    //   headers: {
    //     token: localStorage.getItem('token'),
    //   },
    // })

    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 to-purple-200 p-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-8">
          Sign up
        </h1>

        <div className="flex ">
            <div className="mb-4 mr-2">
          <label className="block text-gray-700 font-medium mb-1">First Name</label>
          <input
             onChange={(e) => setfirst_name(e.target.value)}
            type="text"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>

        <div className="mb-4 ml-2">
          <label className="block text-gray-700 font-medium mb-1">Last Name</label>
          <input
            onChange={e => setlast_name(e.target.value)}
            type="text"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">Email</label>
          <input
          onChange={e => setEmail(e.target.value)}
            type="email"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">Mobile Number</label>
          <input
          onChange={e => setPhone(e.target.value)}
            type="number"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>

         <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">Date of Birth</label>
          <input
          onChange={e => setBirth(e.target.value)}
            type="date"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-1">Password</label>
          <input
          onChange={e => setPassword(e.target.value)}
            type="password"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-1"> Confirm Password</label>
          <input
            onChange={e => setConfirmPassword(e.target.value)}
            type="password"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>

        <div className="flex justify-center gap-4">
          <button className="btn btn-success w-full"
             onClick={handleSignUp}>
              Sigh up
          </button>
         
        </div>

         <div className="mt-3 p-1">
            <p>
                Already Have an Account ? <Link to="/">Sign in</Link>
            </p>
         </div>
      </div>
         
        

    </div>
  );
};

export default Register;