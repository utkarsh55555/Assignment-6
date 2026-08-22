const mongoose = require("mongoose");

const staffSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        maxlength: 50,
        minlength: 2
    },
    email:{
        type: String,
        required: true,
        maxlength: 100,
        unique: true,
        lowercase: true,
        trim: true
    },
    password:{
        type: String,
        required: true,
        minlength: 6
    },
    department:{
        type: String,
        required: true,
        enum: ["sales","support","warehouse"]
    }
});

const bcrypt = require("bcrypt");

staffSchema.pre("save", async function () {
if (!this.isModified("password")) return;
this.password = await bcrypt.hash(this.password, 10);
});


module.exports = mongoose.model("Staff", staffSchema)