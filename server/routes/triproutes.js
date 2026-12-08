
const express = require("express");
const router = express.Router();

const Trip = require("../models/Trip");

// 1. Add a new trip
router.post("/", async (req, res) => {
    try {
        const trip = new Trip(req.body);
        await trip.save();

        res.status(201).json({
            message: "Trip added successfully!",
            trip
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 2. Get all trips
router.get("/", async (req, res) => {
    try {
        const trips = await Trip.find();
        res.json(trips);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 3. Get one trip
router.get("/:id", async (req, res) => {
    try {
        const trip = await Trip.findById(req.params.id);

        if (!trip) {
            return res.status(404).json({
                message: "Trip not found"
            });
        }

        res.json(trip);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 4. Update a trip
router.put("/:id", async (req, res) => {
    try {
        const trip = await Trip.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!trip) {
            return res.status(404).json({
                message: "Trip not found"
            });
        }

        res.json({
            message: "Trip updated successfully!",
            trip
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 5. Delete a trip
router.delete("/:id", async (req, res) => {
    try {
        const trip = await Trip.findByIdAndDelete(req.params.id);

        if (!trip) {
            return res.status(404).json({
                message: "Trip not found"
            });
        }

        res.json({
            message: "Trip deleted successfully!"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});
router.put("/:id", async (req, res) => {
  try {
    const updatedTrip = await Trip.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedTrip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    res.json(updatedTrip);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
module.exports = router;
