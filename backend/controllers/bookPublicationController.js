const BookPublication=require("../models/BookPublication");



// Add Publication


exports.addPublication=async(req,res)=>{


try{


const publication=new BookPublication(

req.body

);


await publication.save();



res.status(201).json({

message:"Publication Added",

publication

});


}


catch(error){


res.status(500).json({

message:error.message

});

}


};




// Get Publications



exports.getPublications=async(req,res)=>{


try{


const data=await BookPublication.find();



res.json(data);


}



catch(error){


res.status(500).json({

message:error.message

});

}


};





// Delete Publication



exports.deletePublication=async(req,res)=>{


try{


await BookPublication.findByIdAndDelete(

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