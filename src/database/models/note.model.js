import mongoose, { Schema } from 'mongoose'

const noteSchema = new mongoose.Schema(
    {
        title:{
            type: String,
            required: true,
            validate:{
                validator: function(input){
                    return input!== input.toUpperCase();
                },
                message:"Title cannot be entirely uppercase"
            },
            minLength :[3,"title must be 3 character at lest"],
            maxLength :[50,"title must be 50 character at most"]
        },
        content:{
            type:String,
            required:true
        },
        user:[{
            type:Schema.Types.ObjectId,
            ref:"User",
            required: true
        }]
    },
    {
        timestamps:true
    }
)

const Note = mongoose.model("Note",noteSchema)
export default Note