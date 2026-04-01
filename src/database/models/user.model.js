import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
    firstName: {
        type: String,
        required: true,
        trim: true,
        minLength: [3, "First name should be at least 3 characters"],
        maxLength: [50, "First name should be at maximum 50 characters"]
    },
    midName: {
        type: String,
        required: true,
        trim: true,
        minLength: [3, "Middle name should be at least 3 characters"],
        maxLength: [50, "Middle name should be at maximum 50 characters"]
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
        minLength: [3, "Last name should be at least 3 characters"],
        maxLength: [50, "Last name should be at maximum 50 characters"]
    },
    email: {
        type: String,
        required: true,
        index: {
            name: "email_index",
            unique: true},
        isEmail :true
    },
    password: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,

    },
    age: {
        type: Number,
        required: true,
        min: [18, "You are younger than Required Age"],
        max: [60, "You are Older than Required Age"]
    }
},{
    timestamps:true,
    toJSON:{
        virtuals:true,
        getters:true
    },
    toObject:{
        getters:true,
        virtuals:true
    }
    
})

userSchema.virtual("notes",{
    ref:"Note",
    localField :"_id",
    foreignField :"user"

})
const User = mongoose.model("User",userSchema);
export default User