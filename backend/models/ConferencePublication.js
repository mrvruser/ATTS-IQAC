const mongoose=require("mongoose");

const schema=new mongoose.Schema({

facultyName:String,

department:String,

academicYear:String,

authorType:String,

coAuthors:[String],

paperTitle:String,

conferenceName:String,

conferenceType:String,

isbn:String,

conferenceDate:String,

venue:String,

proceedingsLink:String,

documentLink:String,

proofs:[String],

status:{

type:String,

default:"Draft"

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

'ConferencePublication',

schema

);