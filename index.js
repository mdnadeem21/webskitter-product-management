
require('dotenv').config()
const express = require('express')
const connectDB = require('./app/config/db')
// Routes
const productRoutes = require('./app/routes/productRoutes')
const memory_router = require('./app/routes/inMemoryRoute')


// DB Connect
connectDB()
const app=express();
// middleware 
app.use(express.json());

app.get('/',(req,res) => {
    res.send(`<h1>Welcome to the product management app</h1>`)
})
app.use('/api/v1/products',productRoutes)
app.use('/api',memory_router)

const PORT = process.env.PORT

app.listen(PORT,(error)=>{
    if(error){
        console.log(`Error in PORT Listening : ${error.message}`);
    }else{
        console.log("server is running on port ",`http://localhost:${PORT}`);
    }
})