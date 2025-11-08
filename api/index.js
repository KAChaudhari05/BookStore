import express, { response } from 'express';
import connectDB from '../config/db.js';
import authRoutes from "../routes/auth.routes.js"
import booksRoutes from "../routes/book.routes.js"
import orderRoutes from "../routes/order.routes.js"
import aiRoutes from "../routes/ai.routes.js"

const app=express();

app.use(express.json());

connectDB()

const PORT=5000;

app.get("/", (req, res) => {
    res.send("Books Store API is Running");
})
app.use("/api/auth",authRoutes)
app.use("/api/books",booksRoutes)
app.use("/api/order",orderRoutes)
app.use("/api/ai",aiRoutes)

app.listen(PORT,()=>{      //listen server start karun dete
    console.log(`Server is running at ${PORT}`);
});