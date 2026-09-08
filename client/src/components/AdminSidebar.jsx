import { LayoutDashboard, GraduationCap, BookOpen, Briefcase, Award } from "lucide-react";
import ResponsiveSidebar from "./ResponsiveSidebar";

export default function AdminSidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Students",
      path: "/admin/students",
      icon: GraduationCap,
    },
    {
      name: "Teachers",
      path: "/admin/teachers",
      icon: BookOpen,
    },
    {
      name: "Managers",
      path: "/admin/managers",
      icon: Briefcase,
    },
    {
      name: "Certificates",
      path: "/admin/certificates",
      icon: Award,
    },
  ];

  return (
    <ResponsiveSidebar
      brandTitle="InternTrack"
      panelTitle="Admin Panel"
      roleBadge="Admin"
      menuItems={menuItems}
    />
  );
}