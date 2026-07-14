const express=require("express");

const router=express.Router();

const{

protect,

authorize

}=require(

"../middleware/authMiddleware"

);

const{


addPublication,

getPublications,

deletePublication


}=require(

"../controllers/bookPublicationController"

);




router.post(

"/add",
protect,
authorize("Admin","HoD","Coordinator"),

addPublication

);



router.get(

"/",

getPublications

);



router.delete(

"/:id",
protect,
authorize("Admin","HoD","Coordinator"),

deletePublication

);



module.exports=router;