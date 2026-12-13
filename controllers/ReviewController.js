import mongoose from "mongoose";
import * as reviewService from "../services/ReviewService.js";

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

export const list = async (req, res) => {
  const Reviews = await reviewService.getReviews();
  res.render("reviews", { title: "Course Reviews", Reviews });
};

export const create = async (req, res) => {
  const result = await reviewService.createReview(req.body, req.user);
  if (!result.ok) {
    // htmx routes 4xx bodies into #status (see partials/head.ejs).
    return res.status(result.error.status).send(result.error.message);
  }

  res.render("partials/review_row", {
    entry: result.value,
    status: "Review added.",
  });
};

export const editForm = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).send("Invalid ID");
  }
  const result = await reviewService.getReviewForEdit(id, req.user);
  if (!result.ok) {
    return res.status(result.error.status).send(result.error.message);
  }
  res.render("partials/review_edit", { entry: result.value });
};

export const row = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).send("Invalid ID");
  }
  const result = await reviewService.getReviewById(id);
  if (!result.ok) {
    return res.status(result.error.status).send(result.error.message);
  }
  res.render("partials/review_row", {
    entry: result.value,
    status: "Edit cancelled.",
  });
};

export const update = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).send("Invalid ID");
  }
  const result = await reviewService.updateReview(id, req.body, req.user);
  if (!result.ok) {
    return res.status(result.error.status).send(result.error.message);
  }
  res.render("partials/review_row", {
    entry: result.value,
    status: "Review saved.",
  });
};

export const remove = async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).send("Invalid ID");
  }
  const result = await reviewService.deleteReview(id, req.user);
  if (!result.ok) {
    return res.status(result.error.status).send(result.error.message);
  }
  res.render("partials/status_oob", { status: "Review deleted." });
};
