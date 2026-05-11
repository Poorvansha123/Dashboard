import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import styled from 'styled-components';
import Sidebar from '../components/sidebar/Sidebar';
import Header from '../components/header/Header';

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <LayoutWrapper>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <ContentArea>
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <Main>
          <Outlet />
        </Main>
      </ContentArea>
    </LayoutWrapper>
  );
};

export default MainLayout;

const LayoutWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.background.main};
`;

const ContentArea = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
`;

const Main = styled.main`
  flex: 1;
  padding: 28px;
  overflow-y: auto;

  ${({ theme }) => theme.breakpoints.tablet} {
    padding: 20px 16px;
  }

  ${({ theme }) => theme.breakpoints.mobile} {
    padding: 16px 12px;
  }
`;
