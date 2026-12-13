// import { readFile, writeFile } from "fs/promises";
// const DATA_FILE = "reviews.json";
import mongoose from "mongoose";

// export const getAll = async () => {
//   try {
//     const data = await readFile(DATA_FILE, "utf-8");
//     return JSON.parse(data);
//   } catch (error) {
//     return [];
//   }
// };

// export const save = async (reviews) =>
//   writeFile(DATA_FILE, JSON.stringify(reviews, null, 2));

const ReviewSchema = new mongoose.Schema(
  {
    course: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
    // Not required: reviews written before authors were recorded have none.
    author: { type: String },
    authorId: { type: String },
  },
  { timestamps: true }
);

const Reviews = mongoose.model("Review", ReviewSchema);
const toReview = (doc) => (doc ? { ...doc, id: String(doc._id) } : null);

export const getAll = async () =>
  Reviews.find().sort({ createdAt: -1, _id: -1 }).lean();
export const save = async (data) => (await Reviews.create(data)).toObject();
export const findById = async (id) => Reviews.findById(id).lean();
export const updateById = async (id, data) =>
  Reviews.findByIdAndUpdate(id, data, { new: true }).lean();
export const deleteById = async (id) => Reviews.findByIdAndDelete(id).lean();
