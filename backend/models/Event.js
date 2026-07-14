const mongoose=require("mongoose");


const schema=new mongoose.Schema({


department:String,


eventDate:String,


eventTitle:String,


eventType:String,


mode:String,


resourcePerson:String,


designation:String,


contactDetails:String,


participants:Number,


sponsorship:String,


reportLink:String,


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

'Event',

schema

);