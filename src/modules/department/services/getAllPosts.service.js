import DepartmentPost from "../../../models/DepartmentPost.js";
import { setCache, getCache } from "./cache.service.js";

const getAllPostsService = async (dep, admin = false) => {
  const query = dep ? { branch: dep } : {};

  let cacheKey;

  if (admin == false) {
    cacheKey = "department:posts";
  } else {
    cacheKey = `department:${dep}:admin`;
  }

  const cachedPosts = await getCache(cacheKey);
  
  if (cachedPosts) {

    return cachedPosts;
  }

  if (admin !== "true") {
    query.visibilityStatus = { $ne: false };
  }

  const posts = await DepartmentPost.find(query).sort({ createdAt: -1 });
  await setCache(cacheKey, posts, 2592000);
  return posts;
};

export { getAllPostsService };
