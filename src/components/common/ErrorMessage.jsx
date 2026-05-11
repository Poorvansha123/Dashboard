import styled from 'styled-components';

const ErrorMessage = ({ message = 'Something went wrong.', onRetry }) => (
  <Wrapper>
    <Emoji>⚠️</Emoji>
    <Title>Oops!</Title>
    <Message>{message}</Message>
    {onRetry && <RetryBtn onClick={onRetry}>Try Again</RetryBtn>}
  </Wrapper>
);

export default ErrorMessage;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 240px;
  gap: 10px;
  text-align: center;
`;

const Emoji = styled.span`
  font-size: 36px;
`;

const Title = styled.h3`
  font-size: ${({ theme }) => theme.fonts.size.xl};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
`;

const Message = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.md};
  color: ${({ theme }) => theme.colors.text.secondary};
  max-width: 320px;
`;

const RetryBtn = styled.button`
  margin-top: 8px;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font-size: ${({ theme }) => theme.fonts.size.md};
  font-weight: ${({ theme }) => theme.fonts.weight.semibold};
  padding: 10px 28px;
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  transition: ${({ theme }) => theme.transitions.fast};

  &:hover { background: ${({ theme }) => theme.colors.primaryDark}; }
`;
