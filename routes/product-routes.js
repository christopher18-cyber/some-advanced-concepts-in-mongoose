import express from "express"
import { insertSampleProducts, getProductsStats, getProductAnalysis } from "../controllers/product-controller.js"
const router = express.Router()

router.post("/add", insertSampleProducts)

router.get("/stats", getProductsStats)

router.get("/analysis", getProductAnalysis)

export default router