const mongoose=require("mongoose");


const schema=new mongoose.Schema({


regNo:String,

studentName:String,

title:String,

industry:String,

address:String,

duration:String,

days:Number,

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

'Internship',

schema

);