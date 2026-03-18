const { sequelize, Tablero, Lista, Tarjeta } = require('./models');

// Función para probar operaciones CRUD
const test = async () => {

  await sequelize.authenticate();

  // CREAR
  const nuevaTarjeta = await Tarjeta.create({
    titulo: "Nueva tarea",
    descripcion: "Probar CRUD",
    ListaId: 1
  });

  console.log("Tarjeta creada:", nuevaTarjeta.titulo);

  // LEER con include
  const tablero = await Tablero.findByPk(1, {
    include: {
      model: Lista,
      include: Tarjeta
    }
  });

  console.log("Tablero con listas y tarjetas:");
  console.dir(tablero.toJSON(), { depth: null });

  // ACTUALIZAR
  await Tarjeta.update(
    { titulo: "Tarjeta actualizada" },
    { where: { id: nuevaTarjeta.id } }
  );

  console.log("Tarjeta actualizada");

  // BORRAR
  await Tarjeta.destroy({
    where: { id: nuevaTarjeta.id }
  });

  console.log("Tarjeta eliminada");

};
test();
