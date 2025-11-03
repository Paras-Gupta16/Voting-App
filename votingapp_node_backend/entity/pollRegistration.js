import mongoose from "mongoose";
const mongo = new mongoose.Schema({
    pollName:{
        type: String,
        required: true
    },
    pollId: {
        type: Number,
        required: true,
        unique: true
    }
},{
    timestamps: true
    }
);

const pollData = mongoose.model("pollRegistration", mongo);
export default pollData;