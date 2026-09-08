import {
  LayoutDashboard,
  User,
  Briefcase,
  FileText,
  TrendingUp,
  Award,
} from "lucide-react";
import ResponsiveSidebar from "./ResponsiveSidebar";

export default function StudentSidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/student/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Profile",
      path: "/student/profile",
      icon: User,
    },
    {
      name: "Internship",
      path: "/student/internship",
      icon: Briefcase,
    },
    {
      name: "Weekly Report",
      path: "/student/weekly-report",
      icon: FileText,
    },
    {
      name: "Progress",
      path: "/student/progress",
      icon: TrendingUp,
    },
    {
      name: "Certificate",
      path: "/student/certificate",
      icon: Award,
    },
  ];

  return (
    <ResponsiveSidebar
      brandTitle="InternTrack"
      panelTitle="Student Panel"
      roleBadge="Student"
      menuItems={menuItems}
    />
  );
}