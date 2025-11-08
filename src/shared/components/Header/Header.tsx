import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { Button } from '@shared/components';
import { useAuthStore } from '@store/authStore';
import { useLogout } from '@services/queries/useAuth';
import logo from '@assets/logo.png';
import './Header.scss';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogout();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <header className="mc-header">
      <div className="container">
        <div className="mc-header__content">
          <div className="mc-header__logo" onClick={() => navigate('/')}>
            <img src={logo} alt="Microbots" className="mc-header__logo-img" />
            <span className="mc-header__logo-text">Microbots</span>
          </div>

          <div className="mc-header__user">
            <span className="mc-header__username">{user?.name}</span>
            <Button
              variant="danger"
              onClick={handleLogout}
              className="mc-header__logout"
            >
              <LogOut size={20} />
              <span className="mc-header__logout-text">Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
