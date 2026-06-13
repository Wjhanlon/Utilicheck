import { Router } from "express";
import { db, rates, providers, cities } from "@utilicheck/db";
import { eq } from "drizzle-orm";
import { cache } from "../middleware/cache.js";

export const utilitiesRouter = Router();

// GET /api/utilities/:cityId
utilitiesRouter.get("/:cityId", cache(60 * 60), async (req, res, next) => {
  try {
    const results = await db
      .select({
        rate:     rates,
        provider: providers,
        city:     cities,
      })
      .from(rates)
      .innerJoin(providers, eq(rates.providerId, providers.id))
      .innerJoin(cities,    eq(rates.cityId,     cities.id))
      .where(eq(rates.cityId, req.params.cityId));

    // Group by utility type
    const grouped = results.reduce((acc, row) => {
      const type = row.rate.utilityType;
      if (!acc[type]) acc[type] = { utilityType: type, city: row.city, providers: [] };
      acc[type].providers.push({
        ...row.provider,
        avgMonthly: row.rate.avgMonthly,
        unitRate:   row.rate.unitRate,
        unitLabel:  row.rate.unitLabel,
        source:     row.rate.source,
      });
      return acc;
    }, {} as Record<string, { utilityType: string; city: typeof cities.$inferSelect; providers: any[] }>);

    res.json({ data: Object.values(grouped) });
  } catch (err) {
    next(err);
  }
});