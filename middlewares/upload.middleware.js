import multer from "multer";
import { v4 } from 'uuid';
//upload single file upload by upload middleware with channing
//const upload = multer({dest:"uploads"});


// for single file upload

      //  const upload = multer({dest:"uploads"}).single("avatar");

// for multiple file uploads and set limit

        //const upload = multer ({dest:"uploads"}).array("gallery",2);

// for multiple file uploads with multiple fields

// const multipleFilesWithMultipleFiels = multer({dest:"uploads"}).fields([
//     {name:"avatar",maxCount:1},
//     {name:"profile",maxCount:1},
//     {name:"gallery",maxCount:5},
// ]);


const storage = multer.diskStorage({
    destination:(req,file,cb) =>{
        cb(null,true);
    },
    filename:(req,file,cb) =>{
        const orgName = file.originalname;
        cb(null,`${v4()} - {orgName}`);
    }
    });
//    const  filefilter = (req,file,cb) =>{
//         if(file.mimetype === "image/png" || file.mimetype === "image/jpg" || file.mimetype === "image/jpeg"){
//             cb(null,true);
//         }else{
//             cb("uploaded file allowed",false);
//         }
//     };


const upload = multer({
    storage,
    //filefilter,
   // limits:{fileSize:1000000,files:2},
}).array("profile",2);

export default upload;