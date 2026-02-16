import mongoose from "mongoose";
import messageSchema from "./messageSchema.js";

const chatSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    messages:[messageSchema],
    createdAt:{
        type:Date,
        default:Date.now
    }
});

const Chat = mongoose.model("Chat", chatSchema);
export default Chat;