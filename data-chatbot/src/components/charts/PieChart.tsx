'use client';

import { ResponsivePie } from '@nivo/pie';

interface PieChartProps {
  title: string;
  data: Record<string, unknown>[];
  nameKey: string;
  valueKey: string;
  hebrewLabels?: Record<string, string>;
}

const PIE_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

export function PieChart({ title, data, nameKey, valueKey }: PieChartProps) {
  const nivoData = data.map((d, i) => ({
    id: String(d[nameKey]),
    label: String(d[nameKey]),
    value: Number(d[valueKey]) || 0,
    color: PIE_COLORS[i % PIE_COLORS.length],
  }));

  return (
    <div>
      <h3 className="text-sm font-medium text-zinc-200 mb-3 text-right">{title}</h3>
      <div className="h-64" role="img" aria-label={title}>
        <ResponsivePie
          data={nivoData}
          margin={{ top: 20, right: 80, bottom: 20, left: 80 }}
          innerRadius={0.5}
          padAngle={1}
          cornerRadius={4}
          colors={PIE_COLORS}
          borderWidth={1}
          borderColor={{ from: 'color', modifiers: [['darker', 0.3]] }}
          arcLinkLabelsSkipAngle={10}
          arcLinkLabelsTextColor="#a1a1aa"
          arcLinkLabelsThickness={2}
          arcLinkLabelsColor={{ from: 'color' }}
          arcLabelsSkipAngle={10}
          arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
          theme={{
            text: { fill: '#a1a1aa', fontFamily: 'Noto Sans Hebrew, sans-serif' },
            tooltip: {
              container: {
                background: '#18181b',
                color: '#e4e4e7',
                borderRadius: '8px',
                border: '1px solid #3f3f46',
              },
            },
          }}
        />
      </div>
    </div>
  );
}
