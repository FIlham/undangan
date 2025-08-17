import { zValidator } from "@hono/zod-validator";
import { getCookie, setCookie } from "hono/cookie";
import { Context, Hono } from "hono";
import z from "zod";
import { User } from "../database/model";
import { findUserByToken, generateAuthToken, validateError } from "../helper";
import ms = require("ms");
import { userSchema } from "../types/schema";

const auth = new Hono();

const registerSchema = userSchema;
const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(5)
});

auth.post("/login", zValidator("json", loginSchema, validateError), async (c) => {
    const json = c.req.valid("json");
    if (!json) return;

    try {
        const user = await User.findOne(json, "name").exec();
        if (!user) return c.json({ message: "user not found" }, 404);
        const accessToken = await generateAuthToken(user, "access", ms("20m"));
        const refreshToken = await generateAuthToken(user, "refresh", ms("7d"));

        setCookie(c, "refresh", refreshToken, {
            httpOnly: true,
            secure: true,
            maxAge: ms("7d") / 1000,
        });

        return c.json({ message: "login success", data: accessToken });
    } catch (error) {
        console.log(error);
        return c.json({ message: "unable to login user" }, 500);
    }
});

auth.post("/register", zValidator("json", registerSchema, validateError), async (c) => {
    const json = c.req.valid("json");
    if (!json) return;

    try {
        await User.create(json);
        return c.json({ message: "success to register user", data: json }, 201);
    } catch (error) {
        console.log(error);
        return c.json({ message: "unable to register user" }, 500);
    }
});

auth.get("/token", async (c) => {
    const token = getCookie(c, "refresh") || "";
    try {
        const user = await findUserByToken(token, "refresh");
        if (!user) throw new Error("no user that signed with that token");
        const newAccessToken = await generateAuthToken(user, "access", ms("20m"))
        return c.json({ message: "success to get new access token", data: newAccessToken }, 200);
    } catch (error) {
        return c.json({ message: "unauthorized" }, 403);
    }
})

export default auth