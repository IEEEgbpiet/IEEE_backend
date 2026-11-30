import DepartmentPost from "../../../models/DepartmentPost.js";
import { deleteCache } from "./cache.service.js";

const toggleVisibilityService = async (id, visibilityStatus) => {
  const post = await DepartmentPost.findOneAndUpdate(
    { postId: id },
    { visibilityStatus },
    { new: true },
  );

  if (!post) {
    throw new Error("Post not found");
  }

  // Cache invalidation
  await deleteCache("department:posts");
  await deleteCache(`department:${post.branch}:admin`);

  return post;
};

export { toggleVisibilityService };
