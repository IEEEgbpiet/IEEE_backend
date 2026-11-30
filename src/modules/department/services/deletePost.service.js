import DepartmentPost from "../../../models/DepartmentPost.js";
import { deleteFromCloudinary } from "../../../config/cloudinary.js";
import { deleteCache } from "./cache.service.js";

const deletePostService = async (id) => {
  const post = await DepartmentPost.findOne({
    postId: id,
  });

  if (!post) {
    throw new Error("Post not found");
  }

  if (post.image?.publicId) {
    await deleteFromCloudinary(post.image.publicId);
  }

  await DepartmentPost.deleteOne({
    postId: id,
  });

  // Cache invalidation
  await deleteCache("department:posts");
  await deleteCache(`department:${post.branch}:admin`);

  return post;
};

export { deletePostService };