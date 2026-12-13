

import logo from "./image/logo.png";


export default function ProfileHeader({isLogin, name,role}) {
 console.log("role:"+role);  

  return (
    <header className="profile-header">

      {/* Logo */}
      <div className="header-logo">
        <img
          src= {logo}
          alt="Website Logo"
        />
      </div>

      {/* Profile */}
      {isLogin && <div className="header-profile">
        <span className="profile-name">
          {name}
        </span>
        <div className="profile-avatar">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="24"
              cy="15"
              r="7"
              stroke="currentColor"
              strokeWidth="2.5"
            />

            <path
              d="M10 40V35C10 29.5 14.5 25 20 25H28C33.5 25 38 29.5 38 35V40"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>}

    </header>
  );
}
