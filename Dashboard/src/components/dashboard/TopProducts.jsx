import styled from 'styled-components';
import { topProductsData } from '../../constants/dashboardData';

const TopProducts = () => (
  <Wrapper>
    <Title>Top Products</Title>
    <Table>
      <Thead>
        <tr>
          <Th>#</Th>
          <Th>Name</Th>
          <Th>Popularity</Th>
          <Th>Sales</Th>
        </tr>
      </Thead>
      <tbody>
        {topProductsData.map(({ id, name, popularity, sales, color }) => (
          <Tr key={id}>
            <Td><RowNum>{String(id).padStart(2, '0')}</RowNum></Td>
            <Td><ProductName>{name}</ProductName></Td>
            <Td>
              <BarTrack>
                <BarFill style={{ width: `${popularity}%`, background: color }} />
              </BarTrack>
            </Td>
            <Td>
              <SalesBadge style={{ color, borderColor: color, background: `${color}15` }}>
                {sales}%
              </SalesBadge>
            </Td>
          </Tr>
        ))}
      </tbody>
    </Table>
  </Wrapper>
);

export default TopProducts;

const Wrapper = styled.div`
  background: ${({ theme }) => theme.colors.background.card};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 22px 20px;
  box-shadow: ${({ theme }) => theme.shadows.card};
  height: 100%;
`;

const Title = styled.h3`
  font-size: ${({ theme }) => theme.fonts.size.lg};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: 18px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Thead = styled.thead``;

const Th = styled.th`
  font-size: ${({ theme }) => theme.fonts.size.sm};
  font-weight: ${({ theme }) => theme.fonts.weight.semibold};
  color: ${({ theme }) => theme.colors.text.secondary};
  text-align: left;
  padding: 0 0 10px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child { text-align: right; }
`;

const Tr = styled.tr`
  &:hover td { background: ${({ theme }) => theme.colors.background.main}; }
`;

const Td = styled.td`
  padding: 12px 8px 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  vertical-align: middle;
  transition: background 0.15s;

  &:last-child { text-align: right; }
`;

const RowNum = styled.span`
  font-size: ${({ theme }) => theme.fonts.size.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const ProductName = styled.span`
  font-size: ${({ theme }) => theme.fonts.size.md};
  color: ${({ theme }) => theme.colors.text.primary};
  white-space: nowrap;
`;

const BarTrack = styled.div`
  width: 100%;
  max-width: 140px;
  height: 6px;
  background: ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  overflow: hidden;
`;

const BarFill = styled.div`
  height: 100%;
  border-radius: ${({ theme }) => theme.borderRadius.pill};
`;

const SalesBadge = styled.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: ${({ theme }) => theme.borderRadius.pill};
  border: 1.5px solid;
  font-size: ${({ theme }) => theme.fonts.size.sm};
  font-weight: ${({ theme }) => theme.fonts.weight.semibold};
`;
