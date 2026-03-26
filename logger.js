// Definimos una función que recibe un planeta y lo imprime con estilo
function mostrarPlaneta(planeta) {
    console.log(`🚀 Explorando: ${planeta.nombre}`);
    console.log(`   - Tipo: ${planeta.tipo}`);
    console.log(`   - Distancia: ${planeta.distancia}`);
    console.log('----------------------------');
}

// Exportamos la función para que el centro de mando la use
module.exports = { mostrarPlaneta };