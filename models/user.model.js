import mongoose from "mongoose";

// schema
const userSchema = new mongoose.Schema({
    email:{
    type : String,
    unique : [true,"E-mail must be unique"],
    required : [true,"E-mail is required"],
    trim : true,
    match : [/^[a-zA-Z0-9._%+-]+@gmail\.com$/,"Please enter a valid email"],
},
password:{
    type:String,
    required:true,
    min:[5,"password should be more than 5 character"],
    max:[20,"password should not be more than 20 character"],
    match: [/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,"password format is invalid"],
    },
    role: {
        type:String,
        required:true,
        enum:["admin","user"],
        default:"user",
    },
},
    {
        timestamps:true,
    }
);

export default mongoose.model("User",userSchema);






