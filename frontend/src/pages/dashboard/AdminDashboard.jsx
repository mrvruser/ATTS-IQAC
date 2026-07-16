import { useEffect, useState } from "react";

import MainLayout from "../../components/layout/MainLayout";

import StatCard from "../../components/cards/StatCard";

import { getDashboard } from "../../services/dashboardService";

import DashboardChart from "../../components/dashboard/DashboardChart";

import RecentActivity from "../../components/dashboard/RecentActivity";

import QuickActions from "../../components/dashboard/QuickActions";

import {
    Users,
    Target,
    BookOpen,
    ChartColumn
} from "lucide-react";

function AdminDashboard(){

const[data,setData]=

useState(null);

const chartData = {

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

        data.books,

        data.journals,

        data.conferences,

        data.patents,

        data.placements,

        data.internships,

        data.nptel,

        data.events,

        data.mou

    ]

};

useEffect(()=>{

loadDashboard();

},[]);

const loadDashboard=

async()=>{

const response=

await getDashboard();

setData(response);

};

if(!data){

return(

<MainLayout>

Loading...

</MainLayout>

);

}

return(

<MainLayout>

<DashboardHeader

title="Admin Dashboard"

subtitle="Academic Target Tracking System"

/>

<div

className="

grid

grid-cols-4

gap-6

"

>

<StatCard
    title="Users"
    value={data.stats.users}
    icon={Users}
    color="text-blue-600"
    description="Registered Users"
/>

<StatCard
    title="Targets"
    value={data.stats.targets}
    icon={Target}
    color="text-green-600"
    description="Configured Targets"
/>

<StatCard
    title="Metrics"
    value={data.stats.metrics}
    icon={ChartColumn}
    color="text-orange-500"
    description="Available Metrics"
/>

<StatCard
    title="Books"
    value={data.publications.books}
    icon={BookOpen}
    color="text-purple-600"
    description="Book Publications"
/>

</div>

<div className="grid grid-cols-12 gap-6 mt-8">

    <div className="col-span-8">

        <DashboardChart chartData={chartData}/>

    </div>

    <div className="col-span-4">

        <RecentActivity/>

    </div>

</div>

<div className="mt-8">

    <QuickActions/>

</div>

</MainLayout>

);

}

export default AdminDashboard;