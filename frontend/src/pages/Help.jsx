import { HelpCircle } from "lucide-react";
import Layout from "../components/Layout";

function Help({ setView }) {
  return (
    <Layout setView={setView} active="help">

    <img src="/icon.png" alt="App Icon" className="app-icon" />

      <div className="dashboard-title">
        <HelpCircle size={30} />
        <h1>Help</h1>
      </div>

      <div className="help-banner">
        Need help? Use this guide to understand how each feature works and how to get started quickly.
    </div>

      <p className="help-sub">
        This guide will help you navigate the app, discover music, and manage your personal collection. Follow the steps below to get the most out of each feature.
      </p>

      <div className="divider" />

      {/* Section */}
      <div className="help-section">
        <h2>Getting Started</h2>
        <p>
          Use the sidebar on the left to move between pages. 
          Start on the Dashboard to explore categories and view top picks, or jump straight into Search to find specific music.
        </p>
      </div>

      <div className="help-section">
        <h2>Search</h2>
        <p>
          Use the search bar to find artists, tracks, or media. 
          Enter a keyword and click search to view results. You can preview items, add them to your favourites, or explore different results instantly.
        </p>
      </div>

      <div className="help-section">
        <h2>Favourites</h2>
        <p>
          Click the heart icon on any item to save it to your favourites. 
          Your saved items will appear on the Favourites page, where you can revisit and manage your personal collection.
        </p>
      </div>

      <div className="help-section">
        <h2>Analytics</h2>
        <p>
          View a simple overview of your activity, including saved items and interactions. 
          This section gives insight into how you use the app and your engagement with content.
        </p>
      </div>

    </Layout>
  );
}

export default Help;