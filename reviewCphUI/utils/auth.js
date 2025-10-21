"use strict";
function checkAdmin(req, res, next) {
  if (req.session?.admin) return next();
  res.redirect("/login"); // not logged in
}

module.exports = checkAdmin;
