import axios from "axios";
import React, { useEffect, useState } from "react";
import { BASE_URL } from "../../constant";
import { useNavigate } from "react-router-dom";

const AllMovie = () => {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllMovies();
  }, []);

  const onReview = (movieId) => {
    navigate(`/home/givereview/${movieId}`);
  };

  const getAllMovies = async () => {
    try {
      const res = await axios.get(BASE_URL + "movies", {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      setMovies(res.data.data);
    } catch (err) {
      console.error("Error loading movies:", err);
    }
  };

  const placeholder = "https://via.placeholder.com/300x200?text=No+Image";

  if (movies.length === 0) return <h1>Loading...</h1>;

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold text-center mb-5">All Movies</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {movies.map((movie) => (
          <div key={movie.id} className="card shadow-md border rounded p-4 bg-white">
            
            <img
              src={movie.image_url || placeholder}
              alt={movie.title}
              className="w-full h-56 object-cover rounded"
            />

            <h2 className="text-lg font-bold text-2xl mt-3">{movie.title}</h2>

            <p className="text-gray-600 text-sm mt-1">
              {movie.description || "No description available."}
            </p>

            <p className="text-gray-500 text-xs mt-2">
              Release Date: {movie.release_date ? movie.release_date.split("T")[0] : "N/A"}
            </p>

            <button
              onClick={() => onReview(movie.id)}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded w-full"
            >
              Review this movie
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllMovie;
