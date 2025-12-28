const { User, Pokemon } = require("../models");

class UserController {
  static async getUsers(req, res) {
    try {
      const users = await User.findAll();
      return res.status(200).json(users);
    } catch {
      console.log(err);
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  static async createUser(req, res) {
    try {
      const body = req.body;

      if (!body.title)
        return res.status(400).json({ message: "Title is required" });
      if (!body.description)
        return res.status(400).json({ message: "Description is required" });

      await User.create({
        title: body.title,
        description: body.description,
      });

      return res.status(201).json({ message: "User has been created" });
    } catch {
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  static async getUser(req, res) {
    try {
      const { id } = req.params;

      const user = await User.findOne({
        where: {
          id: id,
        },
        include: Pokemon,
      });

      if (!user) return res.status(404).json({ message: "User not found" });

      res.status(200).json(user);
    } catch (err) {
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  static async updateUser(req, res) {
    try {
      const { id } = req.params;
      const body = req.body;

      if (!body.title)
        return res.status(400).json({ message: "Title is required" });
      if (!body.description)
        return res.status(400).json({ message: "Description is required" });

      const user = await User.findOne({
        where: {
          id: Number(id),
        },
      });

      if (!user) return res.status(404).json({ message: "User not found" });

      await User.update(
        {
          title: body.title,
          description: body.description,
        },
        {
          where: {
            id: Number(id),
          },
        }
      );

      return res.status(200).json({ message: "User has been created" });
    } catch (err) {
      return res.status(500).json({ message: "Internal server error" });
    }
  }

  static async deleteUser(req, res) {
    try {
      const { id } = req.params;

      const user = await User.findOne({
        where: {
          id: Number(id),
        },
      });

      if (!user) return res.status(404).json({ message: "User not found" });

      await User.destroy({
        where: {
          id: Number(id),
        },
      });

      return res.status(200).json({ message: "User has been deleted" });
    } catch (err) {
      return res.status(500).json({ message: "Internal server error" });
    }
  }
}

module.exports = UserController;
