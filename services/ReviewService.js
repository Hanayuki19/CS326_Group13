import { Ok, Err } from "../result.js";
import {
  getAll,
  save,
  findById,
  updateById,
  deleteById,
} from "../repositories/ReviewRepository.js";

const validateInput = ({ course, rating, comment }) => {
  if (!course || !rating || !comment)
    return Err({
      status: 400,
      message: "course, rating and comment are required",
    });
  const r = Number(rating);
  if (!Number.isInteger(r) || r < 1 || r > 5)
    return Err({
      status: 400,
      message: "rating must be a whole number from 1 to 5",
    });
  return Ok({
    course: course.trim().toUpperCase(),
    rating: r,
    comment: comment.trim(),
  });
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

const isOwner = (review, user) =>
  Boolean(
    user && review.authorId && String(review.authorId) === String(user.id)
  );

const isAdmin = (user) => Boolean(user && user.role === "admin");

export const getReviewById = async (id) => {
  const review = await findById(id);
  if (!review) return Err({ status: 404, message: "Review not found." });
  return Ok(review);
};

export const getReviewForEdit = async (id, user) => {
  if (!user)
    return Err({ status: 401, message: "You must be logged in to do that." });
  const review = await findById(id);
  if (!review) return Err({ status: 404, message: "Review not found." });
  if (!isOwner(review, user))
    return Err({ status: 403, message: "You can only edit your own reviews." });
  return Ok(review);
};

export const updateReview = async (id, data, user) => {
  if (!user)
    return Err({ status: 401, message: "You must be logged in to do that." });
  const review = await findById(id);
  if (!review) return Err({ status: 404, message: "Review not found." });
  if (!isOwner(review, user))
    return Err({ status: 403, message: "You can only edit your own reviews." });

  const result = validateInput(data);
  if (!result.ok) return result;

  const updated = await updateById(id, result.value);
  if (!updated) return Err({ status: 404, message: "Review not found." });
  return Ok(updated);
};

export const deleteReview = async (id, user) => {
  if (!user)
    return Err({ status: 401, message: "You must be logged in to do that." });
  const review = await findById(id);
  if (!review) return Err({ status: 404, message: "Review not found." });
  if (!isOwner(review, user) && !isAdmin(user))
    return Err({
      status: 403,
      message: "You can only delete your own reviews.",
    });

  await deleteById(id);
  return Ok(review);
};
