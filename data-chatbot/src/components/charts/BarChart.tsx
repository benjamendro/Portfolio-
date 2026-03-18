'use client';

import { ResponsiveBar, type BarDatum } from '@nivo/bar';

interface BarChartProps {
  title: string;
  data: Record<string, unknown>[];
  xKey: string;
  yKey: string;
  hebrewLabels?: Record<string, string>;
}

export function BarChart({ title, data, xKey, yKey, hebrewLabels }: BarChartProps) {
  const getLabel = (key: string) => hebrewLabels?.[key] || key;

  const chartData: BarDatum[] = data.map((d) => {
    const datum: BarDatum = {};
    datum[xKey] = String(d[xKey] ?? '');
    datum[yKey] = Number(d[yKey]) || 0;
    return datum;
  });

  return (
    <div>
      <h3 className="text-sm font-medium text-zinc-200 mb-3 text-right">{title}</h3>
      <div className="h-64" role="img" aria-label={title}>
        <ResponsiveBar
          data={chartData}
          keys={[yKey]}
          indexBy={xKey}
          margin={{ top: 10, right: 20, bottom: 50, left: 60 }}
          padding={0.3}
          colors={['#3b82f6']}
          borderRadius={4}
          axisBottom={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: -45,
            legend: getLabel(xKey),
            legendPosition: 'middle' as const,
            legendOffset: 45,
          }}
          axisLeft={{
            tickSize: 5,
            tickPadding: 5,
            legend: getLabel(yKey),
            legendPosition: 'middle' as const,
            legendOffset: -50,
          }}
          labelSkipWidth={12}
          labelSkipHeight={12}
          theme={{
            text: { fill: '#a1a1aa', fontFamily: 'Noto Sans Hebrew, sans-serif' },
            axis: {
              ticks: { text: { fill: '#a1a1aa', fontSize: 11 } },
              legend: { text: { fill: '#d4d4d8', fontSize: 12 } },
            },
            grid: { line: { stroke: '#27272a' } },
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
