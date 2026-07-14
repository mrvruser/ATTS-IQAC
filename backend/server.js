const express=require("express");

const mongoose=require("mongoose");

const cors=require("cors");

require("dotenv").config();

const authRoutes=require(

"./routes/authRoutes"

);

const userRoutes=require("./routes/userRoutes");

const departmentRoutes=require("./routes/departmentRoutes");

const metricRoutes=require(

"./routes/metricRoutes"

);

const targetRoutes=require("./routes/targetRoutes");

const bookPublicationRoutes=require(

"./routes/bookPublicationRoutes"

);

const journalPublicationRoutes =
require("./routes/journalPublicationRoutes");

const conferencePublicationRoutes=require(

"./routes/conferencePublicationRoutes"

);

const patentRoutes=require(

"./routes/patentRoutes"

);

const eventRoutes=require("./routes/eventRoutes");

const placementRoutes=require("./routes/placementRoutes");
const internshipRoutes=require("./routes/internshipRoutes");
const nptelRoutes=require("./routes/nptelRoutes");
const fdpRoutes=require("./routes/fdpRoutes");
const mouRoutes=require("./routes/mouRoutes");

const dashboardRoutes=require(

"./routes/dashboardRoutes"

);


const app=express();


app.use(cors());

app.use(express.json());


app.use(

"/api/auth",

authRoutes

);

app.use("/api/users",userRoutes);

app.use(

"/api/departments",

departmentRoutes

);

app.use(

"/api/metrics",

metricRoutes

);

app.use(

"/api/targets",

targetRoutes

);

app.use(

"/api/bookpublications",

bookPublicationRoutes

);

app.use(

"/api/journalpublications",

journalPublicationRoutes

);

app.use(

"/api/conferencepublications",

conferencePublicationRoutes

);

app.use(

"/api/patents",

patentRoutes

);

app.use(

"/api/events",

eventRoutes

);

app.use("/api/placements",placementRoutes);

app.use("/api/internships",internshipRoutes);

app.use("/api/nptel",nptelRoutes);

app.use("/api/fdp",fdpRoutes);

app.use("/api/mou",mouRoutes);

app.use("/api/events",eventRoutes);

app.use(

"/api/dashboard",

dashboardRoutes

);


app.get("/",(req,res)=>{

res.send("ATTS Backend Running");

});




mongoose.connect(

"mongodb://127.0.0.1:27017/atts"

)

.then(()=>{


console.log("MongoDB Connected");


})

.catch(err=>{


console.log(err);

});





app.listen(5000,()=>{


console.log("Server running on 5000");

});