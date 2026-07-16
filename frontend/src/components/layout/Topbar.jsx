import { Bell, UserCircle } from "lucide-react";

import { useAuth } from "../../context/AuthContext";

function Topbar(){

const{user}=useAuth();

return(

<header

className="

bg-white

shadow-sm

h-20

px-8

flex

items-center

justify-between

"

>

<div>

<h1

className="

text-2xl

font-bold

text-[#131D3B]

"

>

Dashboard

</h1>

<p

className="text-gray-500"

>

Academic Target Tracking System

</p>

</div>

<div

className="

flex

items-center

gap-6

"

>

<Bell

size={22}

/>

<div

className="

flex

items-center

gap-3

"

>

<UserCircle

size={34}

/>

<div>

<p

className="font-semibold"

>

{user?.name}

</p>

<p

className="text-sm text-gray-500"

>

{user?.role}

</p>

</div>

</div>

</div>

</header>

);

}

export default Topbar;