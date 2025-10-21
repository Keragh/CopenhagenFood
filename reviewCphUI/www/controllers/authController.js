"use strict";
const bcrypt = require("bcrypt");

class AuthController {
  async getLogin(req, res) {
    res.render("login", { error: null });
  }

  async login(req, res) {
    try {
      const { username, password } = req.body;

      if (username !== process.env.ADMIN_USERNAME) {
        return res.status(401).render("login", { error: "Invalid username or password" });
      }

      const valid = await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH);
      if (!valid) {
        return res.status(401).render("login", { error: "Invalid username or password" });
      }

      // success
      req.session.authenticated = true;
      res.redirect("/admin");
    } catch (err) {
      console.error(err);
      res.status(500).render("login", { error: "Server error, please try again" });
    }
  }

  logout(req, res) {
    req.session.destroy(() => res.redirect("/login"));
  }

  requireAuth(req, res, next) {
    if (!req.session.authenticated) return res.redirect("/login");
    next();
  }
}

module.exports = new AuthController();
