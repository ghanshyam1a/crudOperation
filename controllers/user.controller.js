import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/mail.utils.js";

// register controller -- create

const registerController = async(req,res) =>{
     console.log(req.files);
    try {
        
        const { email , password } = req.body;

        //if email is required

        if(!email){
            return res.status(400).json({
                success:false,
                message:"Email is required",
            });
        }
        if(!password){
            return res.status(400).json({
                status:false,
                message:"password is required",
            });
        }
 // check if the user already exists
        const user = await User.findOne({email});
        if(user){
            return res.status(409).json({
                success:false,
                message:"account Exists!! Please LogIn",
            });
        }

        // encrypting the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password,saltRounds);
        
        // initiate a new user and save it to the db

        const newUser = await new User({
            email,
            password:hashedPassword,
        }).save();

        //send registeration email to user

        sendEmail(newUser.email);
        return res.status(201).json({
            success:true,
            message:"New User has Registered",
            data:newUser, 
        });

    } catch (err) {
        res.status(500).json({
            success:false,
            message:"Server Error",
            err:err.message,
        });
    }
};


// login controller 

const logInController = async (req,res) =>{
    try {
        const { email , password } = req.body;
        if(!email){
            return res.status(400).json({
                success:false,
                message:"Email is required",
            });
        }
        
        if(!password){
            return res.status(400).json({
                success:false,
                message:"Password is required",
            });
        }

        const user = await User.findOne({ email });

        if(!user){
            return res.status(404).json({
                success:false,
                message:"user not found",
            });
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.status(400).json({
                success:false,
                message:"Email or Password is Invalid",
                
            });
        }

        const userDetails = {
            id:user._id,
            email:user.email,
            role:user.role,
        };

        const authToken = await jwt.sign(userDetails,process.env.JWT_SECRET,{
            expiresIn:24 * 60 * 60 *1000,
        });

        res.cookie("authToken",authToken,{
            httpOnly:true,
            secure:process.env.NODE_ENV === "production",
            maxAge:24 * 60 * 60 * 1000,
            path : "/",
        });

        return res.status(200).json({
            success:true,
            message:"User has logged in successfully",
            data:user,
        });

    } catch (err) {
        return res.status(500).json({
            success : false,
            message : "Server Error",
            err:err.message,
        });
    }
};

// logout controller

const logOutController = async(req,res) =>{
    try {
        res.clearCookie("authToken",{
            httpOnly:process.env.COOKIE_HTTPONLY,
            secure:process.env.NODE_ENV === "production",
            path:"/",
        });

        return res.status(200).json({
            success:true,
            message:"Logged Out Successfully",
        });
        
    } catch (err) {
        return res.status(500).json({
            success:false,
            message:"server error",
        });
    }
};

// fetch all users -- read

const fetchAllUser = async (req,res) =>{
    try {
        
        const page =  parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip =  (page-1) *limit;
        
        
        const totalUsers = await User.countDocuments();

        const users = (await User.find().sort({createdAt: - 1}).limit(limit).skip(skip));

        if(users.length === 0){
            return res.status(404).json({
                success:false,
                message:"user not found",
            });
        }

        return res.status(200).json({
            success:true,
            message:"User has founded",
            total:totalUsers,
            data:users,
            pagination:{
                totalUsers,
                limit,
                page,
                totalPages:Math.ceil(totalUsers/limit),
                hasNextPage: page * limit < totalUsers,
                hasPrevPage: page > 1,
            }

        });

    } catch (err) {
        return res.status(500).json({
            success:false,
            message:"Server Error",
            err:err.message,
        })
    }
};

// fetch a user by ID using params -- read

const fetchAUserByIdController = async(req,res) =>{
    try {
        const { uid } = req.params;
        const user = await User.findById(uid);

        if(!user){
            return res.status(404).json({
                success:false,
                message:"no user found",
            });
        }

        return res.status(200).json({
            success:true,
            message:"User has founded",
            data:user,
        })
    } catch (err) {
        return res.status(500).json({
            success:false,
            message:"Server Error",
            err:err.message,
        });
    }
};

// fetch a user by query -- read

const fetchAUserByQuery = async(req,res) =>{
    try {
        const { uid } = req.query;
        const user = await User.findById(uid);

        if(!user){
            return res.status(404).json({
                success:false,
                message:"user not found",
            });
        }

        return res.status(200).json({
            success:true,
            message:"User has founded",
            data:user,
        });

    } catch (err) {
        return res.status(500).json({
            success:false,
            message:"Server Error",
            err:err.message,
        })
    }
};

// fetch a user with other details (without id) -- read

const fetchAUserWithoutDetails = async(req,res) =>{
    try {

        const { email } = req.body;
        const user = await User.findOne({ email });

        if(!user){
            return res.status(404).json({
                success:false,
                message:"user not found",
            });
        }

        return res.status(200).json({
            success:true,
            message:"User has founded",
            data:user,
        })
    } catch (err) {
        return res.status(500).json({
            success:false,
            message:"Server Error",
            err:err.message,
        });
    }
};

// update a user

const updateUserController = async(req,res) =>{
    try {
        const {uid} = req.params;
        const {password} = req.body;

        if(!uid){
            return res.status(400).json({
                success:false,
                message: "User id is required",
            });
        }

        if(!password){
            return res.status(400).json({
                success:false,
                message:"Password is required",
            });
        }


        const saltRounds =10;
        const hashedpassword = await bcrypt.hash(password,saltRounds);
        const user = await User.findByIdAndUpdate(uid,
            {password:hashedpassword},
            {new:true}
        );


        if(!user){
            return res.status(404).json({
                success:false,
                message:"user not found",
            });
        }

        return res.status(200).json({
            success:true,
            message:"userDetails has updated",
            data:user,
            
        })
    } catch (err) {
        return res.status(500).json({
            success:false,
            message:"Server Error",
            err:err.message,
        });
    }
};

// delete a user

const deleteUserController = async(req,res) =>{
    try {
    
        const {uid} = req.query;
        if(!uid){
            return res.status(400).json({
                success:false,
                message:"user id is required",
            });
        }

        await User.findByIdAndDelete(uid);

        return res.status(200).json({
            success:true,
            message:"user details deleted successfullt",
        });
    
    } catch (err) {
        return res.status(500).json({
            success:false,
            message:"Server Error",
            err:err.message,
        });
    }
};

// delete a user without query or params

const deleteAUserController = async(req,res) =>{
    try {
    const {email} = req.body;
    
    if(!email){
        return res.status(404).json({
            success:false,
            message:"email is required",
        });
    }

    await User.deleteOne({email});

    return res.status(200).json({
        success:true,
        message:"user deleted successfully",
    });
    } catch (err) {
        return res.status(500).json({
            success:false,
            message:"server error",
            err:err.message,
        });
    }
};
export { 
    registerController, 
    logInController, 
    fetchAllUser, 
    fetchAUserByIdController, 
    fetchAUserByQuery, 
    fetchAUserWithoutDetails,
    updateUserController,
    deleteUserController,
    deleteAUserController,
    logOutController
};