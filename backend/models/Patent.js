const mongoose = require("mongoose");


const patentSchema = new mongoose.Schema({


facultyName:{
type:String,
required:true
},


department:{
type:String,
required:true
},


academicYear:{
type:String,
required:true
},


category:{

type:String,

enum:[

'Patent',

'Copyright'

],

required:true

},


title:{
type:String,
required:true
},


patentNumber:{
type:String
},


publicationDate:{
type:String
},


documentLink:{
type:String
},


status:{

type:String,

enum:[

'Draft',
'Submitted',
'Approved',
'Rejected'

],

default:'Draft'

},


createdBy:{

type:mongoose.Schema.Types.ObjectId,

ref:'User'

},


approvedBy:{

type:mongoose.Schema.Types.ObjectId,

ref:'User'

}

},

{

timestamps:true

}

);


module.exports=mongoose.model(

'Patent',

patentSchema

);