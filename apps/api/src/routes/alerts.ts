import { Router } from "express";
import { db, alerts } from "@utilicheck/db";
import { AlertSchema } from "@utilicheck/validators";
import { eq } from "drizzle-orm";

export const alertsRouter = Router();

// POST /api/alerts
alertsRouter.post("/", async (req, res, next) => {
  try {
    const data = AlertSchema.parse(req.body);
    const result = await db.insert(alerts).values(data).returning();
    res.status(201).json({ data: result[0] });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/alerts/:alertId
alertsRouter.delete("/:alertId", async (req, res, next) => {
  try {
    await db.delete(alerts).where(eq(alerts.id, req.params.alertId));
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});