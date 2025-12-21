import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Gamepad2, Users, PlusSquare, User, Settings, LogOut, Menu, X, QrCode, LogIn, UserPlus } from 'lucide-react';
import { useAuthStore } from '@store/authStore';
import { useLogout } from '@services/queries/useAuth';
import './Navigation.scss';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  requireAuth?: boolean; // Add flag for auth-required items
}

const allNavItems: NavItem[] = [
  { label: 'Home', path: '/', icon: <Home size={20} />, requireAuth: false },
  { label: 'Games', path: '/games', icon: <Gamepad2 size={20} />, requireAuth: false },
  { label: 'My Teams', path: '/teams', icon: <Users size={20} />, requireAuth: true },
  { label: 'Create Team', path: '/teams/create', icon: <PlusSquare size={20} />, requireAuth: true },
  // { label: 'About', path: '/about', icon: <Info size={20} />, requireAuth: false },
];

const Navigation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const logoutMutation = useLogout();

  // Filter nav items based on authentication
  const navItems = allNavItems.filter(item => !item.requireAuth || isAuthenticated);

  const handleLogout = () => {
    logoutMutation.mutate();
    setIsProfileDropdownOpen(false);
    setIsMobileMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <nav className="minecraft-nav">
        <div className="container">
          <div className="minecraft-nav__content">
            {/* Logo */}
            <div className="minecraft-nav__logo" onClick={() => navigate('/')}>
              <img src="/sanad_logo.png" alt="Sanad Youth" className="minecraft-nav__logo-img" />
              <span className="minecraft-nav__logo-text pixel-text" data-text="Sanad">Sanad</span>
            </div>

            {/* Desktop Navigation */}
            <div className="minecraft-nav__links desktop-only">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`minecraft-nav__link ${isActive(item.path) ? 'active' : ''}`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>

            {/* Desktop Auth Section */}
            <div className="minecraft-nav__profile desktop-only">
              {isAuthenticated ? (
                <>
                  <button
                    className="profile-btn"
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  >
                    <div className="profile-avatar">
                      <User size={20} />
                    </div>
                    <span className="profile-username">{user?.name}</span>
                  </button>

                  {isProfileDropdownOpen && (
                    <>
                      <div 
                        className="profile-dropdown-backdrop"
                        onClick={() => setIsProfileDropdownOpen(false)}
                      />
                      <div className="profile-dropdown">
                        <div className="profile-dropdown__header">
                          <div className="profile-avatar large">
                            <User size={32} />
                          </div>
                          <div className="profile-info">
                            <p className="profile-name">{user?.name}</p>
                            <p className="profile-email">{user?.email}</p>
                          </div>
                        </div>

                        <div className="profile-dropdown__items">
                          <button
                            onClick={() => {
                              navigate('/profile');
                              setIsProfileDropdownOpen(false);
                            }}
                            className="profile-dropdown__item"
                          >
                            <User size={18} />
                            <span>My Profile</span>
                          </button>

                          <button
                            onClick={() => {
                              navigate('/qr');
                              setIsProfileDropdownOpen(false);
                            }}
                            className="profile-dropdown__item"
                          >
                            <QrCode size={18} />
                            <span>My QR Code</span>
                          </button>

                          <button
                            onClick={() => {
                              navigate('/settings');
                              setIsProfileDropdownOpen(false);
                            }}
                            className="profile-dropdown__item"
                          >
                            <Settings size={18} />
                            <span>Settings</span>
                          </button>

                          <div className="profile-dropdown__divider" />

                          <button
                            onClick={handleLogout}
                            className="profile-dropdown__item profile-dropdown__item--danger"
                          >
                            <LogOut size={18} />
                            <span>Logout</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div className="auth-buttons">
                  <button
                    className="auth-btn login-btn"
                    onClick={() => navigate('/login')}
                  >
                    <LogIn size={18} />
                    <span>Login</span>
                  </button>
                  <button
                    className="auth-btn signup-btn"
                    onClick={() => navigate('/signup')}
                  >
                    <UserPlus size={18} />
                    <span>Sign Up</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button 
              className="hamburger-btn mobile-only"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <>
          <div 
            className="mobile-menu-backdrop"
            onClick={closeMobileMenu}
          />
          <div className="mobile-menu">
            {/* Close Button */}
            <button 
              className="mobile-menu__close"
              onClick={closeMobileMenu}
            >
              <X size={24} />
            </button>

            {/* Logo */}
            <div className="mobile-menu__logo">
              <img src="/sanad_logo.png" alt="Sanad Youth" />
            </div>

            {/* Navigation Links */}
            <nav className="mobile-menu__nav">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`mobile-menu__link ${isActive(item.path) ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label pixel-text">{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* User Section */}
            <div className="mobile-menu__user">
              {isAuthenticated ? (
                <>
                  <div className="user-info">
                    <div className="user-avatar">
                      <User size={24} />
                    </div>
                    <div className="user-details">
                      <p className="user-name">{user?.name}</p>
                      <p className="user-email">{user?.email}</p>
                    </div>
                  </div>

                  <button 
                    onClick={handleLogout}
                    className="logout-btn"
                  >
                    <LogOut size={20} />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <div className="mobile-auth-buttons">
                  <button
                    className="mobile-auth-btn login-btn"
                    onClick={() => {
                      navigate('/login');
                      closeMobileMenu();
                    }}
                  >
                    <LogIn size={20} />
                    <span>Login</span>
                  </button>
                  <button
                    className="mobile-auth-btn signup-btn"
                    onClick={() => {
                      navigate('/signup');
                      closeMobileMenu();
                    }}
                  >
                    <UserPlus size={20} />
                    <span>Sign Up</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navigation;
