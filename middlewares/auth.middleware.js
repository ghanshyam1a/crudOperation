import jwt from "jsonwebtoken";

const isAdmin = (req, res,next) =>{
    try {
            console.log(req.cookies);
            const authToken = req.cookies.authToken;

    if(!authToken){
        return res.status(401).json({
            success:false,
            Message:"Invalid request,authtoken is missing",
        });
    }

    const userDetails = jwt.verify(authToken, process.env.JWT_SECRET);

    
    const {role} = userDetails;
    if(role !== "admin"){
        return res.status(401).json({
            success:false,
            message:"you are not authorized to access this information",
        }); 
    }

    req.user = userDetails;

    next();
    } catch (err) {
        console.log(err);
    }
};

export default isAdmin;