import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

    const onLogout = () => {
          localStorage.removeItem("token");
            localStorage.removeItem("firstName")
            localStorage.removeItem("lastName")
            navigate("/");

    }

  return (
    <nav className="bg-[#2b2f33] shadow-md">
      <div className="container mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/home/properties"
          className="text-white text-xl font-semibold hover:text-gray-300 transition"
        >
          Movie Reviews
        </Link>

        {/* Menu Section */}
        <div className="flex items-center space-x-10">

          {/* LEFT ITEMS */}
          <div className="flex items-center space-x-6">
            <Link className="text-gray-300 hover:text-white transition" to="/home/allmovies">
              All Movies
            </Link>

            <Link className="text-gray-300 hover:text-white transition" to="/home/myreview">
              My Reviews
            </Link>

            <Link className="text-gray-300 hover:text-white transition" to="#">
              Shared With Me
            </Link>

            <Link className="text-gray-300 hover:text-white transition" to="/home/allreview">
              All Reviews
            </Link>
          </div>

          {/* RIGHT ITEMS */}
          <div className="flex items-center space-x-6 border-l border-gray-600 pl-6">
            <Link className="text-gray-300 hover:text-white transition" to="/home/editprofile">
              Edit Profile
            </Link>

            <Link className="text-gray-300 hover:text-white transition" to="/home/changepassword">
              Change Password
            </Link>

           <button
  className="text-yellow-400 hover:text-yellow-300 font-medium transition"
  onClick={onLogout}
>
  Logout
</button>

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
