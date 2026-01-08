use crate::models::{AllToolsData, CommonFunction, ComparisonResult, ConflictingShortcut, ShortcutInfo};
use std::collections::{HashMap, HashSet};

pub struct ShortcutComparator {
    data: AllToolsData,
}

impl ShortcutComparator {
    pub fn new(data: AllToolsData) -> Self {
        ShortcutComparator { data }
    }

    pub fn compare_tools(&self, tools: &[String]) -> ComparisonResult {
        let common_functions = self.find_common_functions(tools);
        let conflicting_shortcuts = self.find_conflicting_shortcuts(tools);

        ComparisonResult {
            tools: tools.to_vec(),
            common_functions,
            conflicting_shortcuts,
        }
    }

    pub fn compare_feature(&self, feature: &str) -> HashMap<String, Vec<ShortcutInfo>> {
        let mut result = HashMap::new();
        let feature_lower = feature.to_lowercase();

        for (tool_name, tool_data) in &self.data {
            let mut matches = Vec::new();

            for (category, shortcuts) in tool_data {
                for (action, info) in shortcuts {
                    let description_lower = info.description.to_lowercase();
                    let action_lower = action.to_lowercase();

                    if description_lower.contains(&feature_lower)
                        || action_lower.contains(&feature_lower) {
                        matches.push(ShortcutInfo {
                            category: category.clone(),
                            action: action.clone(),
                            keys: info.keys.clone(),
                            description: info.description.clone(),
                        });
                    }
                }
            }

            if !matches.is_empty() {
                result.insert(tool_name.clone(), matches);
            }
        }

        result
    }

    fn find_common_functions(&self, tools: &[String]) -> Vec<CommonFunction> {
        // 각 도구의 기능 설명 수집
        let mut tool_functions: HashMap<String, HashSet<String>> = HashMap::new();

        for tool in tools {
            if let Some(tool_data) = self.data.get(tool) {
                let mut functions = HashSet::new();
                for (_, shortcuts) in tool_data {
                    for (_, info) in shortcuts {
                        let desc = info.description.to_lowercase().trim().to_string();
                        if !desc.is_empty() {
                            functions.insert(desc);
                        }
                    }
                }
                tool_functions.insert(tool.clone(), functions);
            }
        }

        // 모든 도구에 공통으로 있는 기능 찾기
        if tool_functions.is_empty() {
            return Vec::new();
        }

        let mut common: Option<HashSet<String>> = None;
        for (_, functions) in &tool_functions {
            if let Some(ref mut c) = common {
                *c = c.intersection(functions).cloned().collect();
            } else {
                common = Some(functions.clone());
            }
        }

        let common_set = common.unwrap_or_default();
        let mut result = Vec::new();

        for func_desc in common_set {
            let mut shortcuts = HashMap::new();

            for tool in tools {
                if let Some(tool_data) = self.data.get(tool) {
                    for (_, shortcut_map) in tool_data {
                        for (_, info) in shortcut_map {
                            if info.description.to_lowercase().trim() == func_desc {
                                shortcuts.insert(tool.clone(), info.keys.clone());
                                break;
                            }
                        }
                    }
                }
            }

            result.push(CommonFunction {
                function: func_desc,
                shortcuts,
            });
        }

        result
    }

    fn find_conflicting_shortcuts(&self, tools: &[String]) -> Vec<ConflictingShortcut> {
        let mut shortcut_map: HashMap<String, HashMap<String, String>> = HashMap::new();

        for tool in tools {
            if let Some(tool_data) = self.data.get(tool) {
                for (_, shortcuts) in tool_data {
                    for (_, info) in shortcuts {
                        let keys = info.keys.trim().to_string();
                        if !keys.is_empty() {
                            shortcut_map
                                .entry(keys)
                                .or_insert_with(HashMap::new)
                                .insert(tool.clone(), info.description.clone());
                        }
                    }
                }
            }
        }

        let mut conflicts = Vec::new();
        for (keys, tool_funcs) in shortcut_map {
            if tool_funcs.len() > 1 {
                let descriptions: HashSet<_> = tool_funcs.values().collect();
                if descriptions.len() > 1 {
                    conflicts.push(ConflictingShortcut {
                        keys,
                        functions: tool_funcs,
                    });
                }
            }
        }

        conflicts
    }
}
