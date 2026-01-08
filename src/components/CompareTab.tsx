import { useState } from 'react';
import { invoke } from '@tauri-apps/api/tauri';
import { ComparisonResult, Tool, TOOL_LABELS } from '../types';

function CompareTab() {
  const [selectedTools, setSelectedTools] = useState<Tool[]>(['vi', 'intellij']);
  const [featureKeyword, setFeatureKeyword] = useState('');
  const [comparisonResult, setComparisonResult] = useState<ComparisonResult | null>(null);
  const [featureResult, setFeatureResult] = useState<Record<string, any> | null>(null);
  const [loading, setLoading] = useState(false);
  const [compareMode, setCompareMode] = useState<'tools' | 'feature'>('tools');

  const tools: Tool[] = ['vi', 'notepad_plus_plus', 'eclipse', 'intellij', 'dbeaver'];

  const toggleTool = (tool: Tool) => {
    if (selectedTools.includes(tool)) {
      setSelectedTools(selectedTools.filter(t => t !== tool));
    } else {
      setSelectedTools([...selectedTools, tool]);
    }
  };

  const handleCompareTools = async () => {
    if (selectedTools.length < 2) {
      alert('최소 2개 이상의 도구를 선택해주세요');
      return;
    }

    setLoading(true);
    try {
      const result = await invoke<ComparisonResult>('compare_tools', {
        tools: selectedTools,
      });
      setComparisonResult(result);
      setFeatureResult(null);
    } catch (error) {
      console.error('Comparison failed:', error);
      alert('비교 중 오류가 발생했습니다: ' + error);
    } finally {
      setLoading(false);
    }
  };

  const handleCompareFeature = async () => {
    if (!featureKeyword.trim()) {
      alert('기능 키워드를 입력해주세요');
      return;
    }

    setLoading(true);
    try {
      const result = await invoke<Record<string, any>>('compare_feature', {
        feature: featureKeyword,
      });
      setFeatureResult(result);
      setComparisonResult(null);
    } catch (error) {
      console.error('Feature comparison failed:', error);
      alert('기능 비교 중 오류가 발생했습니다: ' + error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="search-section">
        <div className="form-group">
          <label>비교 모드</label>
          <select
            value={compareMode}
            onChange={(e) => setCompareMode(e.target.value as 'tools' | 'feature')}
          >
            <option value="tools">도구 간 비교</option>
            <option value="feature">기능별 비교</option>
          </select>
        </div>

        {compareMode === 'tools' ? (
          <>
            <div className="form-group">
              <label>비교할 도구 선택 (최소 2개)</label>
              <div className="tool-selector">
                {tools.map((tool) => (
                  <div key={tool} className="tool-checkbox">
                    <input
                      type="checkbox"
                      id={`tool-${tool}`}
                      checked={selectedTools.includes(tool)}
                      onChange={() => toggleTool(tool)}
                    />
                    <label htmlFor={`tool-${tool}`}>{TOOL_LABELS[tool]}</label>
                  </div>
                ))}
              </div>
            </div>
            <button className="btn" onClick={handleCompareTools} disabled={loading}>
              {loading ? '비교 중...' : '도구 비교'}
            </button>
          </>
        ) : (
          <>
            <div className="search-controls">
              <div className="form-group">
                <label>기능 키워드</label>
                <input
                  type="text"
                  value={featureKeyword}
                  onChange={(e) => setFeatureKeyword(e.target.value)}
                  placeholder="예: 줄 삭제, 복사"
                  onKeyPress={(e) => e.key === 'Enter' && handleCompareFeature()}
                />
              </div>
              <button className="btn" onClick={handleCompareFeature} disabled={loading}>
                {loading ? '비교 중...' : '기능 비교'}
              </button>
            </div>
          </>
        )}
      </div>

      {loading ? (
        <div className="results-section">
          <div className="loading">
            <div className="spinner"></div>
            <p>비교 중입니다...</p>
          </div>
        </div>
      ) : comparisonResult ? (
        <div className="results-section">
          {comparisonResult.common_functions.length > 0 && (
            <div className="comparison-section">
              <h4>✅ 공통 기능 ({comparisonResult.common_functions.length}개)</h4>
              {comparisonResult.common_functions.slice(0, 10).map((func, index) => (
                <div key={index} className="comparison-item">
                  <div className="comparison-function">{func.function}</div>
                  <div className="comparison-shortcuts">
                    {Object.entries(func.shortcuts).map(([tool, keys]) => (
                      <div key={tool} className="shortcut-mapping">
                        <div className="shortcut-tool">{TOOL_LABELS[tool as Tool]}</div>
                        <div className="shortcut-keys">{keys}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {comparisonResult.common_functions.length > 10 && (
                <p style={{ color: '#888', marginTop: '1rem' }}>
                  ... 외 {comparisonResult.common_functions.length - 10}개 더
                </p>
              )}
            </div>
          )}

          {comparisonResult.conflicting_shortcuts.length > 0 && (
            <div className="comparison-section">
              <h4>⚠️ 같은 단축키, 다른 기능 ({comparisonResult.conflicting_shortcuts.length}개)</h4>
              {comparisonResult.conflicting_shortcuts.slice(0, 5).map((conflict, index) => (
                <div key={index} className="comparison-item">
                  <div className="comparison-function">단축키: {conflict.keys}</div>
                  <div className="comparison-shortcuts">
                    {Object.entries(conflict.functions).map(([tool, func]) => (
                      <div key={tool} className="shortcut-mapping">
                        <div className="shortcut-tool">{TOOL_LABELS[tool as Tool]}</div>
                        <div className="shortcut-keys">{func}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {comparisonResult.conflicting_shortcuts.length > 5 && (
                <p style={{ color: '#888', marginTop: '1rem' }}>
                  ... 외 {comparisonResult.conflicting_shortcuts.length - 5}개 더
                </p>
              )}
            </div>
          )}
        </div>
      ) : featureResult && Object.keys(featureResult).length > 0 ? (
        <div className="results-section">
          <div className="comparison-section">
            <h4>'{featureKeyword}' 기능의 도구별 단축키</h4>
            {Object.entries(featureResult).map(([tool, shortcuts]: [string, any]) => (
              <div key={tool} className="comparison-item">
                <div className="comparison-function">{TOOL_LABELS[tool as Tool]}</div>
                <div className="comparison-shortcuts">
                  {shortcuts.map((shortcut: any, index: number) => (
                    <div key={index} className="shortcut-mapping">
                      <div className="shortcut-tool">{shortcut.description}</div>
                      <div className="shortcut-keys">{shortcut.keys}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        !loading && (
          <div className="results-section">
            <div className="empty-state">
              <div className="empty-state-icon">📊</div>
              <p>비교 결과가 없습니다</p>
            </div>
          </div>
        )
      )}
    </div>
  );
}

export default CompareTab;
