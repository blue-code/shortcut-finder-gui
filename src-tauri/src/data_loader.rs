use crate::models::{AllToolsData, ShortcutData, ToolData};
use std::collections::HashMap;
use std::fs;
use std::io;

pub struct DataLoader {
    data_dir: String,
    cache: HashMap<String, ToolData>,
}

impl DataLoader {
    pub fn new() -> Self {
        // 리소스 디렉토리에서 데이터 로드
        let data_dir = "data".to_string();

        DataLoader {
            data_dir,
            cache: HashMap::new(),
        }
    }

    pub fn load_tool_data(&self, tool_name: &str) -> io::Result<ToolData> {
        // 캐시 확인
        if let Some(cached) = self.cache.get(tool_name) {
            return Ok(cached.clone());
        }

        // 파일 읽기
        let file_path = format!("{}/{}.json", self.data_dir, tool_name);
        let content = fs::read_to_string(&file_path)?;

        let data: HashMap<String, HashMap<String, ShortcutData>> =
            serde_json::from_str(&content)
                .map_err(|e| io::Error::new(io::ErrorKind::InvalidData, e))?;

        Ok(data)
    }

    pub fn load_all_tools(&self) -> io::Result<AllToolsData> {
        let tools = vec!["vi", "notepad_plus_plus", "eclipse", "intellij", "dbeaver"];
        let mut result = HashMap::new();

        for tool in tools {
            match self.load_tool_data(tool) {
                Ok(data) => {
                    result.insert(tool.to_string(), data);
                }
                Err(e) => {
                    eprintln!("Warning: Failed to load {} - {}", tool, e);
                }
            }
        }

        Ok(result)
    }
}
