const express=require("express");

const router=express.Router();

const{

addPublication,

getPublications,

deletePublication

}=require(

"../controllers/journalPublicationController"

);



router.post(

"/add",

addPublication

);



router.get(

"/",

getPublications

);



router.delete(

"/:id",

deletePublication

);



module.exports=router;