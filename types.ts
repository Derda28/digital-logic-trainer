
export type Language = 'en' | 'de';
export type Theme = 'light' | 'dark';

export type SubViewId = 'explanation' | 'exercises' | 'simulation' | 'examples';
export type TopicId = 'boolean-algebra' | 'kv-maps' | 'combinatorial-circuits' | 'sequential-circuits' | 'automata';

export interface ActiveView {
  topicId: TopicId;
  subViewId: SubViewId;
}

export interface SubViewNavItem {
  id: SubViewId;
  titleKey: string;
}

export interface TopicNavItem {
  id: TopicId;
  titleKey: string;
  subViews: SubViewNavItem[];
}

export interface ModuleData {
  titleKey: string;
  topics: TopicNavItem[];
}