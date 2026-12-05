import session from "express-session";
import {createClient} from "redis";
import {RedisStore} from "connect-redis";

const redisClient = createClient({url: process.env.REDIS_URL ?? "redis://localhost:6379"});
redisClient.on("error", (err) => console.error("Redis error:", err));
await redisClient.connect();

export const sessionMiddleware = session({
    store: new RedisStore({ client: redisClient }),
    secret: process.env.SESSION_SECRET ?? "dev-secret",
    name: "client_session",
    resave: false,
    saveUninitialized: false,
    rolling: true,
    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60,
    }
})