const { sequelize } = require('./models');

// Función para iniciar la conexión a la base de datos y sincronizar los modelos
const iniciar = async () => {
  try {

    await sequelize.authenticate();
    console.log("Conexión a la base de datos exitosa");

    await sequelize.sync();
    console.log("Tablas creadas correctamente");

  } catch (error) {

    console.error("Error de conexión:", error);

  }
};
iniciar();