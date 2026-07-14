const express=require("express");

const router=express.Router();

const{

protect,

authorize

}=require(

"../middleware/authMiddleware"

);

const{


addTarget,

getTargets,

updateAchievement,

deleteTarget


}=require("../controllers/targetController");




router.post(

"/add",
protect,
authorize("Admin","HoD"),

addTarget

);



router.get(

"/",

getTargets

);



router.put(

"/:id",
protect,
authorize("Admin","HoD"),


updateAchievement

);



router.delete(

"/:id",
protect,
authorize("Admin","HoD"),


deleteTarget

);



module.exports=router;