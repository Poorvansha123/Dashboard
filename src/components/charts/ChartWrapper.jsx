import styled from 'styled-components';

const ChartWrapper = ({ title, children, action }) => (
  <Wrapper>
    <WrapperHead>
      <Title>{title}</Title>
      {action && <Action>{action}</Action>}
    </WrapperHead>
    <Body>{children}</Body>
  </Wrapper>
);

export default ChartWrapper;

const Wrapper = styled.div`
  background: ${({ theme }) => theme.colors.background.card};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 22px 20px 16px;
  box-shadow: ${({ theme }) => theme.shadows.card};
  display: flex;
  flex-direction: column;
  height: 100%;
`;

const WrapperHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`;

const Title = styled.h3`
  font-size: ${({ theme }) => theme.fonts.size.lg};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
`;

const Action = styled.div``;

const Body = styled.div`
  flex: 1;
`;
