import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      <div className="sidebar">
        <h2>Amdox ERP</h2>

        <ul>
          <li>Dashboard</li>
          <li>Employees</li>
          <li>Inventory</li>
          <li>Finance</li>
          <li>Reports</li>
        </ul>
      </div>

      <div className="content">

        <h1>Dashboard</h1>

        <div className="cards">

          <div className="card">
            <h3>Total Employees</h3>
            <p>25</p>
          </div>

          <div className="card">
            <h3>Total Revenue</h3>
            <p>₹50,000</p>
          </div>

          <div className="card">
            <h3>Products</h3>
            <p>120</p>
          </div>

          <div className="card">
            <h3>Attendance</h3>
            <p>92%</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;