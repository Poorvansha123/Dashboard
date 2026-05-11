import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import styled, { useTheme } from 'styled-components';
import ChartWrapper from './ChartWrapper';
import { customerSatisfactionData } from '../../constants/dashboardData';

const CustomerSatisfactionChart = () => {
  const theme = useTheme();

  return (
    <ChartWrapper title="Customer Satisfaction">
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={customerSatisfactionData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorLast" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={theme.colors.graph.blue} stopOpacity={0.25} />
              <stop offset="95%" stopColor={theme.colors.graph.blue} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorThis" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={theme.colors.graph.green} stopOpacity={0.25} />
              <stop offset="95%" stopColor={theme.colors.graph.green} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.colors.border} vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: theme.colors.text.secondary }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              background: '#fff',
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.borderRadius.md,
              fontSize: '12px',
            }}
            formatter={(v) => [`$${v.toLocaleString()}`, undefined]}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
          />
          <Area
            type="monotone"
            dataKey="lastMonth"
            name="Last Month"
            stroke={theme.colors.graph.blue}
            strokeWidth={2}
            fill="url(#colorLast)"
            dot={{ r: 3, fill: theme.colors.graph.blue }}
          />
          <Area
            type="monotone"
            dataKey="thisMonth"
            name="This Month"
            stroke={theme.colors.graph.green}
            strokeWidth={2}
            fill="url(#colorThis)"
            dot={{ r: 3, fill: theme.colors.graph.green }}
          />
        </AreaChart>
      </ResponsiveContainer>

      <FooterRow>
        <FooterItem>
          <FooterDot $color={theme.colors.graph.blue} />
          <div>
            <FooterLabel>Last Month</FooterLabel>
            <FooterValue>$3,004</FooterValue>
          </div>
        </FooterItem>
        <FooterItem>
          <FooterDot $color={theme.colors.graph.green} />
          <div>
            <FooterLabel>This Month</FooterLabel>
            <FooterValue>$4,504</FooterValue>
          </div>
        </FooterItem>
      </FooterRow>
    </ChartWrapper>
  );
};

export default CustomerSatisfactionChart;

const FooterRow = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const FooterItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const FooterDot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  flex-shrink: 0;
`;

const FooterLabel = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.xs};
  color: ${({ theme }) => theme.colors.text.secondary};
`;

const FooterValue = styled.p`
  font-size: ${({ theme }) => theme.fonts.size.md};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
`;
