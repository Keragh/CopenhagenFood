"use strict";
const apiClient = require("../../utils/apiClient");
const fs = require('fs').promises;

class AdminController {
  async recipesPage(req, res) {
    try {
      const response = await apiClient.get("/recipe");
      res.render("adminRecipes", {
        title: "Manage Recipes",
        recipes: response.data,
        showFooter: true
      });
    } catch (err) {
      console.error("[AdminController.recipesPage]", err.message);
      res.status(500).send("Failed to load recipes");
    }
  }

  async createRecipe(req, res) {
    try {
      await apiClient.post("/recipe", req.body);
      res.redirect("/admin/recipes");
    } catch (err) {
      console.error("[AdminController.createRecipe]", err.message);
      res.redirect("/admin/recipes?error=" + encodeURIComponent(err.message));
    }
  }

  async updateRecipe(req, res) {
    const { id } = req.params;
    try {
      await apiClient.put(`/recipe/${id}`, req.body);
      res.redirect("/admin/recipes");
    } catch (err) {
      console.error("[AdminController.updateRecipe]", err.message);
      res.redirect("/admin/recipes?error=" + encodeURIComponent(err.message));
    }
  }

  async deleteRecipe(req, res) {
    const { id } = req.params;
    try {
      await apiClient.delete(`/recipe/${id}`);
      res.redirect("/admin/recipes");
    } catch (err) {
      console.error("[AdminController.deleteRecipe]", err.message);
      res.redirect("/admin/recipes?error=" + encodeURIComponent(err.message));
    }
  }
  async createReview(req, res) {
  try {
    await apiClient.post("/reviews", req.body);
    res.redirect("/admin/reviews");
  } catch (err) {
    console.error("[AdminController.createReview]", err.message);
    res.redirect("/admin/reviews?error=" + encodeURIComponent(err.message));
  }
}
async reviewsPage(req, res) {
  try {
    const response = await apiClient.get("/reviews");
    res.render("adminReviews", {
      title: "Manage Reviews",
      reviews: response.data,
      showFooter: false
    });
  } catch (err) {
    console.error("[AdminController.reviewsPage]", err.message);
    res.status(500).send("Failed to load reviews");
  }
}

async updateReview(req, res) {
  const { id } = req.params;
  try {
    await apiClient.put(`/reviews/${id}`, req.body);
    res.redirect("/admin/reviews");
  } catch (err) {
    console.error("[AdminController.updateReview]", err.message);
    res.redirect("/admin/reviews?error=" + encodeURIComponent(err.message));
  }
}

async deleteReview(req, res) {
  const { id } = req.params;
  try {
    await apiClient.delete(`/reviews/${id}`);
    res.redirect("/admin/reviews");
  } catch (err) {
    console.error("[AdminController.deleteReview]", err.message);
    res.redirect("/admin/reviews?error=" + encodeURIComponent(err.message));
  }
}

async logout(req, res) {
  req.session.destroy(() => {
    res.redirect("/login");
  });
}
}




module.exports = new AdminController();
