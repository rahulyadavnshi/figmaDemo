function Dashboard() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <p>Dashboard</p>
        <p>Profile</p>
        <p>Logout</p>
      </aside>

      <main className="content">
        <h2>Welcome User</h2>

        <div className="features">
          <div className="card">Total Loans</div>
          <div className="card">Credit Score</div>
          <div className="card">Pending EMI</div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;