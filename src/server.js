const fastify = require("fastify")({ logger: true });

let drivers = [
  { id: 1, name: "Lewis Hamilton", team: "Mercedes" },
  { id: 2, name: "Max Verstappen", team: "Red Bull" }
];

// listar pilotos
fastify.get("/drivers", async () => {
  return drivers;
});

// adicionar piloto
fastify.post("/drivers", async (request) => {

  const driver = request.body;
  drivers.push(driver);

  return driver;
});

// deletar piloto
fastify.delete("/drivers/:id", async (request) => {

  const id = parseInt(request.params.id);

  drivers = drivers.filter(driver => driver.id !== id);

  return { message: "Piloto removido" };
});

fastify.listen({ port: 3333 }, (err) => {

  if (err) {
    console.error(err);
    process.exit(1);
  }

  console.log("Servidor rodando na porta 3333");

});
