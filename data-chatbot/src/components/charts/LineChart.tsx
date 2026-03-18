'use client';

import { ResponsiveLine } from '@nivo/line';

interface LineChartProps {
  title: string;
  data: Record<string, unknown>[];
  xKey: string;
  yKeys: string[];
  hebrewLabels?: Record<string, string>;
}

const LINE_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export function LineChart({ title, data, xKey, yKeys, hebrewLabels }: LineChartProps) {
  const getLabel = (key: string) => hebrewLabels?.[key] || key;

  const nivoData = yKeys.map((yKey, i) => ({
    id: getLabel(yKey),
    color: LINE_COLORS[i % LINE_COLORS.length],
    data: data.map((d) => ({
      x: String(d[xKey]),
      y: Number(d[yKey]) || 0,
    })),
  }));

  return (
    <div>
      <h3 className="text-sm font-medium text-zinc-200 mb-3 text-right">{title}</h3>
      <div className="h-64" role="img" aria-label={title}>
        <ResponsiveLine
          data={nivoData}
          margin={{ top: 10, right: 20, bottom: 50, left: 60 }}
          xScale={{ type: 'point' }}
          yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: false }}
          curve="monotoneX"
          colors={LINE_COLORS}
          pointSize={6}
          pointColor={{ theme: 'background' }}
          pointBorderWidth={2}
          pointBorderColor={{ from: 'serieColor' }}
          enableGridX={false}
          axisBottom={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: -45,
            legend: getLabel(xKey),
            legendOffset: 45,
            legendPosition: 'middle' as const,
          }}
          axisLeft={{
            tickSize: 5,
            tickPadding: 5,
            legendOffset: -50,
            legendPosition: 'middle' as const,
          }}
          theme={{
            text: { fill: '#a1a1aa', fontFamily: 'Noto Sans Hebrew, sans-serif' },
            axis: {
              ticks: { text: { fill: '#a1a1aa', fontSize: 11 } },
              legend: { text: { fill: '#d4d4d8', fontSize: 12 } },
            },
            grid: { line: { stroke: '#27272a' } },
            crosshair: { line: { stroke: '#71717a' } },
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
