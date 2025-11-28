import Product from "../models/Product.js";


export async function getProductsStats(req, res) {
    try {

        const result = await Product.aggregate([{
            // stage 1
            $match: {
                inStock: true,
                price: {
                    $gte: 100
                }
            }
        },
        {
            $group: {
                _id: "$category",
                avgPrice: {
                    $avg: "$price"
                },
                count: {
                    $sum: 1
                }
            }
        }])

        res.status(200).json({
            success: true,
            data: result
        })
    }
    catch (err) {
        console.log(err)
        res.status(500).json({
            success: false,
            message: `Some error occured.`
        })
    }
}

export async function getProductAnalysis(req, res) {
    try {
        const result = await Product.aggregate([{
            $match: {
                category: "Electronics"
            }
        }, {
            $group: {
                _id: null,
                totalRevenue: {
                    $sum: "$price"
                },
                avgPrice: {
                    $avg: "$price"
                },
                maxProductPrice: {
                    $max: "$price"
                },
                minProductPrice: {
                    $min: "$price"
                }
            }
        }, {
            $project: {
                _id: 0,
                totalRevenue: 1,
                avgPrice: 1,
                maxProductPrice: 1,
                minProductPrice: 1,
                priceRange: {
                    $subtract: ["$maxProductPrice", "$minProductPrice"]
                }
            }
        }])

        res.status(200).json({
            success: true,
            data: result
        })
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: `Some error occured.`
        })
    }
}

export async function insertSampleProducts(req, res) {
    try {
        const sampleProducts = [{
            name: "Laptop",
            category: "Electronics",
            price: 999,
            inStock: true,
            tags: ["computer", "tech"]
        },
        {
            name: "Smartphone",
            category: "Electronics",
            price: 699,
            inStock: true,
            tags: ["mobile", "tech"]
        },
        {
            name: "Headphones",
            category: "Electronics",
            price: 199,
            inStock: false,
            tags: ["audio", "tech"]
        },
        {
            name: "Running shoes",
            category: "Sports",
            price: 89,
            inStock: true,
            tags: ["footwear", "running"]
        },
        {
            name: "Novel",
            category: "Books",
            price: 15,
            inStock: true,
            tags: ["fiction", "bestseller"]
        }]

        const result = await Product.insertMany(sampleProducts)
        res.status(201).json({
            success: true,
            data: `Inserted ${result.length} sample products.`
        })
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: `Some error occured.`
        })
    }
}