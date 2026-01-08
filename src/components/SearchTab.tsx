import { useState } from 'react';
import { invoke } from '@tauri-apps/api/tauri';
import { SearchResult, TOOL_LABELS } from '../types';

function SearchTab() {
  const [searchMode, setSearchMode] = useState<'keyword' | 'keys'>('keyword');
  const [keyword, setKeyword] = useState('');
  const [keys, setKeys] = useState('');
  const [selectedTool, setSelectedTool] = useState<string>('all');
  const [exactMatch, setExactMatch] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    try {
      let searchResults: SearchResult[];

      if (searchMode === 'keyword') {
        searchResults = await invoke<SearchResult[]>('search_by_keyword', {
          keyword,
          tool: selectedTool === 'all' ? null : selectedTool,
        });
      } else {
        searchResults = await invoke<SearchResult[]>('search_by_keys', {
          keys,
          tool: selectedTool === 'all' ? null : selectedTool,
          exactMatch,
        });
      }

      setResults(searchResults);
    } catch (error) {
      console.error('Search failed:', error);
      alert('검색 중 오류가 발생했습니다: ' + error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="search-section">
        <div className="search-controls">
          <div className="form-group">
            <label>검색 모드</label>
            <select
              value={searchMode}
              onChange={(e) => setSearchMode(e.target.value as 'keyword' | 'keys')}
            >
              <option value="keyword">키워드 검색</option>
              <option value="keys">단축키 검색</option>
            </select>
          </div>

          {searchMode === 'keyword' ? (
            <div className="form-group">
              <label>키워드</label>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="예: 삭제, 복사, 붙여넣기"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
          ) : (
            <div className="form-group">
              <label>단축키</label>
              <input
                type="text"
                value={keys}
                onChange={(e) => setKeys(e.target.value)}
                placeholder="예: Ctrl+D, dd"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
          )}

          <div className="form-group">
            <label>도구</label>
            <select
              value={selectedTool}
              onChange={(e) => setSelectedTool(e.target.value)}
            >
              <option value="all">모든 도구</option>
              <option value="vi">Vi</option>
              <option value="notepad_plus_plus">Notepad++</option>
              <option value="eclipse">Eclipse</option>
              <option value="intellij">IntelliJ IDEA</option>
              <option value="dbeaver">DBeaver</option>
            </select>
          </div>

          {searchMode === 'keys' && (
            <div className="checkbox-group">
              <input
                type="checkbox"
                id="exact-match"
                checked={exactMatch}
                onChange={(e) => setExactMatch(e.target.checked)}
              />
              <label htmlFor="exact-match">정확히 일치</label>
            </div>
          )}

          <button className="btn" onClick={handleSearch} disabled={loading}>
            {loading ? '검색 중...' : '검색'}
          </button>
        </div>
      </div>

      <div className="results-section">
        <div className="results-header">
          <h3>검색 결과</h3>
          <span className="results-count">{results.length}개 항목</span>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>검색 중입니다...</p>
          </div>
        ) : results.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <p>검색 결과가 없습니다</p>
          </div>
        ) : (
          results.map((result, index) => (
            <div key={index} className="result-item">
              <div className="result-tool">{TOOL_LABELS[result.tool as keyof typeof TOOL_LABELS]}</div>
              <div className="result-category">[{result.category}]</div>
              <div className="result-description">{result.description}</div>
              <div className="result-keys">{result.keys}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default SearchTab;
