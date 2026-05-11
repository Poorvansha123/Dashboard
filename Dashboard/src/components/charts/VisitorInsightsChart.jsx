import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { useTheme } from 'styled-components';
import ChartWrapper from './ChartWrapper';
import { visitorInsightsData } from '../../constants/dashboardData';

const VisitorInsightsChart = () => {
  const theme = useTheme();

  return (
    <ChartWrapper title="Visitor Insights">
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={visitorInsightsData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.colors.border} vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: theme.colors.text.secondary }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: theme.colors.text.secondary }}
            axisLine={false}
            tickLine={false}
            domain={[0, 400]}
          />
          <Tooltip
            contentStyle={{
              background: '#fff',
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.borderRadius.md,
              fontSize: '12px',
            }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }}
          />
          <Line
            type="monotone"
            dataKey="loyal"
            name="Loyal Customers"
            stroke={theme.colors.graph.purple}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="newCustomers"
            name="New Customers"
            stroke={theme.colors.graph.red}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="unique"
            name="Unique Customers"
            stroke={theme.colors.graph.green}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
};

export default VisitorInsightsChart;
