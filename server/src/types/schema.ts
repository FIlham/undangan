import * as z from "zod/v4";

export const userSchema = z.object({
    name: z.string().min(3),
    email: z.email(),
    password: z.string().min(5)
});

export const invitationSchema = z.object({
    title: z.string(), // Title of invitation
    address: z.string(), // This will be Google Maps link of address
    groom: z.string(),
    bride: z.string(),
    description: z.string(),
    date: z.iso.datetime(),
    invitationExpire: z.iso.datetime().optional(),
})