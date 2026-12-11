import { useState } from "react";
import {
  User,
  Building2,
  Bell,
  Shield,
  Globe,
  Save
} from "lucide-react";

function Settings() {
  const [profile, setProfile] = useState({
    name: "Admin",
    email: "admin@employeehub.com",
    company: "EmployeeHub"
  });

  const [notifications, setNotifications] = useState(true);

  const [language, setLanguage] = useState("English");

  const [password, setPassword] = useState("");

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <div className="settings-page">

      <div className="page-heading">
        <h1>Settings</h1>
        <p>Manage your EmployeeHub preferences.</p>
      </div>

      <div className="settings-section">
        <User size={22} />
        <h2>Profile Settings</h2>

        <label>Admin Name</label>
        <input
          name="name"
          value={profile.name}
          onChange={handleChange}
        />

        <label>Email Address</label>
        <input
          name="email"
          type="email"
          value={profile.email}
          onChange={handleChange}
        />
      </div>

      <div className="settings-section">
        <Building2 size={22} />
        <h2>Company Settings</h2>

        <label>Company Name</label>
        <input
          name="company"
          value={profile.company}
          onChange={handleChange}
        />
      </div>

      <div className="settings-section">
        <Globe size={22} />
        <h2>General Settings</h2>

        <label>Language</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option>English</option>
          <option>Tamil</option>
          <option>Kannada</option>
        </select>
      </div>

      <div className="settings-section">
        <Bell size={22} />
        <h2>Notification Settings</h2>

        <label className="toggle-label">
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
          />
          Enable Notifications
        </label>
      </div>

      <div className="settings-section">
        <Shield size={22} />
        <h2>Security Settings</h2>

        <label>New Password</label>
        <input
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button
        className="settings-save"
        onClick={handleSave}
      >
        <Save size={18} />
        Save Changes
      </button>

    </div>
  );
}

export default Settings;