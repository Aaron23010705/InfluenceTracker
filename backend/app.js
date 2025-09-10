import express from 'express';
import cors from "cors";

app.use(
  cors({
    origin: "http://localhost:5173", // Dominio del cliente
    credentials: true, // Permitir envío de cookies y credenciales
  })
);

const app = express();
app.use(cookieParse())

app.use (express.json());
