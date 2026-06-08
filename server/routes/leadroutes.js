const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");

// CREATE lead
router.post("/", async (req, res) => {
  const lead = await Lead.create(req.body);
  res.json(lead);
});

// GET all leads
router.get("/", async (req, res) => {
  const leads = await Lead.find();
  res.json(leads);
});

// UPDATE status / notes
router.put("/:id", async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(lead);
});

// DELETE lead
router.delete("/:id", async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;