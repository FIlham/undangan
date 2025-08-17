import { Hono } from "hono";
import { User } from "../database/model";
import { findUserByToken, verifyAuth } from "../helper";

const profile = new Hono();

profile.get("/me", async (c) => {
    try {
        const token = c.req.header("Authorization")?.split(" ")[1] || "";
        const user = await findUserByToken(token, "access");
        if (user) {
            return c.json({ message: "success get current profile", data: user });
        } else {
            return c.json({ message: "profile not found" }, 404);
        }
    } catch (error) {
        console.log(error);
        return c.json({ message: "internal server error" })
    }
})

profile.get("/:id", async (c) => {
    try {
        const { id } = c.req.param();
        const profile = await User.findById(id);
        if (!profile) {
            return c.json({ message: "profile not found" }, 404);
        } else {
            return c.json({ message: "success get profile", data: profile })
        }
    } catch (error) {
        console.log(error);
        return c.json({ message: "internal server error" }, 500);
    }
});

export default profile;