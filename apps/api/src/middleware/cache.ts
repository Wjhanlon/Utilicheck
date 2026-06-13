import type { Request, Response, NextFunction } from "express";
import { redis } from "../redis.js";

const DEFAULT_TTL = 60 * 60; // 1 hour

export function cache(ttl = DEFAULT_TTL) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const key = `cache:${req.originalUrl}`;
    const cached = await redis.get(key);

    if (cached) {
      res.setHeader("X-Cache", "HIT");
      return res.json(JSON.parse(cached));
    }

    res.setHeader("X-Cache", "MISS");
    const originalJson = res.json.bind(res);
    res.json = (body) => {
      redis.set(key, JSON.stringify(body), "EX", ttl);
      return originalJson(body);
    };

    next();
  };
}