const Placement=require("../models/Placement");


exports.addPlacement=async(req,res)=>{

try{

const item=new Placement(req.body);

await item.save();

res.status(201).json(item);

}

catch(error){

res.status(500).json(error);

}

};



exports.getPlacements=async(req,res)=>{

const data=await Placement.find();

res.json(data);

};



exports.deletePlacement=async(req,res)=>{

await Placement.findByIdAndDelete(

req.params.id

);

res.json({

message:"Deleted"

});

};