import { decode, sign, verify } from "hono/jwt"
import ms = require("ms")
import { User } from "../database/model";
import { Context } from "hono";

export type TypeJWT = "access" | "refresh";

export const generateAuthToken = async (data: any, type: TypeJWT, expired = ms("5m")) => {
    const exp = Math.floor(Date.now() / 1000) + (expired / 1000)
    return sign({ ...data, exp }, (type == "access" ? Bun.env.ACCESS_TOKEN_SECRET : Bun.env.REFRESH_TOKEN_SECRET) || `${type}Secret`)
}

export const verifyAuth = async (authToken: string, type: TypeJWT) => {
    try {
        const valid = await verify(authToken, (type == "access" ? Bun.env.ACCESS_TOKEN_SECRET : Bun.env.REFRESH_TOKEN_SECRET) || `${type}Secret`);
        return !!valid;
    } catch (error) {
        return false;
    }
}

export const findUserByToken = async (token: string, type: TypeJWT) => {
    try {
        const valid = await verifyAuth(token, type);
        if (valid) {
            const data = await decode(token).payload._doc || {};
            const user = await User.findOne(data).exec();
            if (user) return user;
        }
    } catch (error) {
        console.log(error)
    }
}

export const generateInvitationId = (length: number = 12): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};

export const validateError = (result: any, c: Context) => {
    if (!result.success) {
        return c.json({ message: "Invalid data" }, 400);
    }
}