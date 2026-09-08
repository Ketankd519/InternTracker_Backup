import {
  LayoutDashboard,
  User,
  GraduationCap,
  Award,
  FileText,
  BarChart3,
} from "lucide-react";
import ResponsiveSidebar from "./ResponsiveSidebar";

export default function TeacherSidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/teacher/dashboard",
      icon: LayoutDashboard,
      disabled: false,
    },
    {
      name: "Profile",
      path: "/teacher/profile",
      icon: User,
    },
    {
      name: "View Students",
      path: "/teacher/students",
      icon: GraduationCap,
      disabled: false,
    },
    {
      name: "Certificates",
      path: "/teacher/student-certificates",
      icon: Award,
      disabled: false,
    },
    {
      name: "Reports",
      path: "/teacher/reports",
      icon: FileText,
      disabled: true,
    },
    {
      name: "Analytics",
      path: "/teacher/analytics",
      icon: BarChart3,
      disabled: true,
    },
  ];

  return (
    <ResponsiveSidebar
      brandTitle="InternTrack"
      panelTitle="Teacher Panel"
      roleBadge="Teacher"
      menuItems={menuItems}
    />
  );
}