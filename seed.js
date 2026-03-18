const { sequelize, Usuario, Tablero, Lista, Tarjeta } = require('./models');

// Función para poblar la base de datos con datos de ejemplo
const seed = async () => {

  await sequelize.sync({ force: true });

  const usuario1 = await Usuario.create({
    nombre: "Claudio",
    email: "claudio@email.com"
  });

  const usuario2 = await Usuario.create({
    nombre: "Maria",
    email: "maria@email.com"
  });

  const tablero1 = await Tablero.create({
    titulo: "Proyecto Web",
    UsuarioId: usuario1.id
  });

  const tablero2 = await Tablero.create({
    titulo: "Trabajo",
    UsuarioId: usuario1.id
  });

  const tablero3 = await Tablero.create({
    titulo: "Personal",
    UsuarioId: usuario2.id
  });

  const lista1 = await Lista.create({
    titulo: "Pendiente",
    TableroId: tablero1.id
  });

  const lista2 = await Lista.create({
    titulo: "En progreso",
    TableroId: tablero1.id
  });

  await Tarjeta.create({
    titulo: "Diseñar interfaz",
    descripcion: "Crear wireframes",
    ListaId: lista1.id
  });

  await Tarjeta.create({
    titulo: "Configurar servidor",
    descripcion: "Instalar dependencias",
    ListaId: lista2.id
  });

  console.log("Base de datos poblada correctamente");

};
seed();