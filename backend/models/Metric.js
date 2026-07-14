const mongoose = require("mongoose");

const metricSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true,
        unique:true
    },

    category:{
        type:String,
        required:true
    },

    proofRequired:{
        type:Boolean,
        default:false
    },

    status:{
        type:Boolean,
        default:true
    }

},{
    timestamps:true
});


module.exports = mongoose.model(
    "Metric",
    metricSchema
);