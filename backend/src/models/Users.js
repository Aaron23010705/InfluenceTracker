// models/Users.js
import { Schema, model } from "mongoose";

const usersSchema = new Schema(
    {
        nombre: {
            type: String,
            required: true,
            maxLength: 100
        },
        edad: {
            type: Number,
            required: true,
            min: 13,
            max: 120
        },
        cantidadSeguidores: {
            type: Number,
            required: true,
            default: 0,
            min: 0
        },
        correo: {
            type: String,
            required: true,
            maxLength: 150,
            unique: true,
            lowercase: true
        },
        // Array de IDs de usuarios que este usuario sigue
        siguiendo: [{
            type: Schema.Types.ObjectId,
            ref: 'Users'
        }],
        // Array de IDs de usuarios que siguen a este usuario
        seguidores: [{
            type: Schema.Types.ObjectId,
            ref: 'Users'
        }],
        // Campo calculado para influencia total
        influencia: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true,
        strict: true
    }
);

// Middleware para calcular influencia antes de guardar
usersSchema.pre('save', function(next) {
    this.influencia = this.cantidadSeguidores + this.seguidores.length;
    next();
});

// Método para obtener estadísticas del usuario
usersSchema.methods.getEstadisticas = function() {
    return {
        totalSiguiendo: this.siguiendo.length,
        totalSeguidores: this.seguidores.length,
        influenciaTotal: this.influencia,
        ratio: this.seguidores.length > 0 ? 
               (this.siguiendo.length / this.seguidores.length).toFixed(2) : 0
    };
};

export default model("Users", usersSchema);