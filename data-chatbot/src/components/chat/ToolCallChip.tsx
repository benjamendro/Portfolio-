'use client';

interface ToolCallChipProps {
  toolName: string;
  status: 'loading' | 'success' | 'error';
  source: 'data.gov.il' | 'cbs' | 'internal';
}

const sourceConfig = {
  'data.gov.il': {
    label: 'data.gov.il',
    loadingText: 'מחפש ב-data.gov.il...',
    bgColor: 'bg-blue-900/50',
    borderColor: 'border-blue-700',
    textColor: 'text-blue-300',
  },
  cbs: {
    label: 'הלמ"ס',
    loadingText: 'מביא נתונים מהלמ"ס...',
    bgColor: 'bg-green-900/50',
    borderColor: 'border-green-700',
    textColor: 'text-green-300',
  },
  internal: {
    label: 'פנימי',
    loadingText: 'מעבד...',
    bgColor: 'bg-zinc-800',
    borderColor: 'border-zinc-700',
    textColor: 'text-zinc-300',
  },
};

const toolDisplayNames: Record<string, string> = {
  searchDatasets: 'חיפוש מאגרים',
  queryDatastore: 'שליפת נתונים',
  getDatasetSchema: 'סכמת נתונים',
  getDatasetDetails: 'פרטי מאגר',
  listOrganizations: 'רשימת ארגונים',
  listGroups: 'קטגוריות',
  searchResources: 'חיפוש משאבים',
  generateSourceUrl: 'קישור למקור',
  getApiStatus: 'בדיקת API',
  browseCatalog: 'קטלוג הלמ"ס',
  browseCatalogPath: 'ניווט בקטלוג',
  getSeriesData: 'נתוני סדרה',
  searchLocalities: 'חיפוש יישובים',
  getPriceIndex: 'מדד מחירים',
  calculatePriceChange: 'חישוב שינוי מחירים',
  browsePriceCategories: 'קטגוריות מחירים',
  generateCbsSourceUrl: 'קישור למקור',
  displayBarChart: 'תרשים עמודות',
  displayLineChart: 'תרשים קו',
  displayPieChart: 'תרשים עוגה',
  suggestFollowUps: 'שאלות המשך',
  explainDataSource: 'הסבר מקור',
};

function getToolSource(toolName: string): 'data.gov.il' | 'cbs' | 'internal' {
  const datagovTools = [
    'searchDatasets', 'queryDatastore', 'getDatasetSchema', 'getDatasetDetails',
    'listOrganizations', 'listGroups', 'searchResources', 'generateSourceUrl', 'getApiStatus',
  ];
  const cbsTools = [
    'browseCatalog', 'browseCatalogPath', 'getSeriesData', 'searchLocalities',
    'getPriceIndex', 'calculatePriceChange', 'browsePriceCategories', 'generateCbsSourceUrl',
  ];

  if (datagovTools.includes(toolName)) return 'data.gov.il';
  if (cbsTools.includes(toolName)) return 'cbs';
  return 'internal';
}

export function ToolCallChip({ toolName, status }: ToolCallChipProps) {
  const source = getToolSource(toolName);
  const config = sourceConfig[source];
  const displayName = toolDisplayNames[toolName] || toolName;

  const statusIcon =
    status === 'loading' ? '⏳' : status === 'success' ? '✓' : '✗';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${config.bgColor} ${config.borderColor} ${config.textColor}`}
    >
      <span>{statusIcon}</span>
      <span>{displayName}</span>
      {status === 'loading' && (
        <span className="text-zinc-500">{config.loadingText}</span>
      )}
    </span>
  );
}

export { getToolSource };
