// controllers/RedSocialController.js
import UsersModel from "../models/Users.js";

const redSocialController = {};

// ===== DASHBOARD =====
redSocialController.getDashboard = async (req, res) => {
    try {
        const totalUsuarios = await UsersModel.countDocuments();
        
        // Calcular total de relaciones (suma de todos los siguiendo)
        const usuarios = await UsersModel.find();
        const totalRelaciones = usuarios.reduce((total, user) => total + user.siguiendo.length, 0);
        
        // Top influencers (ordenados por influencia)
        const topInfluencers = await UsersModel.find()
            .sort({ influencia: -1 })
            .limit(5)
            .select('nombre edad correo cantidadSeguidores siguiendo seguidores influencia');
        
        // Usuarios más recientes
        const usuariosRecientes = await UsersModel.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .select('nombre edad correo cantidadSeguidores createdAt');

        res.json({
            success: true,
            data: {
                totalUsuarios,
                totalRelaciones,
                topInfluencers: topInfluencers.map(user => ({
                    ...user.toObject(),
                    estadisticas: user.getEstadisticas()
                })),
                usuariosRecientes
            }
        });

    } catch (error) {
        console.error('Error en getDashboard:', error);
        res.status(500).json({
            success: false,
            message: "Error al obtener dashboard",
            error: error.message
        });
    }
};

// ===== GESTIÓN DE USUARIOS =====
redSocialController.getUsers = async (req, res) => {
    try {
        const usuarios = await UsersModel.find()
            .populate('siguiendo', 'nombre correo')
            .populate('seguidores', 'nombre correo')
            .sort({ createdAt: -1 });

        const usuariosConEstadisticas = usuarios.map(user => ({
            ...user.toObject(),
            estadisticas: user.getEstadisticas()
        }));

        res.json({
            success: true,
            data: usuariosConEstadisticas
        });

    } catch (error) {
        console.error('Error en getUsers:', error);
        res.status(500).json({
            success: false,
            message: "Error al obtener usuarios",
            error: error.message
        });
    }
};

redSocialController.createUser = async (req, res) => {
    try {
        const { nombre, edad, cantidadSeguidores, correo } = req.body;

        // Validaciones básicas
        if (!nombre || !edad || cantidadSeguidores === undefined || !correo) {
            return res.status(400).json({
                success: false,
                message: "Todos los campos son obligatorios"
            });
        }

        // Verificar si el correo ya existe
        const existeCorreo = await UsersModel.findOne({ correo });
        if (existeCorreo) {
            return res.status(400).json({
                success: false,
                message: "Ya existe un usuario con este correo"
            });
        }

        const nuevoUsuario = new UsersModel({
            nombre,
            edad: parseInt(edad),
            cantidadSeguidores: parseInt(cantidadSeguidores),
            correo
        });

        await nuevoUsuario.save();

        res.status(201).json({
            success: true,
            message: "Usuario creado exitosamente",
            data: {
                ...nuevoUsuario.toObject(),
                estadisticas: nuevoUsuario.getEstadisticas()
            }
        });

    } catch (error) {
        console.error('Error en createUser:', error);
        res.status(500).json({
            success: false,
            message: "Error al crear usuario",
            error: error.message
        });
    }
};

