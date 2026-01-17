const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true,
        unique: true,
    },
    bio: String,
    phone: String,
    gender: String,
    dob: String,
    awatar: String,
    location: String,
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("profile", profileSchema);