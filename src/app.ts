import express from "express";
import salesRoutes from "./interfaces/http/routes/sales.routes";

const app = express();
const API = '/api/v1'

app.use(express.json({ limit: '50mb' }));

app.use(`${API}/sale`, salesRoutes);

export default app;