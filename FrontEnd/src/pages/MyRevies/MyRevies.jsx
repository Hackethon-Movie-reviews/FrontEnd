import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../constant";
import { useNavigate } from "react-router-dom";

const MyReviews = () => {
  const [reviews, setReviews] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getMyReviews();
  }, []);

  const getMyReviews = async () => {
    try {
      const res = await axios.get(BASE_URL + "review/my", {
        headers: {
          token: localStorage.getItem("token"),
        },
      });

      setReviews(res.data.data || []);
      console.log("My Reviews:", res.data.data);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  const deleteReview = async (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;

    try {
      await axios.delete(BASE_URL + `review/${id}`, {
        headers: { token: localStorage.getItem("token") },
      });

      setReviews(reviews.filter((r) => r.id !== id));
      alert("Review deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  if (reviews.length === 0) {
    return <h1 className="text-center mt-10">No reviews yet.</h1>;
  }

  return (
    <div className="flex flex-col">
      <h1 className="flex font-bold m-4 mt-10 justify-center">My Reviews</h1>

      <div className="mx-auto w-3/4">
        {reviews.map((review) => (
          <div className="card w-75 mb-4 shadow" key={review.id}>
            <div className="card-body">

              <h5 className="card-title text-xl font-bold">
                {review.movie_title}
              </h5>

              <p className="card-text text-gray-600">
                {review.review}
              </p>

              <p className="text-sm text-gray-500">
                Rating: <b>{review.rating}/10</b>
              </p>

              <div className="flex mt-3">
                {/* Edit Review */}
                <button
                  className="btn btn-primary m-2"
                  onClick={() => navigate(`/home/editreview/${review.id}`)}
                >
                  Edit
                </button>

                {/* Share Review */}
                <button
                  className="btn btn-success m-2"
                  onClick={() =>
                    navigator.clipboard.writeText(
                      `Check out my review for ${review.movie_title}: ${review.review}`
                    )
                  }
                >
                  Share
                </button>

                {/* Delete Review */}
                <button
                  className="btn btn-warning m-2"
                  onClick={() => deleteReview(review.id)}
                >
                  Delete
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyReviews;
