import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import { citiesRouter }    from "./routes/cities.js";
import { utilitiesRouter } from "./routes/utilities.js";
import { alertsRouter }    from "./routes/alerts.js";
import { errorHandler }    from "./middleware/error.js";

const app  = express();
const PORT = process.env.API_PORT ?? 3001;

app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());

app.get("/health", (_, res) => res.json({ ok: true }));

app.use("/api/cities",    citiesRouter);
app.use("/api/utilities", utilitiesRouter);
app.use("/api/alerts",    alertsRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});