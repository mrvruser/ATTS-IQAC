const mongoose = require("mongoose");

const schema = new mongoose.Schema(

{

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

publicationCategory:{

type:String,

enum:[

'Book',
'Book Chapter'

],

required:true

},

title:{
type:String,
required:true
},

publisherName:{
type:String
},

isbn:{
type:String
},

publicationMonth:{
type:String
},

publicationYear:{
type:String
},

documentLink:{
type:String
},

proofs:[String],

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


module.exports = mongoose.model(
'BookPublication',
schema
);