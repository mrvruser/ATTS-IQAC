const express=require("express");

const router=express.Router();

const{

protect,

authorize

}=require(

"../middleware/authMiddleware"

);

const{


addMetric,

getMetrics,

deleteMetric


}=require("../controllers/metricController");



router.post(

"/add",
protect,
authorize("Admin"),

addMetric

);



router.get(

"/",

getMetrics

);



router.delete(

"/:id",
protect,
authorize("Admin"),


deleteMetric

);



module.exports=router;