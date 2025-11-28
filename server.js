import dotenv from "dotenv"
dotenv.config()
import express from "express"
import mongoose from "mongoose"
import productRoutes from "./routes/product-routes.js"
import bookRoutes from "./routes/book-routes.js"
const app = express()


const PORT = process.env.PORT || 3000
mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log("mongoDB is connected successfully.")
}).catch((err) => {
    console.log(err)
})

app.use(express.json())

app.use("/products", productRoutes)
app.use("/reference", bookRoutes)

app.listen(PORT, () => {
    console.log(`Server is now running on the port ${PORT}`)
})