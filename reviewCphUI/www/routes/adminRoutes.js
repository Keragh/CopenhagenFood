"use strict";
const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController.js");
const authController = require("../controllers/authController");
router.use(authController.requireAuth);

// Admin menu
router.get("/", (req, res) => {
  res.render("adminMenu", { title: "Admin Menu", showFooter: true });
});

router.get("/recipes", adminController.recipesPage.bind(adminController));
router.get("/reviews", adminController.reviewsPage.bind(adminController));

// Recipes CRUD 
router.post("/createrecipe", adminController.createRecipe.bind(adminController));
router.post("/updaterecipe/:id", adminController.updateRecipe.bind(adminController));
router.post("/deleterecipe/:id", adminController.deleteRecipe.bind(adminController));

// Reviews CRUD 
router.post("/createreview", adminController.createReview.bind(adminController));
router.post("/updatereview/:id", adminController.updateReview.bind(adminController));
router.post("/deletereview/:id", adminController.deleteReview.bind(adminController));
router.get("/logout", adminController.logout);


module.exports = router;
