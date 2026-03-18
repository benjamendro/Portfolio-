'use client';

import dynamic from 'next/dynamic';
import type { ChartConfig } from '@/types/chat';

const BarChartComponent = dynamic(() => import('./BarChart').then((m) => m.BarChart), {
  ssr: false,
  loading: () => <div className="h-64 flex items-center justify-center text-zinc-500">טוען תרשים...</div>,
});

const LineChartComponent = dynamic(() => import('./LineChart').then((m) => m.LineChart), {
  ssr: false,
  loading: () => <div className="h-64 flex items-center justify-center text-zinc-500">טוען תרשים...</div>,
});

const PieChartComponent = dynamic(() => import('./PieChart').then((m) => m.PieChart), {
  ssr: false,
  loading: () => <div className="h-64 flex items-center justify-center text-zinc-500">טוען תרשים...</div>,
});

interface ChartRendererProps {
  config: ChartConfig;
}

export function ChartRenderer({ config }: ChartRendererProps) {
  switch (config.type) {
    case 'bar':
      return (
        <BarChartComponent
          title={config.title}
          data={config.data}
          xKey={config.xKey || ''}
          yKey={config.yKey || ''}
          hebrewLabels={config.hebrewLabels}
        />
      );
    case 'line':
      return (
        <LineChartComponent
          title={config.title}
          data={config.data}
          xKey={config.xKey || ''}
          yKeys={config.yKeys || []}
          hebrewLabels={config.hebrewLabels}
        />
      );
    case 'pie':
      return (
        <PieChartComponent
          title={config.title}
          data={config.data}
          nameKey={config.nameKey || ''}
          valueKey={config.valueKey || ''}
          hebrewLabels={config.hebrewLabels}
        />
      );
    default:
      return <div className="text-zinc-500">סוג תרשים לא נתמך</div>;
  }
}
