const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    email :{
        type:String,
        required:[true,"You must enter the email"],
        trim:true,
        lowercase:true,
        match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/ , "Please enter a valid email address"],
        unique:[true,"Email already exists"]

    },
    name:{
        type:String,
        required:[true,"name is required for creating an account"]
    },
    password:{
        type:String,
        required:[true,"password is required for creating an account"],
        minlenght:[6,"Password should contain at least 6 letters"],
        select:false //password will not come to the queries ,


    }
},{timestamps:true});


userSchema.pre("save", async function (next) {
    if(!this.isModified("password")){
        return next();
    }
    const hash = await bcrypt.hash(this.password,10);
    this.password = hash;
    return next();
    
});

userSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password,this.password)
    
}


const userModel = mongoose.model("user",userSchema);

module.exports = userModel