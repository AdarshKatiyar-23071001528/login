import express from 'express';
import { config } from 'dotenv';
import mongoose from 'mongoose';
import userRouter from './Routes/User.js';
import cors from 'cors';


// for parse in json format
import bodyParser from 'express';

config()
const app = express();
const port = process.env.PORT;

app.use(cors({
    origin:true,
    method :['GET','POST','PUT','DELETE'],
    credentials:true
}))
app.use(bodyParser.json());
//home Router
app.get('/',(req,res)=>res.json({
    messsage: "Home Router"
}))
// user router
app.use('/api/user',userRouter);

// connect mongodb
mongoose.connect(process.env.MONGO_URL,{
    dbName:"revision"
})
.then(()=>console.log("Database connect"))
.catch(err=> console.log(err.message));




app.listen(port ,()=> console.log(`Server is Running on ${port}`));