// ===== GESTIÓN DE RELACIONES =====
redSocialController.createRelation = async (req, res) => {
    try {
        const { usuario1Id, usuario2Id, tipoRelacion } = req.body;

        // Validaciones
        if (!usuario1Id || !usuario2Id || !tipoRelacion) {
            return res.status(400).json({
                success: false,
                message: "Todos los campos son obligatorios"
            });
        }

        if (usuario1Id === usuario2Id) {
            return res.status(400).json({
                success: false,
                message: "Un usuario no puede seguirse a sí mismo"
            });
        }

        const usuario1 = await UsersModel.findById(usuario1Id);
        const usuario2 = await UsersModel.findById(usuario2Id);

        if (!usuario1 || !usuario2) {
            return res.status(404).json({
                success: false,
                message: "Uno o ambos usuarios no existen"
            });
        }

        let mensaje = "";

        if (tipoRelacion === "AMISTAD") {
            // Verificar si ya son amigos
            const yaSeSignenMutuamente = usuario1.siguiendo.includes(usuario2Id) && 
                                       usuario2.siguiendo.includes(usuario1Id);
            
            if (yaSeSignenMutuamente) {
                return res.status(400).json({
                    success: false,
                    message: "Los usuarios ya son amigos"
                });
            }

            // Crear amistad mutua
            if (!usuario1.siguiendo.includes(usuario2Id)) {
                usuario1.siguiendo.push(usuario2Id);
                usuario2.seguidores.push(usuario1Id);
            }
            
            if (!usuario2.siguiendo.includes(usuario1Id)) {
                usuario2.siguiendo.push(usuario1Id);
                usuario1.seguidores.push(usuario2Id);
            }

            mensaje = `${usuario1.nombre} y ${usuario2.nombre} ahora son amigos`;

        } else if (tipoRelacion === "UNILATERAL") {
            // Verificar si ya se sigue
            if (usuario1.siguiendo.includes(usuario2Id)) {
                return res.status(400).json({
                    success: false,
                    message: `${usuario1.nombre} ya sigue a ${usuario2.nombre}`
                });
            }

            // Usuario1 sigue a Usuario2
            usuario1.siguiendo.push(usuario2Id);
            usuario2.seguidores.push(usuario1Id);

            mensaje = `${usuario1.nombre} ahora sigue a ${usuario2.nombre}`;
        }

        // Guardar ambos usuarios
        await usuario1.save();
        await usuario2.save();

        res.json({
            success: true,
            message: mensaje,
            data: {
                usuario1: {
                    id: usuario1._id,
                    nombre: usuario1.nombre,
                    estadisticas: usuario1.getEstadisticas()
                },
                usuario2: {
                    id: usuario2._id,
                    nombre: usuario2.nombre,
                    estadisticas: usuario2.getEstadisticas()
                }
            }
        });

    } catch (error) {
        console.error('Error en createRelation:', error);
        res.status(500).json({
            success: false,
            message: "Error al crear relación",
            error: error.message
        });
    }
};

// ===== SIMULADOR VIRAL =====
redSocialController.simularViral = async (req, res) => {
    try {
        const { usuarioId } = req.body;

        if (!usuarioId) {
            return res.status(400).json({
                success: false,
                message: "ID de usuario requerido"
            });
        }

        const usuarioViral = await UsersModel.findById(usuarioId);
        if (!usuarioViral) {
            return res.status(404).json({
                success: false,
                message: "Usuario no encontrado"
            });
        }

        const influenciaAntes = usuarioViral.influencia;

        // Obtener todos los otros usuarios que no lo siguen
        const todosLosUsuarios = await UsersModel.find({ 
            _id: { $ne: usuarioId },
            siguiendo: { $ne: usuarioId }
        });

        let nuevosSeguidores = 0;

        // Hacer que todos los usuarios no seguidores lo sigan
        for (let seguidor of todosLosUsuarios) {
            if (!seguidor.siguiendo.includes(usuarioId)) {
                seguidor.siguiendo.push(usuarioId);
                usuarioViral.seguidores.push(seguidor._id);
                await seguidor.save();
                nuevosSeguidores++;
            }
        }

        // Guardar usuario viral con nuevos seguidores
        await usuarioViral.save();

        const influenciaDespues = usuarioViral.influencia;

        res.json({
            success: true,
            message: `¡${usuarioViral.nombre} se volvió viral!`,
            data: {
                usuarioId: usuarioViral._id,
                nombre: usuarioViral.nombre,
                nuevosSeguidores,
                influenciaAntes,
                influenciaDespues,
                incremento: influenciaDespues - influenciaAntes,
                estadisticas: usuarioViral.getEstadisticas()
            }
        });

    } catch (error) {
        console.error('Error en simularViral:', error);
        res.status(500).json({
            success: false,
            message: "Error en simulación viral",
            error: error.message
        });
    }
};

// ===== OBTENER USUARIOS DISPONIBLES PARA RELACIONES =====
redSocialController.getAvailableUsers = async (req, res) => {
    try {
        const { excludeId } = req.query;

        let query = {};
        // Solo excluir si excludeId es válido y no es "undefined" o "null"
        if (excludeId && excludeId !== 'undefined' && excludeId !== 'null' && excludeId.trim() !== '') {
            query._id = { $ne: excludeId };
        }

        const usuarios = await UsersModel.find(query)
            .select('nombre correo edad cantidadSeguidores influencia')
            .sort({ nombre: 1 });

        res.json({
            success: true,
            data: usuarios
        });

    } catch (error) {
        console.error('Error en getAvailableUsers:', error);
        res.status(500).json({
            success: false,
            message: "Error al obtener usuarios disponibles",
            error: error.message
        });
    }
};

export default redSocialController;