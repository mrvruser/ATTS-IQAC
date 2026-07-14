const mongoose=require("mongoose");

const schema=new mongoose.Schema({

regNo:String,

studentName:String,

jobTitle:String,

mode:String,

company:String,

contactDetails:String,

payScale:String,

appointmentOrderLink:String,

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
'Placement',
schema
);