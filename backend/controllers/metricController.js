const Metric = require("../models/Metric");



// Add Metric
exports.addMetric = async(req,res)=>{

try{


const{

name,
category,
proofRequired

}=req.body;



const existing=await Metric.findOne({

name

});


if(existing){

return res.status(400).json({

message:"Metric already exists"

});

}



const metric=new Metric({

name,

category,

proofRequired

});


await metric.save();



res.status(201).json({

message:"Metric Added"

});



}

catch(error){

res.status(500).json({

message:error.message

});

}

};







// Get Metrics


exports.getMetrics=async(req,res)=>{


try{


const metrics=await Metric.find();


res.json(metrics);



}

catch(error){


res.status(500).json({

message:error.message

});

}


};






// Delete Metric


exports.deleteMetric=async(req,res)=>{


try{


await Metric.findByIdAndDelete(


req.params.id


);



res.json({

message:"Metric Deleted"

});


}

catch(error){


res.status(500).json({

message:error.message

});

}


};