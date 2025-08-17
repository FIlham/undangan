import { Hono } from 'hono'
import { prettyJSON } from "hono/pretty-json";
import { jwt } from "hono/jwt";
import profile from './controller/profile';
import invite from './controller/invite';
import auth from './controller/auth';
import { connectDB } from './database';
import { verifyAuth } from './helper';
import { JwtTokenExpired, JwtTokenInvalid } from 'hono/utils/jwt/types';

const app = new Hono()

// database initialization
connectDB(Bun.env.DATABASE_URL || "");

// some middlewares
app.use(prettyJSON());
app.use("*", async (c, next) => {
    if (c.req.path.includes("/auth")) return next();
    // await jwt({ secret: Bun.env.ACCESS_TOKEN_SECRET || "accessSecret" })(c, next)
    const token = c.req.header("Authorization")?.split(" ")[1];
    if (token && await verifyAuth(token!, "access")) return next();
    return c.json({ message: "unauthorized" }, 403)
})

app.get('/', (c) => {
    c.status(200)
    return c.json({ message: "Hello Hono!" })
});

// Profile controller
app.route("/profile", profile);

// Invite controller
app.route("/invite", invite);

// Authentication controller
app.route("/auth", auth);

export default app
