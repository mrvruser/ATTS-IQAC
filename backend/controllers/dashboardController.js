const User=require("../models/User");

const Target=require("../models/Target");

const Metric=require("../models/Metric");


const Book=require("../models/BookPublication");

const Journal=require("../models/JournalPublication");

const Conference=require("../models/ConferencePublication");


const Patent=require("../models/Patent");

const Placement=require("../models/Placement");

const Internship=require("../models/Internship");

const Nptel=require("../models/Nptel");

const Event=require("../models/Event");

const Mou=require("../models/Mou");



exports.getDashboard=async(req,res)=>{


try{


const users=await User.countDocuments();


const targets=await Target.countDocuments();


const metrics=await Metric.countDocuments();




const books=await Book.countDocuments();

const journals=await Journal.countDocuments();

const conferences=await Conference.countDocuments();


const patents=await Patent.countDocuments();

const placements=await Placement.countDocuments();

const internships=await Internship.countDocuments();


const nptel=await Nptel.countDocuments();

const events=await Event.countDocuments();

const mou=await Mou.countDocuments();




res.json({

    stats: {

        users,

        targets,

        metrics

    },

    publications: {

        books,

        journals,

        conferences,

        patents

    },

    academic: {

        placements,

        internships,

        nptel,

        events,

        mou

    },

    chartData: {

        labels: [

            "Books",

            "Journals",

            "Conferences",

            "Patents",

            "Placements",

            "Internships",

            "NPTEL",

            "Events",

            "MoU"

        ],

        values: [

            books,

            journals,

            conferences,

            patents,

            placements,

            internships,

            nptel,

            events,

            mou

        ]

    },

    recentActivities: [],

    notifications: []

});


}


catch(error){


res.status(500).json({


message:error.message


});


}


};