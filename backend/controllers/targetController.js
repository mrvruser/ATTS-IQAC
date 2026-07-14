const Target=require("../models/Target");




// Add Target


exports.addTarget=async(req,res)=>{


try{


const target=new Target(req.body);


await target.save();



res.status(201).json({

message:"Target Added",

target


});


}


catch(error){


res.status(500).json({

message:error.message

});


}


};




// Get Targets



exports.getTargets=async(req,res)=>{


try{


const targets=await Target.find()

.populate("department")

.populate("metric")

.populate("createdBy")

.populate("approvedBy");



res.json(targets);



}


catch(error){


res.status(500).json({

message:error.message

});


}


};







// Update Achievement



exports.updateAchievement=async(req,res)=>{


try{


const target=await Target.findByIdAndUpdate(


req.params.id,


req.body,


{

new:true

}


);



res.json(target);



}


catch(error){


res.status(500).json({

message:error.message

});


}


};







// Delete



exports.deleteTarget=async(req,res)=>{


try{


await Target.findByIdAndDelete(


req.params.id

);



res.json({


message:"Deleted"


});


}



catch(error){


res.status(500).json({


message:error.message


});


}


};
