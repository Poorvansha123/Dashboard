import styled from 'styled-components';
import { NavLink, useNavigate } from 'react-router-dom';
import { sidebarItems } from '../../constants/sidebarItems';
import {
  DashboardIcon, LeaderboardIcon, OrderIcon, ProductsIcon,
  SalesReportIcon, MessagesIcon, SettingsIcon, SignOutIcon,
  UsersIcon, LogoIcon, CloseIcon,
} from '../icons';

/* Map icon key → component */
const iconMap = {
  Dashboard: DashboardIcon,
  Leaderboard: LeaderboardIcon,
  Order: OrderIcon,
  Products: ProductsIcon,
  SalesReport: SalesReportIcon,
  Messages: MessagesIcon,
  Settings: SettingsIcon,
  SignOut: SignOutIcon,
  Users: UsersIcon,
};

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const handleSignOut = (e, route) => {
    if (route === '/sign-out') {
      e.preventDefault();
      navigate('/dashboard');
    }
  };

  return (
    <>
      <Overlay $isOpen={isOpen} onClick={onClose} />
      <SidebarWrapper $isOpen={isOpen}>
        {/* Logo */}
        <LogoRow>
          <LogoIcon size={36} />
          <LogoText>Dabang</LogoText>
          <CloseBtn onClick={onClose}>
            <CloseIcon size={18} color="#6B7280" />
          </CloseBtn>
        </LogoRow>

        {/* Nav items */}
        <Nav>
          {sidebarItems.map(({ id, title, icon, route }) => {
            const Icon = iconMap[icon] || DashboardIcon;
            return (
              <NavItem
                key={id}
                to={route}
                onClick={(e) => {
                  handleSignOut(e, route);
                  onClose();
                }}
              >
                {({ isActive }) => (
                  <NavContent $active={isActive}>
                    <Icon size={19} color="currentColor" />
                    <span>{title}</span>
                  </NavContent>
                )}
              </NavItem>
            );
          })}
        </Nav>

        {/* Pro promo card */}
        <ProCard>
          <ProLogoWrap>
            <LogoIcon size={30} />
          </ProLogoWrap>
          <ProTitle>Dabang Pro</ProTitle>
          <ProDesc>Get access to all features on tetumbas</ProDesc>
          <ProBtn>Get Pro</ProBtn>
        </ProCard>
      </SidebarWrapper>
    </>
  );
};

export default Sidebar;

/* ─── Styled Components ─── */

const Overlay = styled.div`
  display: none;
  ${({ theme }) => theme.breakpoints.tablet} {
    display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 99;
  }
`;

const SidebarWrapper = styled.aside`
  width: ${({ theme }) => theme.sidebar.width};
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.sidebar.bg};
  border-right: 1px solid ${({ theme }) => theme.colors.sidebar.border};
  display: flex;
  flex-direction: column;
  padding: 24px 16px 28px;
  flex-shrink: 0;
  position: sticky;
  top: 0;
  overflow-y: auto;
  transition: ${({ theme }) => theme.transitions.default};

  ${({ theme }) => theme.breakpoints.tablet} {
    position: fixed;
    left: ${({ $isOpen }) => ($isOpen ? '0' : '-260px')};
    top: 0;
    z-index: 100;
    height: 100vh;
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

const LogoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 36px;
  padding: 0 4px;
`;

const LogoText = styled.span`
  font-size: ${({ theme }) => theme.fonts.size.xl};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ theme }) => theme.colors.primary};
  flex: 1;
`;

const CloseBtn = styled.button`
  display: none;
  padding: 4px;
  opacity: 0.7;
  transition: ${({ theme }) => theme.transitions.fast};
  &:hover { opacity: 1; }

  ${({ theme }) => theme.breakpoints.tablet} {
    display: flex;
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`;

const NavItem = styled(NavLink)`
  border-radius: ${({ theme }) => theme.borderRadius.md};
  overflow: hidden;
  transition: ${({ theme }) => theme.transitions.fast};
`;

const NavContent = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.sidebar.activeText : theme.colors.sidebar.text};
  background: ${({ theme, $active }) =>
    $active ? theme.colors.sidebar.activeBg : 'transparent'};
  font-size: ${({ theme }) => theme.fonts.size.md};
  font-weight: ${({ theme, $active }) =>
    $active ? theme.fonts.weight.semibold : theme.fonts.weight.regular};
  transition: ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme, $active }) =>
      $active ? theme.colors.sidebar.activeBg : theme.colors.sidebar.hover};
    color: ${({ theme, $active }) =>
      $active ? theme.colors.sidebar.activeText : theme.colors.sidebar.hoverText};
  }

  span { flex: 1; }
`;

const ProCard = styled.div`
  margin-top: 28px;
  background: ${({ theme }) => theme.colors.sidebar.proBg};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 20px 16px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
`;

const ProLogoWrap = styled.div`
  margin-bottom: 4px;
`;

const ProTitle = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.lg};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ theme }) => theme.colors.text.white};
`;

const ProDesc = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.sm};
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.4;
`;

const ProBtn = styled.button`
  margin-top: 10px;
  background: ${({ theme }) => theme.colors.text.white};
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.fonts.size.md};
  font-weight: ${({ theme }) => theme.fonts.weight.semibold};
  padding: 8px 28px;
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  transition: ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primaryLight};
    color: ${({ theme }) => theme.colors.text.white};
  }
`;
