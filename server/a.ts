import z from "zod";

const parsingTime = z.string().datetime();

console.log(parsingTime.safeParse(new Date().toISOString()))