import React, { useState } from 'react'

const ChangePassword = () => {

 const [cureentPassword, setCurrentPassword] = useState();
 const [newPassword, setNewPassword] = useState();
 const [confirmPassword, setCofirmPassword] = useState();

 const onChangePassword = () => {
    
 }


  return (
    <div className='flex flex-col'>
      <h1 className='flex font-bold m-4 mt-10 justify-center'>Change Password</h1>

      <div className='flex flex-col justify-center w-1/2 mx-auto'>
          <div className="mb-4" >
          <label className="block text-gray-700 font-medium mb-1">Current Password</label>
          <input
            type="password"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">New Password</label>
          <input
            type="password"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">Confirm New Password</label>
          <input
            type="password"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>

        <div>
        <button className='btn btn-primary'
        onClick={onChangePassword}>Change Password</button>
      </div>
      </div>

      
    </div>
  )
}

export default ChangePassword
