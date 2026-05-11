import styled, { keyframes } from 'styled-components';
import { useLocation, useNavigate } from 'react-router-dom';

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
`;

const Fallback = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const pageName = pathname.split('/').filter(Boolean).join(' / ');

  return (
    <Wrapper>
      <Illustration>
        <Rocket>🚀</Rocket>
      </Illustration>
      <Title>Feature Coming Soon</Title>
      <Sub>
        The <strong>{pageName || 'page'}</strong> feature is currently under development.<br />
        We&apos;re working hard to bring it to you soon!
      </Sub>
      <BackBtn onClick={() => navigate('/dashboard')}>← Back to Dashboard</BackBtn>
    </Wrapper>
  );
};

export default Fallback;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 120px);
  gap: 16px;
  text-align: center;
  padding: 32px 16px;
`;

const Illustration = styled.div`
  margin-bottom: 12px;
`;

const Rocket = styled.span`
  display: inline-block;
  font-size: 72px;
  animation: ${float} 3s ease-in-out infinite;
`;

const Title = styled.h2`
  font-size: ${({ theme }) => theme.fonts.size.xxxl};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
`;

const Sub = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.lg};
  color: ${({ theme }) => theme.colors.text.secondary};
  max-width: 420px;
  line-height: 1.6;

  strong { color: ${({ theme }) => theme.colors.primary}; }
`;

const BackBtn = styled.button`
  margin-top: 12px;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font-size: ${({ theme }) => theme.fonts.size.md};
  font-weight: ${({ theme }) => theme.fonts.weight.semibold};
  padding: 12px 28px;
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  transition: ${({ theme }) => theme.transitions.fast};

  &:hover { background: ${({ theme }) => theme.colors.primaryDark}; }
`;
