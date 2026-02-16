import express from "express";
import Chat from "../models/chatSchema.js";
import { protect } from "../Middlewares/authMiddleware.js";

const chatRoute = express.Router();

chatRoute.get('/:userId',protect, async (req, res) => {
  try {
    const { userId } = req.params;
    const chat = await Chat.findOne({ userId });
    res.json(chat || { messages: [] });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default chatRoute;