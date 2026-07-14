const JournalPublication = require("../models/JournalPublication");


// ADD
exports.addPublication = async(req,res)=>{

try{

const publication =
new JournalPublication(req.body);

await publication.save();

res.status(201).json({

message:"Journal Publication Added",

publication

});

}

catch(error){

res.status(500).json({

message:error.message

});

}

};



// GET

exports.getPublications = async(req,res)=>{

try{

const data=
await JournalPublication.find();

res.json(data);

}

catch(error){

res.status(500).json({

message:error.message

});

}

};


// DELETE


exports.deletePublication = async(req,res)=>{

try{

await JournalPublication.findByIdAndDelete(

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