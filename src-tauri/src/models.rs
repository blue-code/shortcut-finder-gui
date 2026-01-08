use serde::{Deserialize, Serialize};
use std::collections::HashMap;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ShortcutData {
    pub keys: String,
    pub description: String,
}

pub type ToolData = HashMap<String, HashMap<String, ShortcutData>>;
pub type AllToolsData = HashMap<String, ToolData>;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SearchResult {
    pub tool: String,
    pub category: String,
    pub action: String,
    pub keys: String,
    pub description: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ShortcutInfo {
    pub category: String,
    pub action: String,
    pub keys: String,
    pub description: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CommonFunction {
    pub function: String,
    pub shortcuts: HashMap<String, String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ConflictingShortcut {
    pub keys: String,
    pub functions: HashMap<String, String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ComparisonResult {
    pub tools: Vec<String>,
    pub common_functions: Vec<CommonFunction>,
    pub conflicting_shortcuts: Vec<ConflictingShortcut>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ShortcutDetail {
    pub action: String,
    pub keys: String,
    pub description: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CategoryShortcuts {
    pub category: String,
    pub shortcuts: Vec<ShortcutDetail>,
}
