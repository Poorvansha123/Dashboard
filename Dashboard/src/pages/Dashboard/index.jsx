import styled from 'styled-components';
import StatCard from '../../components/cards/StatCard';
import VisitorInsightsChart from '../../components/charts/VisitorInsightsChart';
import TotalRevenueChart from '../../components/charts/TotalRevenueChart';
import CustomerSatisfactionChart from '../../components/charts/CustomerSatisfactionChart';
import TargetVsRealityChart from '../../components/charts/TargetVsRealityChart';
import TopProducts from '../../components/dashboard/TopProducts';
import WorldMap from '../../components/dashboard/WorldMap';
import VolumeServiceChart from '../../components/charts/VolumeServiceChart';
import { ExportIcon } from '../../components/icons';
import { salesCardsData } from '../../constants/dashboardData';

const Dashboard = () => (
  <Page>
    {/* ── Row 1: Today's Sales + Visitor Insights ── */}
    <Row1>
      <SalesSection>
        <SalesHeader>
          <SalesHeadLeft>
            <SectionTitle>Today&apos;s Sales</SectionTitle>
            <SectionSub>Sales Summary</SectionSub>
          </SalesHeadLeft>
          <ExportBtn>
            <ExportIcon size={14} color="#6B7280" />
            Export
          </ExportBtn>
        </SalesHeader>
        <CardsGrid>
          {salesCardsData.map((card) => (
            <StatCard key={card.id} {...card} />
          ))}
        </CardsGrid>
      </SalesSection>

      <VisitorSection>
        <VisitorInsightsChart />
      </VisitorSection>
    </Row1>

    {/* ── Row 2: Revenue + Satisfaction + Target ── */}
    <Row2>
      <TotalRevenueChart />
      <CustomerSatisfactionChart />
      <TargetVsRealityChart />
    </Row2>

    {/* ── Row 3: Top Products + Map + Volume ── */}
    <Row3>
      <TopProducts />
      <WorldMap />
      <VolumeServiceChart />
    </Row3>
  </Page>
);

export default Dashboard;

/* ─── Styled Components ─── */

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

/* Row 1 */
const Row1 = styled.div`
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 24px;
  align-items: start;

  ${({ theme }) => theme.breakpoints.laptop} {
    grid-template-columns: 1fr 320px;
  }

  ${({ theme }) => theme.breakpoints.tablet} {
    grid-template-columns: 1fr;
  }
`;

const SalesSection = styled.div`
  background: ${({ theme }) => theme.colors.background.card};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 22px 20px 20px;
  box-shadow: ${({ theme }) => theme.shadows.card};
`;

const SalesHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 10px;
`;

const SalesHeadLeft = styled.div``;

const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.fonts.size.xl};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
`;

const SectionSub = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
  margin-top: 2px;
`;

const ExportBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.fonts.size.md};
  color: ${({ theme }) => theme.colors.text.secondary};
  transition: ${({ theme }) => theme.transitions.fast};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  ${({ theme }) => theme.breakpoints.laptop} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${({ theme }) => theme.breakpoints.mobile} {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
`;

const VisitorSection = styled.div`
  height: 100%;
`;

/* Row 2 */
const Row2 = styled.div`
  display: grid;
  grid-template-columns: 2fr 1.5fr 1.3fr;
  gap: 24px;

  ${({ theme }) => theme.breakpoints.laptop} {
    grid-template-columns: 1fr 1fr;

    & > *:last-child {
      grid-column: 1 / -1;
    }
  }

  ${({ theme }) => theme.breakpoints.tablet} {
    grid-template-columns: 1fr;
  }
`;

/* Row 3 */
const Row3 = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1.3fr 1fr;
  gap: 24px;

  ${({ theme }) => theme.breakpoints.laptop} {
    grid-template-columns: 1fr 1fr;

    & > *:nth-child(3) {
      grid-column: 1 / -1;
    }
  }

  ${({ theme }) => theme.breakpoints.tablet} {
    grid-template-columns: 1fr;
  }
`;
