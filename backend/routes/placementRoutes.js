const express=require("express");

const router=express.Router();


const{

addPlacement,

getPlacements,

deletePlacement

}=require("../controllers/placementController");



router.post("/add",addPlacement);

router.get("/",getPlacements);

router.delete("/:id",deletePlacement);


module.exports=router;