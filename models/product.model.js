import mongoose, { Types } from "mongoose";

const productSchema = new mongoose.Schema(
    {
    
        name:{
        type:String,
        required:[true,"Product name is required"],
        min:[3,"Product name should be more than 3 characters"],
        unique:true,
        trim:true,
    },
    
        price:{
        type:Number,
        required:true,
        min:[1,"price should be more than 0"],
        trim:true,
    },
    },
    {
        timestamps:true,
    }
);

export default mongoose.model("Product",productSchema);