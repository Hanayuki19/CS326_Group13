import { Ok, Err } from "../result.js";
import { getAll, save } from "../repositories/ReviewRepository.js";

const validateInput = ({ course, rating, comment }) => {
  if (!course || !rating || !comment)
    return Err({ status: 400, message: "course, rating and comment are required" });
  const r = Number(rating);
  if (!Number.isInteger(r) || r < 1 || r > 5)
    return Err({ status: 400, message: "rating must be a whole number from 1 to 5" });
  return Ok({ course: course.trim().toUpperCase(), rating: r, comment: comment.trim() });
};

export const getReviews = async () => await getAll();

// user is the logged-in account; its username is stored as the author.
export const createReview = async (data, user) => {
  const result = validateInput(data);
  if (!result.ok) return result;
  // const reviews = await getAll();
  // const id = reviews.length ? Math.max(...reviews.map((r) => r.id)) + 1 : 1;
  // reviews.push(review);
  const author = user ? { author: user.Username, authorId: user.id } : {};
  const review = await save({ ...result.value, ...author });
  return Ok(review);
};
