import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL, {
    maxRetriesPerRequest: 3,

    retryStrategy(times) {
        const delay = Math.min(times * 500, 5000);
        return delay;
    },

    enableReadyCheck: true,
});

redis.on("connect", () => {
    console.log("Redis connecting...");
});

redis.on("ready", () => {
    console.log("Redis connection established");
});

redis.on("error", (err) => {
    console.error("Redis Error:", err.message);
});

redis.on("reconnecting", () => {
    console.log("Redis reconnecting...");
});

export default redis;