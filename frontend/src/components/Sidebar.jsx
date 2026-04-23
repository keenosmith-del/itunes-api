import {
  HomeIcon,
  Search,
  Heart,
  BarChart,
  Pin,
  Music,
  Radio,
  Podcast,
  Settings,
  HelpCircle
} from "lucide-react";

function Sidebar({ setView, active }) {
  return (
    <div className="sidebar">
      <div
        className={`sidebar-icon ${active === "home" ? "active" : ""}`}
        onClick={() => setView("home")}
      >
        <HomeIcon size={18} />
      </div>

      <div
        className={`sidebar-icon ${active === "demosearch" ? "active" : ""}`}
        onClick={() => setView("demosearch")}
      >
        <Search size={18} />
      </div>

        <div
            className={`sidebar-icon ${active === "favourites" ? "active" : ""}`}
            onClick={() => setView("favourites")}
        >
        <Heart size={18} />
      </div>

      <div
            className={`sidebar-icon ${active === "analytics" ? "active" : ""}`}
            onClick={() => setView("analytics")}
        >
        <BarChart size={18} />
      </div>

      <div
          className={`sidebar-icon ${active === "help" ? "active" : ""}`}
          onClick={() => setView("help")}
      >
        <HelpCircle size={18} />
      </div>

      <div className="sidebar-icon">
        <Pin size={18} />
      </div>

      <div className="sidebar-icon">
        <Music size={18} />
      </div>

      <div className="sidebar-icon">
        <Radio size={18} />
      </div>

      <div className="sidebar-icon">
        <Podcast size={18} />
      </div>

      <div 
        className={`sidebar-icon ${active === "onlad" ? "active" : ""}`}
        onClick={() => setView("onload")}
      >
        <Settings size={18} />
      </div>
    </div>
  );
}

export default Sidebar;