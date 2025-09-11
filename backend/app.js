import express from 'express';
import cors from "cors";
import userRoutes from "./src/routes/users.js"

const app = express();

app.use (express.json());

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"], // Dominios permitidos
    credentials: true, // Permitir envío de cookies y credenciales
  })
);

app.use("/api/users", userRoutes)



export default app;