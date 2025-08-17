import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { invitationSchema } from "../types/schema";
import { validateError } from "../helper";
import { Invite } from "../database/model";

const invite = new Hono();

invite.post("/create", zValidator("json", invitationSchema, validateError), async (c) => {
    try {
        const body = c.req.valid("json");

        const date = new Date(body.date);
        const invitationExpire = new Date(date.setDate(date.getDate() + 3)).toISOString(); // set invitation expire after 3 days of event
        const data = {
            ...body,
            invitationExpire
        }
        const insert = await Invite.insertOne(data);
        return c.json({ message: "success create invitation", data: insert }, 201);
    } catch (error) {
        console.log(error);
        return c.json({ message: "unable to create invitation" }, 500);
    }
});

invite.get("/:id", async (c) => {
    const id = c.req.param("id");
    if (!id) return;

    try {
        const invite = await Invite.findById(id).exec();
        if (!invite) return c.json({ message: "invitation not found" }, 404);
        return c.json({ message: "success get invitation", data: invite }, 200);
    } catch (error) {
        console.log(error);
        return c.json({ message: "unable get invitation" }, 500);
    }
});

export default invite;