// routes/redSocialRoutes.js
import express from "express";
import redSocialController from "../controller/usersController.js";

const router = express.Router();

// ===== DASHBOARD =====
router.get("/dashboard", redSocialController.getDashboard);

// ===== GESTIÓN DE USUARIOS =====
router.route("/usuarios")
    .get(redSocialController.getUsers)
    .post(redSocialController.createUser);

// ===== USUARIOS DISPONIBLES PARA RELACIONES =====
router.get("/usuarios/disponibles", redSocialController.getAvailableUsers);

// ===== GESTIÓN DE RELACIONES =====
router.post("/relaciones", redSocialController.createRelation);

// ===== SIMULADOR VIRAL =====
router.post("/simulacion/viral", redSocialController.simularViral);


export default router;