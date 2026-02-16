import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { handleUserMessage } from './controller/chatController.js';
import chatRoute from './Routes/chatRoute.js';
import authRoute from './Routes/authRoute.js';

dotenv.config();

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Chat bot is running!');
});

app.use('/api/chats', chatRoute);
app.use('/api/auth', authRoute);

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('userMessage', async ({ userId, message }) => {
    // Call controller function
    const aiReply = await handleUserMessage(userId, message);

    // Send reply back to client
    socket.emit('botReply', aiReply);
  });

  socket.on('disconnect', () => console.log('Client disconnected:', socket.id));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
