function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        Pocket People
        <span>CRM</span>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav>
        <a className="menu-item active" href="#">
          Dashboard
        </a>

        <a className="menu-item" href="#">
          Leads
        </a>

        <a className="menu-item" href="#">
          Customers
        </a>

        <a className="menu-item" href="#">
          Opportunities
        </a>

        <a className="menu-item" href="#">
          Activities
        </a>

        <a className="menu-item" href="#">
          Reports
        </a>
      </nav>

      <div className="sidebar-bottom">
        <p>Logged in as</p>
        <strong>Employee</strong>
      </div>
    </aside>
  );
}

export default Sidebar;