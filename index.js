const planetas = require('./planetas');

console.log("🛰️  INICIANDO REPORTE DE EXPLORACIÓN ESPACIAL...\n");

planetas.forEach(planeta => {
  console.log(`¡Planeta ${planeta.nombre} descubierto!`);
  console.log(`Descripción: ${planeta.descripcion}`);
  console.log(`Descubierto en: ${planeta.descubiertoEn}`);
  console.log('---');
});