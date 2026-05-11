const express = require("express");
const router = express.Router();
const Provider = require("../models/Provider");


// CREATE PROVIDER
router.post("/", async (req, res, next) => {
  try {
    const existingProvider = await Provider.findOne({
      email: req.body.email,
    });

    if (existingProvider) {
      return res.status(409).json({
        message: "Profile already exists with this email.",
      });
    }

    const provider = await Provider.create(req.body);
    res.status(201).json(provider);
  } catch (error) {
    next(error);
  }
});


// GET ALL + FILTER BY SKILL
router.get("/", async (req, res, next) => {
  try {
    let filter = {};

    if (req.query.skill) {
      filter.skillCategory = req.query.skill;
    }

    const providers = await Provider.find(filter);
    res.json(providers);
  } catch (error) {
    next(error);
  }
});


// GET SINGLE PROVIDER
router.get("/:id", async (req, res, next) => {
  try {
    const provider = await Provider.findById(req.params.id);

    if (!provider) {
      return res.status(404).json({
        message: "Provider not found",
      });
    }

    res.json(provider);
  } catch (error) {
    next(error);
  }
});


// UPDATE PROVIDER
router.patch("/:id", async (req, res, next) => {
  try {
    const provider = await Provider.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!provider) {
      return res.status(404).json({
        message: "Provider not found",
      });
    }

    res.json(provider);
  } catch (error) {
    next(error);
  }
});


// VERIFY PROVIDER (SPECIAL ROUTE)
router.patch("/:id/verify", async (req, res, next) => {
  try {
    const provider = await Provider.findByIdAndUpdate(
      req.params.id,
      { isVerified: true },
      { new: true }
    );

    if (!provider) {
      return res.status(404).json({
        message: "Provider not found",
      });
    }

    res.json(provider);
  } catch (error) {
    next(error);
  }
});


// DELETE PROVIDER
router.delete("/:id", async (req, res, next) => {
  try {
    const provider = await Provider.findByIdAndDelete(req.params.id);

    if (!provider) {
      return res.status(404).json({
        message: "Provider not found",
      });
    }

    res.json({ message: "Provider deleted" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
