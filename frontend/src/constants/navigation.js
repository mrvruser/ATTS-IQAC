import {
  LayoutDashboard,
  Users,
  Building2,
  Target,
  Upload,
  FileText,
  Settings,
  User,
  GraduationCap
} from "lucide-react";

export const navigation = {

  Admin: [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
      permission: "dashboard:view"
    },
    {
      name: "Users",
      path: "/users",
      icon: Users,
      permission: "users:view"
    },
    {
      name: "Departments",
      path: "/departments",
      icon: Building2,
      permission: "departments:view"
    },
    {
      name: "Targets",
      path: "/targets",
      icon: Target,
      permission: "targets:view"
    },
    {
      name: "Upload Data",
      path: "/upload",
      icon: Upload,
      permission: "upload:view"
    },
    {
      name: "Reports",
      path: "/reports",
      icon: FileText,
      permission: "reports:view"
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
      permission: "settings:view"
    }
  ],

  Director: [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
      permission: "dashboard:view"
    },
    {
      name: "Reports",
      path: "/reports",
      icon: FileText,
      permission: "reports:view"
    }
  ],

  HoD: [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
      permission: "dashboard:view"
    },
    {
      name: "Faculty",
      path: "/faculty",
      icon: GraduationCap,
      permission: "faculty:view"
    },
    {
      name: "Targets",
      path: "/targets",
      icon: Target,
      permission: "targets:view"
    },
    {
      name: "Upload Data",
      path: "/upload",
      icon: Upload,
      permission: "upload:view"
    },
    {
      name: "Reports",
      path: "/reports",
      icon: FileText,
      permission: "reports:view"
    }
  ],

  Coordinator: [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
      permission: "dashboard:view"
    },
    {
      name: "Upload Data",
      path: "/upload",
      icon: Upload,
      permission: "upload:view"
    },
    {
      name: "Reports",
      path: "/reports",
      icon: FileText,
      permission: "reports:view"
    }
  ],

  Faculty: [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
      permission: "dashboard:view"
    },
    {
      name: "Profile",
      path: "/profile",
      icon: User,
      permission: "profile:view"
    }
  ]

};