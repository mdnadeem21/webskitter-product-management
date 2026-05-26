const Product = require('../../app/models/productModles')

class ProductController{
    async createProduct(req,res){
        try {
            const{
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
                isDeleted,
                ratings,
            } = req.body
            if((!name || !description)){
                return res.status(400)
                            .json({
                                status:false,
                                message:"Name and Description are required"
                            })
            }
            const product = new Product({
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
                status
            })

            const data = await product.save();
            return res.status(201).json({
                status:true,
                message:"Product created successfully",
                data:data
            })
        } catch (error) {
            return res.status(500).json({
                status:false,
                message:"something went wrong in product creation",
                error:error.message
            })
        }
    }
    async getAllProduct(req,res){
        try {
            const products = await Product.find({
                    isDeleted:false
              });
            return res.status(200)
                        .json({
                            status:true,
                            total:products.length,
                            message:"Product fetched successfully",
                            data:products
                        })
        } catch (error) {
            return res.status(500).json({
                status:false,
                message:"something went wrong in get product",
                error:error.message
            })
        }
    }

    async getProductById(req,res){
        try {
            const { id } = req.params;
            const product = await Product.findById({
                _id:id,
                isDeleted:false});

            if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
            }

            return res.status(200).json({
            success: true,
            data: product,
            });
        } catch (error) {
            return res.status(500).json({
                status: false,
                message: "something went wrong",
                error: error.message,
              });
        }
    }

    async updateProduct(req,res){
        try {
            const id = req.params.id
            const updatedProduct = await Product.findByIdAndUpdate(
                {   _id:id,
                    isDeleted:false
                },
                    req.body,
                    {new:true})

            if(!updatedProduct){
                return res.status(404)
                            .json({
                                status:false,
                                message:"Product not found"
                            })
            }
            return res.status(200).json({
                status: true,
                message: "Product updated successfully",
            });
        } catch (error) {
            return res.status(500).json({
                status: false,
                message: "something went wrong in updation",
                error: error.message,
              });
        }
    }

    async softDelete(req,res){
        try {
            const id = req.params.id;
            const deletedProduct = await Product.findByIdAndUpdate({
                    _id:id,
                },{
                    isDeleted:true
                },{new:true})
            if(!deletedProduct){
                return res.status(404)
                            .json({
                                status:false,
                                message:"Product not found"
                            })
            }
        
            return res.status(200).json({
                status: true,
                message: "Product deleted successfully",
            });
        } catch (error) {
            return res.status(500).json({
                status: false,
                message: "something went wrong in deletion.",
                error: error.message,
              });
        }
    }
}

module.exports = new ProductController();