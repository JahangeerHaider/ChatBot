import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    role:{
        type:String,
        required:true,
        enum:["user","bot"]
    },
    content:{
        type:String,
        required:true
    }
},{
    timestamps:true
});

export default messageSchema;