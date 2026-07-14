const Patent=require("../models/Patent");



exports.addPatent=async(req,res)=>{

try{

const patent=new Patent(req.body);

await patent.save();


res.status(201).json({

message:"Patent Added",

patent

});

}

catch(error){

res.status(500).json({

message:error.message

});

}

};




exports.getPatents=async(req,res)=>{

try{

const data=await Patent.find();

res.json(data);

}

catch(error){

res.status(500).json({

message:error.message

});

}

};




exports.deletePatent=async(req,res)=>{

try{


await Patent.findByIdAndDelete(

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