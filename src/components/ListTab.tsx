import { useState } from 'react';
import { invoke } from '@tauri-apps/api/tauri';
import { CategoryShortcuts, Tool, TOOL_LABELS } from '../types';

function ListTab() {
  const [selectedTool, setSelectedTool] = useState<Tool>('intellij');
  const [shortcuts, setShortcuts] = useState<CategoryShortcuts[]>([]);
  const [loading, setLoading] = useState(false);

  const handleLoadShortcuts = async () => {
    setLoading(true);
    try {
      const result = await invoke<CategoryShortcuts[]>('get_all_shortcuts', {
        tool: selectedTool,
      });
      setShortcuts(result);
    } catch (error) {
      console.error('Failed to load shortcuts:', error);
      alert('단축키 목록을 불러오는 중 오류가 발생했습니다: ' + error);
    } finally {
      setLoading(false);
    }
  };

  const totalCount = shortcuts.reduce((sum, cat) => sum + cat.shortcuts.length, 0);

  return (
    <div>
      <div className="search-section">
        <div className="search-controls">
          <div className="form-group">
            <label>도구 선택</label>
            <select
              value={selectedTool}
              onChange={(e) => setSelectedTool(e.target.value as Tool)}
            >
              <option value="vi">Vi</option>
              <option value="notepad_plus_plus">Notepad++</option>
              <option value="eclipse">Eclipse</option>
              <option value="intellij">IntelliJ IDEA</option>
              <option value="dbeaver">DBeaver</option>
            </select>
          </div>
          <button className="btn" onClick={handleLoadShortcuts} disabled={loading}>
            {loading ? '로딩 중...' : '목록 보기'}
          </button>
        </div>
      </div>

      <div className="results-section">
        <div className="results-header">
          <h3>{TOOL_LABELS[selectedTool]} 단축키 목록</h3>
          <span className="results-count">총 {totalCount}개</span>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>로딩 중입니다...</p>
          </div>
        ) : shortcuts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <p>도구를 선택하고 목록 보기를 클릭하세요</p>
          </div>
        ) : (
          shortcuts.map((category, catIndex) => (
            <div key={catIndex} className="comparison-section">
              <h4>[{category.category.toUpperCase()}]</h4>
              {category.shortcuts.map((shortcut, shortIndex) => (
                <div key={shortIndex} className="result-item">
                  <div className="result-description">{shortcut.description}</div>
                  <div className="result-keys">{shortcut.keys}</div>
                </div>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ListTab;
