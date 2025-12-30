const express = require("express");
const connectDB = require("./src/config/db");
require("dotenv").config();

const app = express();
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.send("API funcionando");
});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});
const personaRoutes = require("./src/routes/persona.routes");

app.use("/api/personas", personaRoutes);
