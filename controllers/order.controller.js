import Order from "../models/order.model.js";

const orderController = async (req,res)=>{
    try {
        const { product ,  user } = req.body;

        if(!product){
            return res.status(400).json({
                success:false,
                message:"product Id is required",
            });
        }

        if(!user){
            return res.status(400).json({
                success:false,
                message:"User id is required",
            });
        }
        
        const newOrder = await new Order({product,user}).save();
        const orderDetails = await Order.findById(newOrder._id).populate("product").populate("user");
        

        return res.status(201).json({
            success:true,
            message:"Order Id created Successfully",
            data:orderDetails,
        });

        

        
    } catch (err) {
        return res.status(500).json({
            success:false,
            message:"Server Error",
            err:err.message,
        });
    }
}

export {orderController};