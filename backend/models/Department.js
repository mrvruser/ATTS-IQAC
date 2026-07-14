const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema(

{

name:{
type:String,
required:true,
unique:true
},

code:{
type:String,
required:true,
unique:true
},

hod:{
type:mongoose.Schema.Types.ObjectId,
ref:"User",
default:null
},

coordinators:[{

type:mongoose.Schema.Types.ObjectId,
ref:"User"

}],

status:{
type:Boolean,
default:true
}

},

{
timestamps:true
}

);

module.exports=mongoose.model(
"Department",
departmentSchema
);