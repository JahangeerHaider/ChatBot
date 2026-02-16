import Chat from '../models/chatSchema.js';
import { getAIResponse } from '../services/aiServices.js';

// Function to handle a user message
export const handleUserMessage = async (userId, message) => {
  try {
    // 1️⃣ Find existing chat for user or create new
    let chat = await Chat.findOne({ userId });
    if (!chat) {
      chat = new Chat({ userId, messages: [] });
    }

    // 2️⃣ Save the user message
    chat.messages.push({ role: 'user', content: message });
    await chat.save();

    // 3️⃣ Get AI reply from AI service
    const aiReply = await getAIResponse(chat.messages);

    // 4️⃣ Save AI reply
    chat.messages.push({ role: 'bot', content: aiReply });
    await chat.save();

    // 5️⃣ Return AI reply to Socket.IO
    return aiReply;
  } catch (err) {
    console.log('Chat Controller Error:', err);
    return 'Sorry, something went wrong!';
  }
};
