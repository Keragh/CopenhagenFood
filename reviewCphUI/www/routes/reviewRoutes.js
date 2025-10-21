"use strict";
const express = require("express");
const reviewController = require("../controllers/reviewController");
const router = express.Router();

router.get("/", reviewController.list.bind(reviewController));
router.get("/:id", reviewController.detail.bind(reviewController));

module.exports = router;
