class AuthController {
  static async register(req, res) {
    const body = req.body;

    if (!body.name)
      return res.status(400).json({ message: "Name is required" });

    return res.status(201).json({ message: "ini register" });
  }
}

module.exports = AuthController;
