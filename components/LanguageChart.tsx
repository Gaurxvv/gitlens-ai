import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Card } from './Card';
import { Code2 } from 'lucide-react';

interface LanguageChartProps {
  data: { name: string; value: number }[];
}

const COLORS = ['#ccff00', '#b8e600', '#a3cc00', '#8fb300', '#7a9900', '#668000'];

export const LanguageChart: React.FC<LanguageChartProps> = ({ data }) => {
  if (data.length === 0) {
    return (
      <Card title="Top Languages" icon={<Code2 className="w-5 h-5" />}>
        <div className="h-64 flex items-center justify-center text-slate-500">
          No language data available
        </div>
      </Card>
    );
  }

  return (
    <Card title="Tech Stack Distribution" icon={<Code2 className="w-5 h-5" />}>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#050505', borderColor: '#ccff00', color: '#ffffff', borderWidth: '1px' }}
              itemStyle={{ color: '#ffffff' }}
            />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
