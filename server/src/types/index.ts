import * as z from "zod/v4";
import { invitationSchema, userSchema } from "./schema";

export type UserModel = z.infer<typeof userSchema>;

export type InvitationModel = z.infer<typeof invitationSchema>;