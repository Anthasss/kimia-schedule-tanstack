import { eq } from "drizzle-orm";
import { createError, readBody } from "h3";
import { defineHandler } from "nitro";
import { db } from "../db/index";
import { sksSettings } from "../db/schema";
import { sksSettingsCreateSchema, sksSettingsUpdateSchema } from "./_schemas";

export default defineHandler(async (event) => {
	const body = await readBody(event);
	const existing = await db.select().from(sksSettings).limit(1);
	if (existing.length) {
		const result = sksSettingsUpdateSchema.safeParse(body);
		if (!result.success) {
			throw createError({
				statusCode: 400,
				statusMessage: "Validation failed",
				data: result.error.flatten(),
			});
		}
		try {
			const updated = await db
				.update(sksSettings)
				.set(result.data)
				.where(eq(sksSettings.id, existing[0].id))
				.returning();
			return updated[0];
		} catch (e: unknown) {
			const code =
				typeof e === "object" && e !== null && "code" in e
					? (e as { code: string }).code
					: undefined;
			if (code === "23503") {
				throw createError({
					statusCode: 400,
					statusMessage: "The referenced semester period does not exist",
				});
			}
			throw createError({
				statusCode: 500,
				statusMessage: "Internal server error",
			});
		}
	} else {
		const result = sksSettingsCreateSchema.safeParse(body);
		if (!result.success) {
			throw createError({
				statusCode: 400,
				statusMessage: "Validation failed",
				data: result.error.flatten(),
			});
		}
		try {
			const inserted = await db
				.insert(sksSettings)
				.values(result.data)
				.returning();
			return inserted[0];
		} catch (e: unknown) {
			const code =
				typeof e === "object" && e !== null && "code" in e
					? (e as { code: string }).code
					: undefined;
			if (code === "23503") {
				throw createError({
					statusCode: 400,
					statusMessage: "The referenced semester period does not exist",
				});
			}
			throw createError({
				statusCode: 500,
				statusMessage: "Internal server error",
			});
		}
	}
});
