const express=require("express");

const router=express.Router();


const{

addPatent,

getPatents,

deletePatent

}=require("../controllers/patentController");



router.post(

"/add",

addPatent

);


router.get(

"/",

getPatents

);


router.delete(

"/:id",

deletePatent

);


module.exports=router;