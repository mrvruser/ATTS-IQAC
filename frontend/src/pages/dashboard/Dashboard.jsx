import { useAuth } from "../../context/AuthContext";

import AdminDashboard from "./AdminDashboard";
import DirectorDashboard from "./DirectorDashboard";
import HodDashboard from "./HodDashboard";
import CoordinatorDashboard from "./CoordinatorDashboard";
import FacultyDashboard from "./FacultyDashboard";

function Dashboard() {

    const { user } = useAuth();

    if (!user) {

        return null;

    }

    switch (user.role) {

        case "Admin":
            return <AdminDashboard />;

        case "Director":
            return <DirectorDashboard />;

        case "HoD":
            return <HodDashboard />;

        case "Coordinator":
            return <CoordinatorDashboard />;

        case "Faculty":
            return <FacultyDashboard />;

        default:
            return <h1>Unauthorized</h1>;

    }

}

export default Dashboard;