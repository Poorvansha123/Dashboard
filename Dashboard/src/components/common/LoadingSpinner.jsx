import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const SpinnerWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: ${({ $fullPage }) => ($fullPage ? '100vh' : '200px')};
`;

const Ring = styled.div`
  width: ${({ $size }) => $size || '40px'};
  height: ${({ $size }) => $size || '40px'};
  border: 3px solid ${({ theme }) => theme.colors.border};
  border-top-color: ${({ theme }) => theme.colors.primary};
  border-radius: 50%;
  animation: ${spin} 0.75s linear infinite;
`;

const LoadingSpinner = ({ fullPage = true, size }) => (
  <SpinnerWrapper $fullPage={fullPage}>
    <Ring $size={size} />
  </SpinnerWrapper>
);

export default LoadingSpinner;
