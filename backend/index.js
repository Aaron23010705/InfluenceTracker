//Importar el archivo app.js
import app from "./app.js";
import "./database.js";
import { config } from "./src/config.js";
//Creo una función que se encarga de 
//Ejecutar el servidor

async function main(){
    //crear una constante del puerto paso 1
    const port = config.server.port || 3000;
    app.listen(port, () => {
        console.log(`🚀 Servidor ejecutándose en http://localhost:${port}`);
        console.log(`📊 API disponible en http://localhost:${port}/api`);
    });
}

    main();

        