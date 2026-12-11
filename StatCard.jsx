function StatCard({ title, value, change, icon: Icon, color, description }) {

  return (

    <div className="stat-card">

      <div className="stat-top">

        <div>
          <p>{title}</p>
          <h2>{value}</h2>
        </div>

        <div className={`stat-icon ${color}`}>
          <Icon size={25} />
        </div>

      </div>

      <div className="stat-bottom">
        <span className="growth">{change}</span>
        <span>{description}</span>
      </div>

    </div>

  );
}

export default StatCard;