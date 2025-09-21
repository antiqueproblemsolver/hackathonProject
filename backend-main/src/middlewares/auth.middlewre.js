import express from "express";
import mongoose from "mongoose";

const app = express();

// body parser
app.use(express.json());  // <-- yeh required hai

// agar form-data bhejna ho to:
import bodyParser from "body-parser";
app.use(bodyParser.urlencoded({ extended: true }));

// routes
import signupRoute from "./routes/signup.route.js";
import loginRoute from "./routes/login.route.js";

app.use("/", signupRoute);
app.use("/", loginRoute);
