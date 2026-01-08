// Prevents additional console window on Windows in release
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod models;
mod data_loader;
mod searcher;
mod comparator;

use models::*;
use data_loader::DataLoader;
use searcher::ShortcutSearcher;
use comparator::ShortcutComparator;

use std::sync::Mutex;
use tauri::State;

// Global state
struct AppState {
    data_loader: Mutex<DataLoader>,
}

#[tauri::command]
fn get_supported_tools() -> Vec<String> {
    vec![
        "vi".to_string(),
        "notepad_plus_plus".to_string(),
        "eclipse".to_string(),
        "intellij".to_string(),
        "dbeaver".to_string(),
    ]
}

#[tauri::command]
fn search_by_keyword(
    state: State<AppState>,
    keyword: String,
    tool: Option<String>,
) -> Result<Vec<SearchResult>, String> {
    let loader = state.data_loader.lock().unwrap();

    let data = if let Some(tool_name) = tool {
        loader.load_tool_data(&tool_name)
            .map_err(|e| e.to_string())?
    } else {
        loader.load_all_tools()
            .map_err(|e| e.to_string())?
    };

    let searcher = ShortcutSearcher::new(data);
    Ok(searcher.search_by_keyword(&keyword))
}

#[tauri::command]
fn search_by_keys(
    state: State<AppState>,
    keys: String,
    tool: Option<String>,
    exact_match: bool,
) -> Result<Vec<SearchResult>, String> {
    let loader = state.data_loader.lock().unwrap();

    let data = if let Some(tool_name) = tool {
        loader.load_tool_data(&tool_name)
            .map_err(|e| e.to_string())?
    } else {
        loader.load_all_tools()
            .map_err(|e| e.to_string())?
    };

    let searcher = ShortcutSearcher::new(data);
    Ok(searcher.search_by_keys(&keys, exact_match))
}

#[tauri::command]
fn compare_tools(
    state: State<AppState>,
    tools: Vec<String>,
) -> Result<ComparisonResult, String> {
    if tools.len() < 2 {
        return Err("최소 2개 이상의 도구가 필요합니다".to_string());
    }

    let loader = state.data_loader.lock().unwrap();
    let mut data = std::collections::HashMap::new();

    for tool in &tools {
        let tool_data = loader.load_tool_data(tool)
            .map_err(|e| e.to_string())?;
        data.insert(tool.clone(), tool_data);
    }

    let comparator = ShortcutComparator::new(data);
    Ok(comparator.compare_tools(&tools))
}

#[tauri::command]
fn compare_feature(
    state: State<AppState>,
    feature: String,
) -> Result<std::collections::HashMap<String, Vec<ShortcutInfo>>, String> {
    let loader = state.data_loader.lock().unwrap();
    let data = loader.load_all_tools()
        .map_err(|e| e.to_string())?;

    let comparator = ShortcutComparator::new(data);
    Ok(comparator.compare_feature(&feature))
}

#[tauri::command]
fn get_all_shortcuts(
    state: State<AppState>,
    tool: String,
) -> Result<Vec<CategoryShortcuts>, String> {
    let loader = state.data_loader.lock().unwrap();
    let data = loader.load_tool_data(&tool)
        .map_err(|e| e.to_string())?;

    let mut results = Vec::new();
    for (category, shortcuts) in data {
        let mut shortcut_list = Vec::new();
        for (action, info) in shortcuts {
            shortcut_list.push(ShortcutDetail {
                action,
                keys: info.keys,
                description: info.description,
            });
        }
        results.push(CategoryShortcuts {
            category,
            shortcuts: shortcut_list,
        });
    }

    Ok(results)
}

fn main() {
    let data_loader = DataLoader::new();

    tauri::Builder::default()
        .manage(AppState {
            data_loader: Mutex::new(data_loader),
        })
        .invoke_handler(tauri::generate_handler![
            get_supported_tools,
            search_by_keyword,
            search_by_keys,
            compare_tools,
            compare_feature,
            get_all_shortcuts,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
