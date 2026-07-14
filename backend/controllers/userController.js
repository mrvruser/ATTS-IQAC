const User = require("../models/User");
const bcrypt = require("bcryptjs");




// Register User

exports.registerUser = async(req,res)=>{

try{


const{
name,
email,
password,
role,
department,
phone

}=req.body;



// Check Existing

const existing=await User.findOne({email});


if(existing){

return res.status(400).json({

message:"User already exists"

});

}



// Hash password

const salt=await bcrypt.genSalt(10);


const hashedPassword=await bcrypt.hash(password,salt);




const user=new User({

name,

email,

password:hashedPassword,

role,

department,

phone

});


await user.save();



res.status(201).json({

message:"User Created Successfully"

});


}


catch(error){


res.status(500).json({

message:error.message

});


}

};








// Get Users


exports.getUsers=async(req,res)=>{


try{


const users=await User.find().select("-password");


res.json(users);


}


catch(error){


res.status(500).json({

message:error.message

});


}


};
