import mongoose from "mongoose";
import { InvitationModel, UserModel } from "../types";

export const User = mongoose.model("User", new mongoose.Schema<UserModel>({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true, select: false },
}));

export const Invite = mongoose.model("Invite", new mongoose.Schema<InvitationModel>({
    title: { type: String, required: true },
    address: { type: String, required: true },
    bride: { type: String, required: true },
    groom: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: String, required: true },
    invitationExpire: { type: String, required: true },
}));