import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}
));
app.use(express.json({limit:"16kb"}));
app.use(express.urlencoded({extended:true,limit:"16kb"}));
app.use(express.static("public"));
app.use(cookieParser());

// Routes
import indexRouter from "./routes/index.routes.js";
import userRouter from "./routes/user.routes.js";
import loginRoutes from "./routes/login.route.js";
import signupRoutes from "./routes/signup.route.js";
import postRoutes from "./routes/post.routes.js";
import commentRoutes from "./routes/comments.routes.js";

app.use("/signup", signupRoutes);
app.use("/api", indexRouter);
app.use("/api/users", userRouter);
app.use("/api/user", userRouter); // Alternative route for user
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);
app.use("/login", loginRoutes);


export default app;