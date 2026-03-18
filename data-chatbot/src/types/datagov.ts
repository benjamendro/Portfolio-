export interface CKANResponse<T> {
  success: boolean;
  result: T;
}

export interface DatasetSearchResult {
  count: number;
  results: Dataset[];
}

export interface Dataset {
  id: string;
  name: string;
  title: string;
  notes: string | null;
  organization: Organization | null;
  resources: Resource[];
  tags: Tag[];
  metadata_created: string;
  metadata_modified: string;
  num_resources: number;
  num_tags: number;
}

export interface Resource {
  id: string;
  name: string;
  description: string | null;
  format: string;
  url: string;
  created: string;
  last_modified: string | null;
  size: number | null;
}

export interface Organization {
  id: string;
  name: string;
  title: string;
  description: string;
  image_url: string | null;
}

export interface Tag {
  id: string;
  name: string;
  display_name: string;
}

export interface DatastoreSearchResult {
  fields: DatastoreField[];
  records: Record<string, unknown>[];
  total: number;
  _links: {
    start: string;
    next: string;
  };
}

export interface DatastoreField {
  id: string;
  type: string;
  info?: {
    label?: string;
    notes?: string;
  };
}

export interface ResourceSearchResult {
  count: number;
  results: Resource[];
}
