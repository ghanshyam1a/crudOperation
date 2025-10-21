import Product from "../models/product.model.js";

const productController = async(req,res)=>{
    try {
        const {name ,price } = req.body;

        if(!name){
            return res.status(400).json({
                success:false,
                message:" name is required",
            });
        };

        if(!price){
            return res.status(400).json({
                success:false,
                message:"Price is required",
            });
        }

        console.log(name,price);
        const product = await Product.findOne({name});

        if(product){
            return res.status(409).json({
                success:false,
                message:"Product creation failled, already exists!!"
            });
        }

        const newProduct = await new Product({name,price}).save();
        return res.status(201).json({
            success:false,
            message:"Product created successfully",
            data:newProduct,
        });
    } catch (err) {
        return res.status(500).json({
            success:false,
            message:"Server Error",
            err:err.message,
        });
    }
};

export {productController};