use crate::models::{AllToolsData, SearchResult};

pub struct ShortcutSearcher {
    data: AllToolsData,
}

impl ShortcutSearcher {
    pub fn new(data: AllToolsData) -> Self {
        ShortcutSearcher { data }
    }

    pub fn search_by_keyword(&self, keyword: &str) -> Vec<SearchResult> {
        let mut results = Vec::new();
        let keyword_lower = keyword.to_lowercase();

        for (tool_name, tool_data) in &self.data {
            for (category, shortcuts) in tool_data {
                for (action, info) in shortcuts {
                    let search_text = format!("{} {}", action, info.description).to_lowercase();

                    if search_text.contains(&keyword_lower) {
                        results.push(SearchResult {
                            tool: tool_name.clone(),
                            category: category.clone(),
                            action: action.clone(),
                            keys: info.keys.clone(),
                            description: info.description.clone(),
                        });
                    }
                }
            }
        }

        results
    }

    pub fn search_by_keys(&self, keys: &str, exact_match: bool) -> Vec<SearchResult> {
        let mut results = Vec::new();
        let search_keys = keys.to_lowercase().replace(" ", "");

        for (tool_name, tool_data) in &self.data {
            for (category, shortcuts) in tool_data {
                for (action, info) in shortcuts {
                    let shortcut_keys = info.keys.to_lowercase().replace(" ", "");

                    let is_match = if exact_match {
                        shortcut_keys == search_keys
                    } else {
                        shortcut_keys.contains(&search_keys) || search_keys.contains(&shortcut_keys)
                    };

                    if is_match {
                        results.push(SearchResult {
                            tool: tool_name.clone(),
                            category: category.clone(),
                            action: action.clone(),
                            keys: info.keys.clone(),
                            description: info.description.clone(),
                        });
                    }
                }
            }
        }

        results
    }
}
