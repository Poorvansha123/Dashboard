import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import styled, { useTheme } from 'styled-components';
import ChartWrapper from './ChartWrapper';
import { targetVsRealityData } from '../../constants/dashboardData';

const formatY = (v) => (v >= 1000 ? `${v / 1000}k` : v);

const TargetVsRealityChart = () => {
  const theme = useTheme();

  return (
    <ChartWrapper title="Target vs Reality">
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={targetVsRealityData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barSize={9} barGap={2}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.colors.border} vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 10, fill: theme.colors.text.secondary }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: theme.colors.text.secondary }}
            axisLine={false}
            tickLine={false}
            tickFormatter={formatY}
          />
          <Tooltip
            contentStyle={{
              background: '#fff',
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.borderRadius.md,
              fontSize: '12px',
            }}
            formatter={(v) => [v.toLocaleString(), undefined]}
          />
          <Bar dataKey="reality" name="Reality Sales" fill={theme.colors.graph.green} radius={[4, 4, 0, 0]} />
          <Bar dataKey="target" name="Target Sales" fill={theme.colors.graph.yellow} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      <FooterRow>
        <FooterItem>
          <FooterIconWrap $color="#E6FAF5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill={theme.colors.graph.green}>
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" opacity="0.5" />
            </svg>
          </FooterIconWrap>
          <div>
            <FooterLabel>Reality Sales</FooterLabel>
            <FooterSub>Global</FooterSub>
          </div>
          <FooterValue $color={theme.colors.graph.green}>8,823</FooterValue>
        </FooterItem>

        <FooterItem>
          <FooterIconWrap $color="#FFF9E6">
            <svg width="14" height="14" viewBox="0 0 24 24" fill={theme.colors.graph.yellow}>
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" opacity="0.5" />
            </svg>
          </FooterIconWrap>
          <div>
            <FooterLabel>Target Sales</FooterLabel>
            <FooterSub>Commercial</FooterSub>
          </div>
          <FooterValue $color={theme.colors.graph.yellow}>12,122</FooterValue>
        </FooterItem>
      </FooterRow>
    </ChartWrapper>
  );
};

export default TargetVsRealityChart;

const FooterRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const FooterItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const FooterIconWrap = styled.span`
  width: 28px;
  height: 28px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: ${({ $color }) => $color};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const FooterLabel = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.md};
  font-weight: ${({ theme }) => theme.fonts.weight.medium};
  color: ${({ theme }) => theme.colors.text.primary};
  line-height: 1.2;
`;

const FooterSub = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.xs};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const FooterValue = styled.p`
  margin-left: auto;
  font-size: ${({ theme }) => theme.fonts.size.md};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ $color }) => $color};
`;
