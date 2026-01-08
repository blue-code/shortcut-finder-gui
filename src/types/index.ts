export interface SearchResult {
  tool: string;
  category: string;
  action: string;
  keys: string;
  description: string;
}

export interface ShortcutInfo {
  category: string;
  action: string;
  keys: string;
  description: string;
}

export interface CommonFunction {
  function: string;
  shortcuts: Record<string, string>;
}

export interface ConflictingShortcut {
  keys: string;
  functions: Record<string, string>;
}

export interface ComparisonResult {
  tools: string[];
  common_functions: CommonFunction[];
  conflicting_shortcuts: ConflictingShortcut[];
}

export interface CategoryShortcuts {
  category: string;
  shortcuts: ShortcutDetail[];
}

export interface ShortcutDetail {
  action: string;
  keys: string;
  description: string;
}

export type Tool = 'vi' | 'notepad_plus_plus' | 'eclipse' | 'intellij' | 'dbeaver';

export const TOOL_LABELS: Record<Tool, string> = {
  vi: 'Vi',
  notepad_plus_plus: 'Notepad++',
  eclipse: 'Eclipse',
  intellij: 'IntelliJ IDEA',
  dbeaver: 'DBeaver',
};
