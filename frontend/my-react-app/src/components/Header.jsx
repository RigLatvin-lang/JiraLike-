import "../Styles/Header.css";

function Header({
  title = "Dashboard",
  isAuth = false,
  userName = "User",
  onLogin,
  onRegister,
  onLogout,
}) {
  return (
    <header className="header">
      <div className="header-left">
        <a href="/" className="logo">TaskFlow</a>
        <span className="page-title">{title}</span>
      </div>

      <div className="header-right">
        <input
          className="search"
          type="text"
          placeholder="Search issues..."
        />

        {!isAuth ? (
          <div className="auth-links">
            <button className="login-btn" onClick={onLogin}>
              Login
            </button>
            <button className="register-btn" onClick={onRegister}>
              Register
            </button>
          </div>
        ) : (
          <div className="user">
            <div className="avatar">
              {userName.charAt(0).toUpperCase()}
            </div>
            <span className="username">{userName}</span>
            {onLogout && (
              <button className="logout-btn" onClick={onLogout} style={{ marginLeft: '10px', padding: '5px 10px' }}>
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
