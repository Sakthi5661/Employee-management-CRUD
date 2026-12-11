import {
  Users,
  UserCheck,
  Building2,
  CalendarClock,
  ArrowUpRight
} from "lucide-react";

import StatCard from "../components/StatCard";

function Dashboard() {

  const activities = [
    {
      name: "Priya Sharma",
      action: "Joined the Marketing Department",
      time: "10 minutes ago",
      color: "purple"
    },
    {
      name: "Rahul Kumar",
      action: "Updated employee profile",
      time: "30 minutes ago",
      color: "blue"
    },
    {
      name: "Sneha Rao",
      action: "Applied for leave",
      time: "1 hour ago",
      color: "pink"
    },
    {
      name: "Arjun Patel",
      action: "Attendance marked",
      time: "2 hours ago",
      color: "green"
    }
  ];

  const departments = [
    { name: "Development", count: 85, percent: 85, color: "bar-purple" },
    { name: "Marketing", count: 45, percent: 45, color: "bar-blue" },
    { name: "Human Resources", count: 30, percent: 30, color: "bar-pink" },
    { name: "Finance", count: 25, percent: 25, color: "bar-green" }
  ];

  const stats = [
    {
      title: "Total Employees",
      value: "250",
      change: "+12%",
      description: "from last month",
      icon: Users,
      color: "purple"
    },
    {
      title: "Active Employees",
      value: "220",
      change: "+8%",
      description: "from last month",
      icon: UserCheck,
      color: "blue"
    },
    {
      title: "Departments",
      value: "12",
      change: "+2",
      description: "new departments",
      icon: Building2,
      color: "green"
    },
    {
      title: "On Leave",
      value: "18",
      change: "-5%",
      description: "from last month",
      icon: CalendarClock,
      color: "orange"
    }
  ];

  return (

    <div className="dashboard">

      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Here's your employee management summary.</p>
        </div>

        <button className="date-button">
          📅 December 2026
        </button>
      </div>

      {/* Statistics cards */}

      <div className="stats-grid">

        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            {...stat}
          />
        ))}

      </div>

      {/* Middle section */}

      <div className="dashboard-grid">

        <section className="panel department-panel">

          <div className="panel-heading">
            <div>
              <h2>Department Overview</h2>
              <p>Employee distribution by department</p>
            </div>

            <button className="more-button">
              <ArrowUpRight size={19} />
            </button>
          </div>

          <div className="department-list">

            {departments.map((department) => (

              <div className="department-item" key={department.name}>

                <div className="department-info">
                  <span>{department.name}</span>
                  <strong>{department.count} Employees</strong>
                </div>

                <div className="progress-track">
                  <div
                    className={`progress-fill ${department.color}`}
                    style={{ width: `${department.percent}%` }}
                  />
                </div>

              </div>

            ))}

          </div>

        </section>

        <section className="panel activity-panel">

          <div className="panel-heading">
            <div>
              <h2>Recent Activity</h2>
              <p>Latest employee updates</p>
            </div>
          </div>

          <div className="activity-list">

            {activities.map((activity, index) => (

              <div className="activity-item" key={index}>

                <div className={`activity-avatar ${activity.color}`}>
                  {activity.name.charAt(0)}
                </div>

                <div className="activity-info">
                  <strong>{activity.name}</strong>
                  <p>{activity.action}</p>
                  <span>{activity.time}</span>
                </div>

              </div>

            ))}

          </div>

        </section>

      </div>

      {/* Bottom welcome section */}

      <section className="welcome-banner">

        <div>
          <span>EMPLOYEEHUB INSIGHTS</span>
          <h2>Great teams build great companies! 🚀</h2>
          <p>Keep your employee information organized and your team connected.</p>
        </div>

        <div className="welcome-emoji">👩‍💻</div>

      </section>

    </div>

  );
}

export default Dashboard;