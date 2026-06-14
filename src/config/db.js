const mongoose = require("mongoose");


async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log("Connected to DB");
    }).catch((err) => {
        console.log(err + "there is some error connecteing to database");
        process.exit(1); //this will stop the server because without database server can not do anything 

    })
    
}


module.exports = connectDB