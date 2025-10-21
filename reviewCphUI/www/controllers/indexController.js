"use strict";
const apiClient = require("../../utils/apiClient");
const cache = require("../../utils/cache");

async function home(req, res) {
  try {
    let recipes = cache.get("recipes");
    let reviews = cache.get("reviews");

    if (!recipes || !reviews) {
      console.log("[cache] Missing data, fetching from API...");

      const [recipesRes, reviewsRes] = await Promise.all([
        apiClient.get("/recipe"),
        apiClient.get("/reviews")
      ]);

      recipes = recipesRes.data;
      reviews = reviewsRes.data;

      cache.set("recipes", recipes);
      cache.set("reviews", reviews);
    } else {
      console.log("[cache] Using cached data");
    }

    res.render("layout", {
      title: "Copenhagen Food Reviews",
      showFooter: true,
      body: await new Promise((resolve, reject) =>
        res.render("index", { recipes, reviews }, (err, html) =>
          err ? reject(err) : resolve(html)
        )
      ),
    });

  } catch (err) {
    console.error("[homeController] Error fetching data:", err.message);

    // fallback to cached data if API fails
    const recipes = cache.get("recipes") || [];
    const reviews = cache.get("reviews") || [];

    res.render("layout", {
      title: "Copenhagen Food Reviews",
      showFooter: true,
      body: await new Promise((resolve, reject) =>
        res.render("index", { recipes, reviews }, (err, html) =>
          err ? reject(err) : resolve(html)
        )
      ),
    });
  }
}

module.exports = { home };
