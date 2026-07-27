import { createError, readBody } from "h3";
import { defineHandler } from "nitro";
import { db } from "../db/index";
import { rooms } from "../db/schema";
import { roomsCreateSchema } from "./_schemas";

export default defineHandler(async (event) => {
	const body = await readBody(event);
	const result = roomsCreateSchema.safeParse(body);
	if (!result.success) {
		throw createError({
			statusCode: 400,
			statusMessage: "Validation failed",
			data: result.error.flatten(),
		});
	}
	const id = crypto.randomUUID();
	const inserted = await db
		.insert(rooms)
		.values({ ...result.data, id })
		.returning();
	return inserted[0];
});
