const Product = require('../models/productModles')


class InMemoryController{
    async getInMemoryData(req, res) {
        try{
            const products=await Product.find();
            res.status(200).json(products);
        }catch(err){
            res.status(500).json({error: 'Internal Server Error'});
        }
    }

    async postInMemoryData(req, res) {
        try{
            const {
                name,
                description,
                shortDescription,
                brand,
                category,
                price,
                discountPrice,
                currency,
                variants,
                images,
                tags,
                status,
            }=req.body;
            if(!name || !description){
                return res.status(400).json({error: 'All fields are required'});
            }
            const product=new Product({name,
                description,
                shortDescription,
                brand,
                category,
                price,
                discountPrice,
                currency,
                variants,
                images,
                tags,
                status});
            await product.save();
            res.status(201).json(product);

        }catch(err){
            console.log("Error : ",err.message)
            res.status(500).json({error: 'Internal Server Error'});
        }
    }
}

module.exports =  new InMemoryController;