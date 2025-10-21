"use strict";

const apiClient = require("../../utils/apiClient");
const cache = require("../../utils/cache");

class ReviewController {
  async list(req, res) {
    try {
      // Try to get reviews from cache
      let reviews = cache.get("reviews");

      if (!reviews) {
        console.log("[cache] Reviews not in cache, fetching from API...");
        const response = await apiClient.get("/reviews");
        reviews = response.data;
        cache.set("reviews", reviews);
      } else {
        console.log("[cache] Using cached reviews");
      }

      res.render("reviews", {
        title: "My Reviews",
        showFooter: true,
        reviews,
      });

    } catch (err) {
      console.error("[ReviewController.list] Error:", err.message);

      // Fallback to cached reviews or empty array
      const reviews = cache.get("reviews") || [];
      res.render("reviews", {
        title: "My Reviews",
        showFooter: true,
        reviews,
      });
    }
  }

  async detail(req, res) {
  try {
    const reviewId = req.params.id;
    const reviews = cache.get("reviews") || [];

    // Try to find in cache
    let review = reviews.find(r => String(r.id) === reviewId);

    if (!review) {
      console.log("[cache] Review not in cache, fetching from API...");
      const response = await apiClient.get(`/reviews/${reviewId}`);
      review = response.data;

      if (!review) return res.status(404).send("Review not found");
    } else {
      console.log("[cache] Using cached review");
    }

    res.render("reviewDetails", {
      title: `Review: ${review.title || review.id}`,
      showFooter: true,
      review,
    });

  } catch (err) {
    console.error("[ReviewController.detail] Error:", err.message);
    res.status(500).send("Failed to load review");
  }
}

}

module.exports = new ReviewController();
