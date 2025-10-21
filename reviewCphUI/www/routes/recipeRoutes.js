"use strict";
const express = require("express");
const router = express.Router();
const recipeController = require("../controllers/recipeController");

router.get("/", recipeController.list.bind(recipeController));
router.get("/:id", recipeController.detail.bind(recipeController));

module.exports = router;
