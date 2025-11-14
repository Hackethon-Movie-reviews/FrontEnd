import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../constant";

const AllReviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchAllReviews();
  }, []);

  const fetchAllReviews = async () => {
    try {
      const res = await axios.get(BASE_URL + "review/", {
        headers: {
          token: localStorage.getItem("token"),
        },
      });

      setReviews(res.data.data || []);
      console.log("All Reviews:", res.data.data);
    } catch (error) {
      console.error("Error loading reviews:", error);
    }
  };

  if (reviews.length === 0) {
    return <h1 className="text-center mt-10">No reviews found.</h1>;
  }

  return (
    <div className="flex flex-col">
      <h1 className="flex font-bold text-2xl m-4 mt-10 justify-center">
        All Reviews
      </h1>

      <div className="mx-auto w-3/4">
        {reviews.map((review) => (
          <div className="card w-75 mb-4 shadow" key={review.id}>
            <div className="card-body">

              {/* Movie Title */}
              <h5 className="card-title text-xl font-bold text-blue-700">
                {review.movie_title}
              </h5>

              {/* Reviewer */}
              <p className="text-gray-600 text-sm mb-2">
                Reviewed by: <b>{review.username}</b>
              </p>

              {/* Review Text */}
              <p className="card-text text-gray-700">{review.review}</p>

              {/* Rating */}
              <p className="text-sm text-gray-500 mt-2">
                Rating: <b>{review.rating}/10</b>
              </p>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllReviews;
