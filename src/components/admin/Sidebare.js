import { 
  HeartPulse, 
  LayoutDashboard, 
  Map, 
  Tent, 
  UserCheck, 
  Users, 
  FileText, 
  LogOut 
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-blue-700 text-white h-[90vh]">
      <div className="flex flex-col flex-grow p-4 space-y-2">
        <a
          href="#dashboard"
          className="sidebar-link nav-link active flex items-center p-3 rounded-lg hover:bg-blue-600"
        >
          <LayoutDashboard className="h-6 w-6 mr-3" />
          <span>Dashboard</span>
        </a>

        <a
          href="#surveillance"
          className="sidebar-link nav-link flex items-center p-3 rounded-lg hover:bg-blue-600"
        >
          <Map className="h-6 w-6 mr-3" />
          <span>Surveillance Map</span>
        </a>

        <a
          href="#camps"
          className="sidebar-link nav-link flex items-center p-3 rounded-lg hover:bg-blue-600"
        >
          <Tent className="h-6 w-6 mr-3" />
          <span>Camp Management</span>
        </a>

        <a
          href="#verifications"
          className="sidebar-link nav-link flex items-center p-3 rounded-lg hover:bg-blue-600 relative"
        >
          <UserCheck className="h-6 w-6 mr-3" />
          <span>Verifications</span>
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
            5
          </span>
        </a>

        <a
          href="#migrants"
          className="sidebar-link nav-link flex items-center p-3 rounded-lg hover:bg-blue-600"
        >
          <Users className="h-6 w-6 mr-3" />
          <span>Migrant Data</span>
        </a>

        <a
          href="#reports"
          className="sidebar-link nav-link flex items-center p-3 rounded-lg hover:bg-blue-600"
        >
          <FileText className="h-6 w-6 mr-3" />
          <span>Reports</span>
        </a>

        <div className="flex-grow" />

        {/* Logout */}
        <a
          href="#"
          className="sidebar-link flex items-center p-3 rounded-lg hover:bg-blue-600"
        >
          <LogOut className="h-6 w-6 mr-3" />
          <span>Logout</span>
        </a>
      </div>
    </aside>
  );
}
