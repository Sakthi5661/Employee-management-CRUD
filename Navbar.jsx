import { useState } from "react";

import {
  Menu,
  Search,
  Bell,
  ChevronDown
} from "lucide-react";

function Navbar({ onMenuClick }) {

  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="navbar">

      <div className="navbar-left">

        <button
          className="menu-toggle"
          onClick={onMenuClick}
        >
          <Menu size={23} />
        </button>

        <div>
          <h2>Dashboard Overview</h2>
          <p>Welcome back! Here's what's happening today.</p>
        </div>

      </div>

      <div className="navbar-right">

        {/* Search */}
        <button
          className="icon-button"
          onClick={() => setShowSearch(!showSearch)}
        >
          <Search size={20} />
        </button>

        {showSearch && (
          <input
            type="text"
            placeholder="Search employees..."
            autoFocus
          />
        )}

        {/* Notification */}
        <button
          className="notification-button"
          onClick={() => setShowNotifications(!showNotifications)}
        >
          <Bell size={20} />
          <span></span>
        </button>

        {showNotifications && (
          <div className="navbar-popup">
            <strong>Notifications</strong>
            <p>No new notifications.</p>
          </div>
        )}

        {/* Admin Profile */}
        <button
          className="profile"
          onClick={() => setShowProfile(!showProfile)}
        >

          <div className="profile-avatar">AD</div>

          <div className="profile-details">
            <strong>Admin User</strong>
            <span>Administrator</span>
          </div>

          <ChevronDown size={17} />

        </button>

        {showProfile && (
          <div className="navbar-popup">
            <strong>Admin User</strong>
            <p>Administrator</p>
            <p>My Profile</p>
            <p>Settings</p>
            <p>Logout</p>
          </div>
        )}

      </div>

    </header>
  );
}

export default Navbar;