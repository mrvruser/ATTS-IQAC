import { Plus } from "lucide-react";

function QuickActions() {

    return (

        <div className="bg-white rounded-xl shadow-md p-6">

            <h2 className="text-xl font-semibold mb-6">

                Quick Actions

            </h2>

            <div className="flex gap-4 flex-wrap">

                <button className="bg-[#FF4F01] text-white px-5 py-3 rounded-lg flex items-center gap-2">

                    <Plus size={18}/>

                    Add User

                </button>

                <button className="bg-[#131D3B] text-white px-5 py-3 rounded-lg">

                    Add Target

                </button>

                <button className="bg-green-600 text-white px-5 py-3 rounded-lg">

                    Upload Data

                </button>

                <button className="bg-purple-600 text-white px-5 py-3 rounded-lg">

                    Reports

                </button>

            </div>

        </div>

    );

}

export default QuickActions;