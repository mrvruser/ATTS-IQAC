const mongoose=require("mongoose");


const schema=new mongoose.Schema({


candidateName:String,


department:String,


category:String,


courseTitle:String,


session:String,


grade:String,


certificateLink:String,


status:{
type:String,
default:"Draft"
}

},

{
timestamps:true
}

);



module.exports=mongoose.model(

'Nptel',

schema

);