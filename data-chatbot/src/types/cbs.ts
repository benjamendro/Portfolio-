export interface CBSCatalogItem {
  id: string;
  name: string;
  nameEn?: string;
  path: string;
  type: 'category' | 'series';
  children?: CBSCatalogItem[];
}

export interface CBSSeriesData {
  seriesId: string;
  name: string;
  nameEn?: string;
  unit: string;
  frequency: string;
  dataPoints: CBSDataPoint[];
}

export interface CBSDataPoint {
  date: string;
  value: number;
  note?: string;
}

export interface CBSLocality {
  id: string;
  name: string;
  nameEn?: string;
  district: string;
  subDistrict: string;
  population?: number;
  municipalStatus?: string;
}

export interface CBSPriceIndex {
  category: string;
  categoryEn?: string;
  date: string;
  value: number;
  baseYear: string;
}

export interface CBSPriceChange {
  category: string;
  baseDate: string;
  targetDate: string;
  baseValue: number;
  targetValue: number;
  changePercent: number;
}

export interface CBSCatalogResponse {
  Level: number;
  Name: string;
  NameEn?: string;
  ID: string;
  Path: string;
  Subs?: CBSCatalogResponse[];
  Series?: CBSSeriesResponse[];
}

export interface CBSSeriesResponse {
  SubjectID: string;
  SeriesID: string;
  Name: string;
  NameEn?: string;
  MeasureUnitName?: string;
  Frequency?: string;
}

export interface CBSDataResponse {
  DataPoint: Array<{
    TimePeriod: string;
    Value: number;
    Note?: string;
  }>;
}
