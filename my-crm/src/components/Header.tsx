function Header() {
  return (
    <header className="header">
      <div>
        <h2>Dashboard</h2>
        <p>Welcome back! Here's your CRM overview.</p>
      </div>

      <div className="profile">
        <div className="avatar">E</div>

        <div>
          <strong>Employee</strong>
          <p>Sales Team</p>
        </div>
      </div>
    </header>
  );
}

export default Header;