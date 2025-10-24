import express from "express";
import Booking from "../models/Booking.js";

const router = express.Router();

// POST: simpan booking baru
router.post("/", async (req, res) => {
  try {
    const newBooking = new Booking(req.body);
    await newBooking.save();
    res.status(201).json({ message: "Booking berhasil disimpan!", booking: newBooking });
  } catch (error) {
    console.error("❌ Error saat menyimpan booking:", error);
    res.status(500).json({ message: "Gagal menyimpan booking", error });
  }
});

// GET: ambil semua data booking (buat cek)
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil data" });
  }
});

export default router;
