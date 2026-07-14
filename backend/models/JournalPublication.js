const mongoose = require("mongoose");

const schema = new mongoose.Schema({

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

authorType:{
type:String
},

coAuthors:[String],

paperTitle:{
type:String,
required:true
},

journalName:{
type:String
},

journalType:{
type:String
},

issn:{
type:String
},

volumeIssue:{
type:String
},

publicationMonth:{
type:String
},

publicationYear:{
type:String
},

doi:{
type:String
},

journalLink:{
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
'JournalPublication',
schema
);