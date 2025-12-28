const { User, Pokemon } = require("../models");

class pokemonController {
  static async createPokemon(req, res) {
    try {
      const body = req.body;

      if (!body.pokemon)
        return res.status(400).json({ message: "pokemon is required" });
      if (!body.user_id)
        return res.status(400).json({ message: "user_id is required" });

      const user = await User.findByPk(body.user_id);
      if (!user) return res.status(404).json({ message: "user not found" });

      await Pokemon.create({
        pokemon: body.pokemon,
        user_id: user.id,
      });
      return res.status(200).json({ message: "Pokemon has been created" });
    } catch (err) {
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  static async getPokemon(req, res) {
    try {
      const pokemon = await Pokemon.findAll({ include: User });

      return res.status(200).json(pokemon);
    } catch {
      return res.status(500).json({ message: "Internal server error" });
    }
  }
}

module.exports = pokemonController;
