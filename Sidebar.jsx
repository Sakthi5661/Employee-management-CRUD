import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  Settings,
  BriefcaseBusiness,
  X
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar({ isOpen, closeSidebar }) {

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard
    },
    {
      name: "Employees",
      path: "/employees",
      icon: Users
    },
    {
      name: "Attendance",
      path: "/attendance",
      icon: CalendarCheck
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings
    }
  ];

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <BriefcaseBusiness size={25} />
          </div>

          <div className="brand-name">
            <h2>EmployeeHub</h2>
            <span>HR MANAGEMENT</span>
          </div>

          <button
            className="close-sidebar"
            onClick={closeSidebar}
          >
            <X size={21} />
          </button>
        </div>

        <p className="menu-label">MAIN MENU</p>

        <nav className="side-menu">

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  isActive ? "menu-link active" : "menu-link"
                }
                onClick={closeSidebar}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">💡</div>
            <h3>Need help?</h3>
            <p>Contact your HR administrator for assistance.</p>
            <button>Get Support</button>
          </div>

          <div className="sidebar-footer">
            <span>EmployeeHub v1.0</span>
          </div>
        </div>

      </aside>
    </>
  );
}

export default Sidebar;