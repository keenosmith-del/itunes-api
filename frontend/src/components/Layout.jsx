import Sidebar from "./Sidebar";

function Layout({ children, setView, active, pageClass }) {
  return (
    <div className={`home ${pageClass}`}>
      <Sidebar setView={setView} active={active} />

      <div className="main">
        {children}
      </div>
    </div>
  );
}

export default Layout;