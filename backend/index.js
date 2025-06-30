import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";

import userRoute from "./routes/users.js";
import pinRoute from "./routes/pins.js";

dotenv.config();

const app = express();

app.use(express.json());

mongoose
    .connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("MongoDB Connected Sucessfully");
        app.listen(8000,()=>{
        console.log("Backend server is running on Port 8000")
        });
    })
    .catch((err) => console.log(err) );


app.use("/api/users", userRoute);
app.use("/api/pins", pinRoute);

