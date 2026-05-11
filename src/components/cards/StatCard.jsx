import styled from 'styled-components';

/* Icon components per card type (drop-ins for dashboard stat icons) */
const SalesIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="3" width="7" height="7" rx="1" fill="currentColor" />
    <rect x="14" y="3" width="7" height="7" rx="1" fill="currentColor" opacity="0.6" />
    <rect x="3" y="14" width="7" height="7" rx="1" fill="currentColor" opacity="0.6" />
    <rect x="14" y="14" width="7" height="7" rx="1" fill="currentColor" opacity="0.3" />
  </svg>
);

const OrderCardIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="2" />
    <line x1="9" y1="12" x2="15" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="9" y1="16" x2="12" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ProductIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <polyline points="20 6 9 17 4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CustomerIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
    <line x1="19" y1="8" x2="19" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="22" y1="11" x2="16" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const iconComponents = {
  sales: SalesIcon,
  order: OrderCardIcon,
  product: ProductIcon,
  customer: CustomerIcon,
};

const StatCard = ({ title, value, change, positive, colorKey }) => {
  const Icon = iconComponents[colorKey] || SalesIcon;

  return (
    <Card>
      <IconWrapper $colorKey={colorKey}>
        <Icon />
      </IconWrapper>
      <Value>{value}</Value>
      <Label>{title}</Label>
      <Change $positive={positive}>
        <Arrow>{positive ? '↑' : '↓'}</Arrow>
        {change}
      </Change>
    </Card>
  );
};

export default StatCard;

/* ─── Styled Components ─── */

const Card = styled.div`
  background: ${({ theme }) => theme.colors.background.card};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 20px 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  box-shadow: ${({ theme }) => theme.shadows.card};
  transition: ${({ theme }) => theme.transitions.default};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`;

const colorBgMap = {
  sales: ({ theme }) => theme.colors.cards.sales.bg,
  order: ({ theme }) => theme.colors.cards.order.bg,
  product: ({ theme }) => theme.colors.cards.product.bg,
  customer: ({ theme }) => theme.colors.cards.customer.bg,
};

const colorIconMap = {
  sales: ({ theme }) => theme.colors.cards.sales.icon,
  order: ({ theme }) => theme.colors.cards.order.icon,
  product: ({ theme }) => theme.colors.cards.product.icon,
  customer: ({ theme }) => theme.colors.cards.customer.icon,
};

const IconWrapper = styled.div`
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme, $colorKey }) => colorBgMap[$colorKey]?.({ theme }) ?? theme.colors.background.input};
  color: ${({ theme, $colorKey }) => colorIconMap[$colorKey]?.({ theme }) ?? theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
`;

const Value = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.xxl};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  line-height: 1.2;
`;

const Label = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.md};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const Change = styled.p`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: ${({ theme }) => theme.fonts.size.sm};
  color: ${({ theme, $positive }) =>
    $positive ? theme.colors.status.success : theme.colors.status.error};
  margin-top: 4px;
`;

const Arrow = styled.span`
  font-size: 11px;
`;
