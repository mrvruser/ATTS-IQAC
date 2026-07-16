import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { navigation } from "../../constants/navigation";

function Sidebar() {

    const { user } = useAuth();

    const menu = navigation[user?.role] || [];

    return (

        <aside className="w-64 min-h-screen bg-[#131D3B] text-white shadow-lg">

            <div className="h-20 flex items-center justify-center border-b border-slate-700">

                <h1 className="text-3xl font-bold tracking-wide">

                    ATTS

                </h1>

            </div>

            <nav className="mt-5">

                {

                    menu.map((item)=>{

                        const Icon=item.icon;

                        return(

                            <NavLink

                                key={item.path}

                                to={item.path}

                                className={({isActive})=>

                                `

                                flex

                                items-center

                                gap-3

                                px-6

                                py-4

                                transition-all

                                ${

                                    isActive

                                    ?

                                    "bg-[#FF4F01]"

                                    :

                                    "hover:bg-slate-700"

                                }

                                `

                                }

                            >

                                <Icon size={20}/>

                                {item.name}

                            </NavLink>

                        );

                    })

                }

            </nav>

        </aside>

    );

}

export default Sidebar;