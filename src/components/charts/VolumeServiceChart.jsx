import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import styled, { useTheme } from 'styled-components';
import ChartWrapper from './ChartWrapper';
import { volumeServiceData } from '../../constants/dashboardData';

const VolumeServiceChart = () => {
  const theme = useTheme();

  return (
    <ChartWrapper title="Volume vs Service Level">
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={volumeServiceData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barSize={14} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.colors.border} vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: theme.colors.text.secondary }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: theme.colors.text.secondary }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: '#fff',
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.borderRadius.md,
              fontSize: '12px',
            }}
          />
          <Bar dataKey="volume" name="Volume" fill={theme.colors.graph.blue} radius={[4, 4, 0, 0]} />
          <Bar dataKey="services" name="Services" fill={theme.colors.graph.green} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      <FooterRow>
        <FooterItem>
          <Dot $color={theme.colors.graph.blue} />
          <span>Volume</span>
          <FooterValue>1,135</FooterValue>
        </FooterItem>
        <FooterItem>
          <Dot $color={theme.colors.graph.green} />
          <span>Services</span>
          <FooterValue>635</FooterValue>
        </FooterItem>
      </FooterRow>
    </ChartWrapper>
  );
};

export default VolumeServiceChart;

const FooterRow = styled.div`
  display: flex;
  gap: 24px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const FooterItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: ${({ theme }) => theme.fonts.size.sm};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
`;

const FooterValue = styled.span`
  font-size: ${({ theme }) => theme.fonts.size.md};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-left: 4px;
`;
