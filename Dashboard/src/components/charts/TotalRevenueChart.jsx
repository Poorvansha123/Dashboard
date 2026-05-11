import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { useTheme } from 'styled-components';
import ChartWrapper from './ChartWrapper';
import { totalRevenueData } from '../../constants/dashboardData';

const formatY = (v) => (v >= 1000 ? `${v / 1000}k` : v);

const TotalRevenueChart = () => {
  const theme = useTheme();

  return (
    <ChartWrapper title="Total Revenue">
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={totalRevenueData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }} barSize={10} barGap={3}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.colors.border} vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 11, fill: theme.colors.text.secondary }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => v.slice(0, 3)}
          />
          <YAxis
            tick={{ fontSize: 11, fill: theme.colors.text.secondary }}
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
            formatter={(v) => [`$${v.toLocaleString()}`, undefined]}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }}
          />
          <Bar dataKey="online" name="Online Sales" fill={theme.colors.graph.blue} radius={[4, 4, 0, 0]} />
          <Bar dataKey="offline" name="Offline Sales" fill={theme.colors.graph.green} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
};

export default TotalRevenueChart;
