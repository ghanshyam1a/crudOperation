import express from "express";
import dotenv from "dotenv";
import connection from "./config/db.js";
import morgan  from "morgan";
import colors from "colors";
import cors from "cors";
import userRoutes from "./routes/user.routes.js";
import productRoutes from './routes/product.route.js';
import orderRoutes from './routes/order.route.js';
import cookieParser from "cookie-parser";




// express initialization
const app = express();

// configuration
dotenv.config();
const PORT = process.env.PORT || 8500;


// start the connection

connection();

// middleware

app.use(cors({
    origin:"http://localhost:5173",
    credential:true,
}));
app.use(express.json());
app.use(cookieParser());
app.use(morgan());
app.use(express.urlencoded({extended:true}));

app.use(process.env.API_VERSION,userRoutes);
app.use(process.env.API_VERSION,productRoutes);
app.use(process.env.API_VERSION,orderRoutes);


// PORT listing

app.listen(PORT,() =>{
    console.log(colors.bgYellow(`The server is running on port no: ${PORT}`));
});