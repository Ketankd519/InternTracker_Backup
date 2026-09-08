import { LayoutDashboard, User, ClipboardCheck, FileEdit, Award } from "lucide-react";
import ResponsiveSidebar from "./ResponsiveSidebar";

export default function ManagerSidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/manager/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Profile",
      path: "/manager/profile",
      icon: User,
    },
    {
      name: "Approvals",
      path: "/manager/approvals",
      icon: ClipboardCheck,
    },
    {
      name: "Evaluation",
      path: "/manager/evaluation",
      icon: FileEdit,
    },
    {
      name: "Certificates",
      path: "/manager/student-certificates",
      icon: Award,
    },
  ];

  return (
    <ResponsiveSidebar
      brandTitle="InternTrack"
      panelTitle="Manager Panel"
      roleBadge="Manager"
      menuItems={menuItems}
    />
  );
}