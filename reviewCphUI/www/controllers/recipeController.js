"use strict";

const apiClient = require("../../utils/apiClient");
const cache = require("../../utils/cache");

class RecipeController {
  async list(req, res) {
    try {
      // Try to get recipes from cache
      let recipes = cache.get("recipes");

      if (!recipes) {
        console.log("[cache] Recipes not in cache, fetching from API...");
        const response = await apiClient.get("/recipe");
        recipes = response.data;
        cache.set("recipes", recipes);
      } else {
        console.log("[cache] Using cached recipes");
      }

      res.render("recipes", {
        title: "My Recipes",
        showFooter: true,
        recipes,
      });

    } catch (err) {
      console.error("[RecipeController.list] Error:", err.message);

      // Fallback to empty array if API fails
      const recipes = cache.get("recipes") || [];
      res.render("recipes", {
        title: "My Recipes",
        showFooter: true,
        recipes,
      });
    }
  }

  async detail(req, res) {
    try {
      const recipes = cache.get("recipes") || [];
      let recipe = recipes.find(r => r.id === req.params.id);

      if (!recipe) {
        console.log("[cache] Recipe not in cache, fetching from API...");
        const response = await apiClient.get(`/recipe/${req.params.id}`);
        recipe = response.data;
        if (!recipe) return res.status(404).send("Recipe not found");
      } else {
        console.log("[cache] Using cached recipe");
      }

      res.render("recipeDetail", {
        title: `Recipe: ${recipe.type}`,
        showFooter: true,
        recipe,
      });

    } catch (err) {
      console.error("[RecipeController.detail] Error:", err.message);
      res.status(500).send("Failed to load recipe");
    }
  }
}

module.exports = new RecipeController();
