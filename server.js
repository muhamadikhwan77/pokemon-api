const express = require("express");
const cors = require("cors");
const usersController = require("./controllers/UserController");
const pokemonController = require("./controllers/pokemonController");
const AuthController = require("./controllers/AuthController");
const app = express();
const port = 3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get("/", (req, res) => {
  res.send("Helloworld");
});

app.get("/Users", usersController.getUsers);
app.post("/Users", usersController.createUser);
app.get("/Users/:id", usersController.getUser);
app.put("/Users/:id", usersController.updateUser);
app.delete("/Users/:id", usersController.deleteUser);

app.post("/Pokemons", pokemonController.createPokemon);
app.get("/Pokemons", pokemonController.getPokemon);

app.post("/Register", AuthController.register);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
