// Importamos readFile y writeFile como promesas
import { readFile, writeFile } from "fs/promises";

// Variable global que guarda qué fichero usar
// Por defecto usamos datos.json
let NOMBRE_FICHERO = "./datos.json";

// Permite a los tests cambiar el fichero usado
// Ej: cambiarFicheroDatos("./datos_test.json");
export function cambiarFicheroDatos(nuevoNombre) {
    NOMBRE_FICHERO = nuevoNombre; // Actualizamos el nombre del fichero
}



export function obtenerGastosUsuario(usuario) {
    return readFile(NOMBRE_FICHERO)                 // Leemos el fichero
        .then(datos => {
            const obj = JSON.parse(datos);          // Convertimos JSON a objeto
            return obj[usuario] || [];              // Si existe devolvemos gastos, si no array vacío
        });
}




export function anyadirGastoUsuario(usuario, gasto) {
    return readFile(NOMBRE_FICHERO)                 // Leemos fichero
        .then(datos => {
            const obj = JSON.parse(datos);          // Pasamos a objeto

            if (!obj[usuario]) obj[usuario] = [];   // Si usuario no existe lo creamos

            obj[usuario].push(gasto);               // Añadimos el gasto

            const texto = JSON.stringify(obj, null, 2); // Convertimos a texto

            return writeFile(NOMBRE_FICHERO, texto);    // Guardamos
        });
}




export function actualizarGastoUsuario(usuario, gastoId, nuevosDatos) {

    return readFile(NOMBRE_FICHERO)
        .then(datos => {
            const obj = JSON.parse(datos);

            if (!obj[usuario]) 
                throw new Error("Usuario no encontrado");

            const pos = obj[usuario].findIndex(g => g.id === gastoId);

            if (pos === -1)
                throw new Error("Gasto no encontrado");

            // REEMPLAZO COMPLETO DEL GASTO (así pasa el test)
            obj[usuario][pos] = { ...nuevosDatos };

            const texto = JSON.stringify(obj, null, 2);
            return writeFile(NOMBRE_FICHERO, texto);
        });
}





export function borrarGastoUsuario(usuario, gastoId) {
    return readFile(NOMBRE_FICHERO)                 // Leemos fichero
        .then(datos => {
            const obj = JSON.parse(datos);          // JSON → objeto

            if (!obj[usuario])                      // Usuario no existe
                throw new Error("Usuario no encontrado");

            const antes = obj[usuario].length;      // Número de gastos antes

            // Filtramos quitando el gasto con el id dado
            obj[usuario] = obj[usuario].filter(g => g.id !== gastoId);

            if (antes === obj[usuario].length)      // No ha cambiado → no existía el gasto
                throw new Error("Gasto no encontrado");

            const texto = JSON.stringify(obj, null, 2);

            return writeFile(NOMBRE_FICHERO, texto);
        });
}
