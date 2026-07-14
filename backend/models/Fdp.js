const mongoose=require("mongoose");


const schema=new mongoose.Schema({


facultyName:String,


department:String,


fromDate:String,


toDate:String,


eventType:String,


title:String,


mode:String,


organizedBy:String,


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

'Fdp',

schema

);