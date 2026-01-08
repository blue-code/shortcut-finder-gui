# Shortcut Finder GUI 🔍

**Rust + TypeScript + Tauri** 기반 Windows 데스크톱 애플리케이션

에디터/IDE 단축키 검색 및 비교 도구의 GUI 버전입니다.

## 기술 스택

### 백엔드 (Rust)
- **Tauri**: 경량 데스크톱 애플리케이션 프레임워크
- **Serde**: JSON 직렬화/역직렬화
- **Rust 표준 라이브러리**: 파일 I/O, 해시맵 등

### 프론트엔드 (TypeScript)
- **React 18**: UI 라이브러리
- **TypeScript**: 타입 안정성
- **Vite**: 빠른 빌드 도구
- **CSS3**: 모던 스타일링

## 지원 도구

- ✅ **Vi** - 텍스트 에디터
- ✅ **Notepad++** - Windows 텍스트 에디터
- ✅ **Eclipse** - Java IDE
- ✅ **IntelliJ IDEA** - JetBrains IDE
- ✅ **DBeaver** - 데이터베이스 관리 도구

## 주요 기능

### 1. 🔍 검색 탭
- **키워드 검색**: 기능 설명으로 단축키 찾기
- **단축키 검색**: 단축키로 기능 찾기 (역검색)
- **도구 필터링**: 특정 도구만 검색
- **정확한 일치**: 정확히 일치하는 단축키만 검색

### 2. 📊 비교 탭
- **도구 간 비교**: 여러 도구의 공통/충돌 단축키 확인
- **기능별 비교**: 특정 기능의 도구별 단축키 확인
- **충돌 감지**: 같은 단축키, 다른 기능 자동 탐지

### 3. 📋 목록 탭
- **전체 단축키 목록**: 선택한 도구의 모든 단축키 표시
- **카테고리별 정리**: Navigation, Editing, Search 등으로 분류

## 설치 및 실행

### 사전 요구사항

1. **Node.js** (v18 이상)
   ```bash
   node --version
   ```

2. **Rust** (최신 stable 버전)
   ```bash
   rustc --version
   cargo --version
   ```

3. **Visual Studio Build Tools** (Windows)
   - C++ 빌드 도구 포함

### 개발 모드 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run tauri dev
```

### 프로덕션 빌드

```bash
# Windows 실행 파일 생성
npm run tauri build
```

빌드된 파일 위치:
- **설치 프로그램**: `src-tauri/target/release/bundle/msi/shortcut-finder_0.1.0_x64_en-US.msi`
- **실행 파일**: `src-tauri/target/release/shortcut-finder.exe`

## 프로젝트 구조

```
shortcut-finder-gui/
├── src/                        # TypeScript/React 프론트엔드
│   ├── components/             # React 컴포넌트
│   │   ├── SearchTab.tsx      # 검색 탭
│   │   ├── CompareTab.tsx     # 비교 탭
│   │   └── ListTab.tsx        # 목록 탭
│   ├── types/                 # TypeScript 타입 정의
│   ├── App.tsx                # 메인 앱 컴포넌트
│   ├── main.tsx               # 진입점
│   └── styles.css             # 전역 스타일
├── src-tauri/                 # Rust 백엔드
│   ├── src/
│   │   ├── main.rs            # Tauri 메인
│   │   ├── models.rs          # 데이터 모델
│   │   ├── data_loader.rs     # 데이터 로더
│   │   ├── searcher.rs        # 검색 엔진
│   │   └── comparator.rs      # 비교 엔진
│   ├── data/                  # 단축키 JSON 데이터
│   ├── Cargo.toml             # Rust 의존성
│   └── tauri.conf.json        # Tauri 설정
├── package.json               # Node.js 의존성
├── vite.config.ts             # Vite 설정
└── tsconfig.json              # TypeScript 설정
```

## 사용 예시

### 검색 기능
1. **키워드 검색**
   - "삭제" 입력 → Vi의 `dd`, IntelliJ의 `Ctrl+Y` 등 표시

2. **단축키 검색**
   - "Ctrl+D" 입력 → IntelliJ(줄 복제), Eclipse(줄 삭제) 등 표시

### 비교 기능
1. **도구 간 비교**
   - Vi, IntelliJ 선택 → 공통 기능 2개, 충돌 9개 발견

2. **기능별 비교**
   - "줄 삭제" 입력 → 각 도구별 단축키 한눈에 확인

## 성능 특징

- ⚡ **빠른 시작**: Tauri 덕분에 Electron보다 빠른 실행
- 💾 **작은 용량**: 번들 크기 약 10MB (Electron 대비 90% 감소)
- 🔋 **낮은 메모리**: 평균 메모리 사용량 ~50MB
- 🎯 **네이티브 성능**: Rust 백엔드로 빠른 검색/비교

## 개발 정보

### 사용 가능한 명령어

```bash
# 개발 모드
npm run dev              # Vite 개발 서버만 실행
npm run tauri dev        # Tauri + Vite 개발 모드

# 빌드
npm run build            # 프론트엔드 빌드
npm run tauri build      # 전체 애플리케이션 빌드

# 프리뷰
npm run preview          # 빌드된 프론트엔드 미리보기
```

### Rust 백엔드 API

```rust
// 지원 도구 목록
get_supported_tools() -> Vec<String>

// 키워드 검색
search_by_keyword(keyword: String, tool: Option<String>) -> Vec<SearchResult>

// 단축키 검색
search_by_keys(keys: String, tool: Option<String>, exact_match: bool) -> Vec<SearchResult>

// 도구 비교
compare_tools(tools: Vec<String>) -> ComparisonResult

// 기능 비교
compare_feature(feature: String) -> HashMap<String, Vec<ShortcutInfo>>

// 전체 단축키
get_all_shortcuts(tool: String) -> Vec<CategoryShortcuts>
```

## 향후 개발 계획

- [ ] 사용자 커스텀 단축키 추가 기능
- [ ] 단축키 충돌 경고 시스템
- [ ] 단축키 치트시트 PDF 내보내기
- [ ] VSCode, Sublime Text 등 추가 도구 지원
- [ ] 다크/라이트 테마 토글
- [ ] 단축키 연습 모드
- [ ] 클라우드 동기화

## 문제 해결

### Rust 빌드 오류
```bash
# Rust 재설치
rustup update
```

### Node.js 의존성 오류
```bash
# node_modules 삭제 후 재설치
rm -rf node_modules
npm install
```

### Tauri CLI 오류
```bash
# Tauri CLI 재설치
npm install -D @tauri-apps/cli
```

## 라이선스

MIT License

## 기여하기

버그 리포트나 기능 제안은 GitHub Issues로 등록해주세요!
