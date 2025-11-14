import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../../constant";

const GiveReview = () => {
  const { id } = useParams(); // movie id from URL
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [rating, setRating] = useState(1);
  const [review, setReview] = useState("");

 

   

  const submitReview = async () => {
    try {
      await axios.post(
        BASE_URL + "review",
        {
          movie_id: id,
          rating,
          review,
        },
        { headers: { token: localStorage.getItem("token") } }
      );

      alert("Review submitted successfully!");
      navigate("/home/allmovies");
    } catch (error) {
      console.error("Error submitting review:", error);
    }
  };

//   if (!movie) return <h1 className="text-center mt-10">Loading...</h1>;

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 border rounded shadow bg-white">
     
        <h1>Create Review for this movie</h1>
  
      <label className="block text-gray-700 font-medium mb-2">Rating (1–10)</label>
      <input
        type="number"
        min="1"
        max="10"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        className="w-full border rounded px-3 py-2 mb-4"
      />

      {/* Review */}
      <label className="block text-gray-700 font-medium mb-2">Your Review</label>
      <textarea
        rows="5"
        value={review}
        onChange={(e) => setReview(e.target.value)}
        className="w-full border rounded px-3 py-2 mb-6"
        placeholder="Write your thoughts about this movie..."
      ></textarea>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={submitReview}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
        >
          Submit Review
        </button>

        <button
          onClick={() => navigate("/home/allmovies")}
          className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default GiveReview;
