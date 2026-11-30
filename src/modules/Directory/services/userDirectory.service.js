import UserDirectory from "../../../models/Directory.js";
import cache from "../../../config/redis.js";

const getAllUsersService = async () => {
  const cacheKey = "StudentDirectory";

  const cachedUsers = await cache.get(cacheKey);

  if (cachedUsers) {
    console.log("cache hit")
    return JSON.parse(cachedUsers);
  }

  const users = await UserDirectory.find()
    .sort({ name: 1 })
    .lean();

    console.log("Cache Miss")
    
  await cache.set(cacheKey, JSON.stringify(users), "EX", 2592000);

  return users;
};

export default getAllUsersService;