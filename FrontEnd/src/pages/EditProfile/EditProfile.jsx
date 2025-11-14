import React from 'react'

const EditProfile = () => {


   return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 to-purple-200 p-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-8">
          Edit Profile
        </h1>

        <div className="flex ">
            <div className="mb-4 mr-2">
          <label className="block text-gray-700 font-medium mb-1">First Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>

        <div className="mb-4 ml-2">
          <label className="block text-gray-700 font-medium mb-1">Last Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">Email</label>
          <input
            type="email"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">Mobile Number</label>
          <input
            type="number"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>

         <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">Date of Birth</label>
          <input
            type="date"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder=""
          />
        </div>

        <div>
            <button className='btn btn-primary w-full'> 
                Save Changes
            </button>
        </div>
       
      </div>
         
        

    </div>
  );
}

export default EditProfile
