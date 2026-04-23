import { BarChart } from "lucide-react";
import Layout from "../components/Layout";

function Analytics({ setView }) {
  return (
    <Layout setView={setView} active="analytics">

    <img src="/icon.png" alt="App Icon" className="app-icon" />

      <div className="dashboard-title">
        <BarChart size={30} />
        <h1>Analytics</h1>
      </div>

      <p className="dashboard-sub">
        Overview of your activity and engagement.
      </p>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <h3>124</h3>
          <p>Searches</p>
        </div>

        <div className="stat-card">
          <h3>32</h3>
          <p>Favourites</p>
        </div>

        <div className="stat-card">
          <h3>8</h3>
          <p>Playlists</p>
        </div>
      </div>

      <div className="divider" />

      {/* Activity */}
      <div className="section-header">
        <span>Recent Activity</span>
      </div>

      <div className="activity-list">
        <div className="activity-item">Searched “Drake”</div>
        <div className="activity-item">Added “Pop Mix” to favourites</div>
        <div className="activity-item">Played “Jazz Essentials”</div>
      </div>

    </Layout>
  );
}

export default Analytics;