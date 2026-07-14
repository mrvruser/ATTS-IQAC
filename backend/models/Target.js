const mongoose = require("mongoose");

const targetSchema = new mongoose.Schema(

{

department:{

type:mongoose.Schema.Types.ObjectId,

ref:"Department",

required:true

},


academicYear:{

type:String,

required:true

},


metric:{

type:mongoose.Schema.Types.ObjectId,

ref:"Metric",

required:true

},


targetValue:{

type:Number,

default:0

},


achievedValue:{

type:Number,

default:0

},



status:{

type:String,

enum:[

"Draft",
"Submitted",
"Approved",
"Rejected"

],

default:"Draft"

},


remarks:{

type:String,

default:""

},



createdBy:{

type:mongoose.Schema.Types.ObjectId,

ref:"User"

},



approvedBy:{

type:mongoose.Schema.Types.ObjectId,

ref:"User"

}


},

{

timestamps:true

}

);


module.exports=mongoose.model(

"Target",

targetSchema

);