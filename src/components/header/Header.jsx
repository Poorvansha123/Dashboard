import { useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { SearchIcon, NotificationIcon, ChevronDownIcon, MenuIcon } from '../icons';

const routeTitles = {
  '/dashboard': 'Dashboard',
  '/users': 'Users',
  '/leaderboard': 'Leaderboard',
  '/orders': 'Orders',
  '/products': 'Products',
  '/sales-report': 'Sales Report',
  '/messages': 'Messages',
  '/settings': 'Settings',
};

const Header = ({ onMenuClick }) => {
  const { pathname } = useLocation();
  const title = routeTitles[pathname] || 'Dashboard';

  return (
    <HeaderWrapper>
      <LeftSection>
        <MenuButton onClick={onMenuClick} aria-label="Open menu">
          <MenuIcon size={22} color="#6B7280" />
        </MenuButton>
        <PageTitle>{title}</PageTitle>
      </LeftSection>

      <CenterSection>
        <SearchWrapper>
          <SearchIcon color="#9CA3AF" />
          <SearchInput placeholder="Search here..." />
        </SearchWrapper>
      </CenterSection>

      <RightSection>
        <LangSelector>
          <FlagEmoji>🇺🇸</FlagEmoji>
          <span>Eng (US)</span>
          <ChevronDownIcon color="#6B7280" />
        </LangSelector>

        <NotifBtn aria-label="Notifications">
          <NotificationIcon size={20} color="#6B7280" />
          <NotifBadge />
        </NotifBtn>

        <ProfileSection>
          <Avatar src="https://i.pravatar.cc/40?img=12" alt="Admin avatar" />
          <ProfileInfo>
            <ProfileName>Musfiq</ProfileName>
            <ProfileRole>Admin</ProfileRole>
          </ProfileInfo>
          <ChevronDownIcon color="#6B7280" />
        </ProfileSection>
      </RightSection>
    </HeaderWrapper>
  );
};

export default Header;

/* ─── Styled Components ─── */

const HeaderWrapper = styled.header`
  height: ${({ theme }) => theme.header.height};
  background: ${({ theme }) => theme.colors.background.card};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 28px;
  position: sticky;
  top: 0;
  z-index: 50;
  box-shadow: ${({ theme }) => theme.shadows.sm};

  ${({ theme }) => theme.breakpoints.tablet} {
    padding: 0 16px;
  }
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
`;

const MenuButton = styled.button`
  display: none;
  padding: 6px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  transition: ${({ theme }) => theme.transitions.fast};
  &:hover { background: ${({ theme }) => theme.colors.background.input}; }

  ${({ theme }) => theme.breakpoints.tablet} {
    display: flex;
  }
`;

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.fonts.size.xxl};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  white-space: nowrap;

  ${({ theme }) => theme.breakpoints.mobile} {
    font-size: ${({ theme }) => theme.fonts.size.xl};
  }
`;

const CenterSection = styled.div`
  flex: 1;
  max-width: 400px;
  margin: 0 auto;

  ${({ theme }) => theme.breakpoints.tablet} {
    display: none;
  }
`;

const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  background: ${({ theme }) => theme.colors.background.input};
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  padding: 9px 16px;
`;

const SearchInput = styled.input`
  flex: 1;
  font-size: ${({ theme }) => theme.fonts.size.md};
  color: ${({ theme }) => theme.colors.text.primary};
  background: transparent;
  min-width: 0;

  &::placeholder { color: ${({ theme }) => theme.colors.text.light}; }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-left: auto;
  flex-shrink: 0;
`;

const LangSelector = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.fonts.size.md};
  color: ${({ theme }) => theme.colors.text.secondary};
  transition: ${({ theme }) => theme.transitions.fast};
  &:hover { background: ${({ theme }) => theme.colors.background.input}; }

  ${({ theme }) => theme.breakpoints.mobileL} {
    display: none;
  }
`;

const FlagEmoji = styled.span`
  font-size: 18px;
`;

const NotifBtn = styled.button`
  position: relative;
  padding: 8px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  transition: ${({ theme }) => theme.transitions.fast};
  &:hover { background: ${({ theme }) => theme.colors.background.input}; }
`;

const NotifBadge = styled.span`
  position: absolute;
  top: 6px;
  right: 6px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.status.error};
  border: 1.5px solid #fff;
`;

const ProfileSection = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  transition: ${({ theme }) => theme.transitions.fast};
  &:hover { background: ${({ theme }) => theme.colors.background.input}; }
`;

const Avatar = styled.img`
  width: 38px;
  height: 38px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
`;

const ProfileInfo = styled.div`
  ${({ theme }) => theme.breakpoints.mobileL} {
    display: none;
  }
`;

const ProfileName = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.md};
  font-weight: ${({ theme }) => theme.fonts.weight.semibold};
  color: ${({ theme }) => theme.colors.text.primary};
  line-height: 1.2;
`;

const ProfileRole = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
`;
