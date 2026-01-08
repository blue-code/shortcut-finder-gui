import { useState } from 'react';
import SearchTab from './components/SearchTab';
import CompareTab from './components/CompareTab';
import ListTab from './components/ListTab';

type TabType = 'search' | 'compare' | 'list';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('search');

  return (
    <div className="app">
      <header className="header">
        <h1>🔍 Shortcut Finder</h1>
        <p>에디터/IDE 단축키 검색 및 비교 도구</p>
      </header>

      <div className="main-content">
        <div className="tabs">
          <button
            className={`tab-button ${activeTab === 'search' ? 'active' : ''}`}
            onClick={() => setActiveTab('search')}
          >
            검색
          </button>
          <button
            className={`tab-button ${activeTab === 'compare' ? 'active' : ''}`}
            onClick={() => setActiveTab('compare')}
          >
            비교
          </button>
          <button
            className={`tab-button ${activeTab === 'list' ? 'active' : ''}`}
            onClick={() => setActiveTab('list')}
          >
            목록
          </button>
        </div>

        {activeTab === 'search' && <SearchTab />}
        {activeTab === 'compare' && <CompareTab />}
        {activeTab === 'list' && <ListTab />}
      </div>
    </div>
  );
}

export default App;
