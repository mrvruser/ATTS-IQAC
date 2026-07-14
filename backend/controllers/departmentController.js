const Department=require("../models/Department");



// Add Department

exports.addDepartment=async(req,res)=>{


try{


const{

name,
code

}=req.body;



const existing=await Department.findOne({

code

});



if(existing){

return res.status(400).json({

message:"Department Exists"

});

}




const department=new Department({

name,
code

});


await department.save();



res.status(201).json({

message:"Department Added"

});


}


catch(error){


res.status(500).json({

message:error.message

});


}


};






// Get Departments



exports.getDepartments=async(req,res)=>{


try{


const departments=await Department.find();


res.json(departments);


}


catch(error){


res.status(500).json({

message:error.message

});


}


};