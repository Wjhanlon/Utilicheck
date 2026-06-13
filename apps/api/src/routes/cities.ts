import { Router } from "express";
import { db, cities } from "@utilicheck/db";
import { CitySearchSchema } from "@utilicheck/validators";
import { ilike, or, eq } from "drizzle-orm";
import { cache } from "../middleware/cache.js";

export const citiesRouter = Router();

// GET /api/cities?q=boston
citiesRouter.get("/", cache(60 * 60 * 24), async (req, res, next) => {
  try {
    const { q } = CitySearchSchema.parse(req.query);

    const results = await db
      .select()
      .from(cities)
      .where(
        or(
          ilike(cities.name, `%${q}%`),
          ilike(cities.zip,  `%${q}%`)
        )
      )
      .limit(10);

    res.json({ data: results });
  } catch (err) {
    next(err);
  }
});

// GET /api/cities/:cityId
citiesRouter.get("/:cityId", cache(60 * 60 * 24), async (req, res, next) => {
  try {
    const result = await db
      .select()
      .from(cities)
      .where(eq(cities.id, req.params.cityId))
      .limit(1);

    if (!result.length) return res.status(404).json({ error: "City not found" });

    res.json({ data: result[0] });
  } catch (err) {
    next(err);
  }
});