const mongoose = require('mongoose')
const { MongoMemoryServer} = require('mongodb-memory-server');
process.env.DEBUG = 'mongodb-memory-server:*';

// mongodb-mermory-server

// const connectDB = async () => {
//     try {
//         let connection;
//         // Check environment test or dev
//         if(process.env.NODE_ENV == 'test' || process.env.NODE_ENV == 'development' ){
//             // connect to MongoDB Memory Server
//             const mongoServer = await  MongoMemoryServer.create({
//                 binary:{
//                     version : '4.2.0'
//                 }
//             });
//             const mongoUri = mongoServer.getUri(); // get URI for in-memory mongoDB

//             // Connect Mongoose to in-memory instance
//             connection = await mongoose.connect(mongoUri)
//             console.log('Connected to MongoDB Memory Server');
//         }else{
//             // Connect to the real MongoDB instance (Production)
//             conn = await mongoose.connect(process.env.MONGODB_URI);
//             console.log('Connected to MongoDB ');
//         }
//     } catch (error) {
//         console.error('Error connecting to database:', error);
//         throw error;
//     }
// }

const connectDB = async() => {
    try {
        const connect = await mongoose.connect(process.env.MONGODB_URI)
        console.log(`MongoDB Connected sucessfully...`)
    } catch (error) {
        console.log(`Error in MongoDB connection : ${error}`)
    }
}

module.exports = connectDB