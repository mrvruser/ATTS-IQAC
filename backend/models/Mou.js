const mongoose=require("mongoose");


const schema=new mongoose.Schema({


department:String,


signedDate:String,


organization:String,


validUpto:String,


purpose:String,


documentLink:String,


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

'Mou',

schema

);