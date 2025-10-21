import mongoose from "mongoose";
import colors from "colors";
const connection = async() =>{
    try {
        const connectionString = process.env.MONGO_URI;
        const connectDB = await mongoose.connect(`${connectionString}`);
        connectDB?console.log(colors.bgYellow(`Database has Connected successfully`)):console.log(colors.bgYellow(`DB has not connected`));
    } catch (err) {
        console.log(err.message);
    }
};

export default connection;