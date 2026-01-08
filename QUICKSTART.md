# 빠른 시작 가이드 🚀

Shortcut Finder GUI를 5분 안에 실행하세요!

## 1단계: 사전 준비 확인

### 필수 프로그램 설치 여부 확인

```powershell
# Node.js 확인
node --version
# v18.0.0 이상이어야 합니다

# Rust 확인
rustc --version
cargo --version
```

### 설치되지 않은 경우

**Node.js**
1. https://nodejs.org/ 접속
2. LTS 버전 다운로드 및 설치

**Rust**
1. https://rustup.rs/ 접속
2. rustup-init.exe 다운로드 및 실행
3. 기본 옵션으로 설치

**Visual Studio Build Tools** (Windows)
1. https://visualstudio.microsoft.com/downloads/
2. "Build Tools for Visual Studio 2022" 다운로드
3. "C++ build tools" 워크로드 선택 후 설치

## 2단계: 프로젝트 준비

```powershell
# 프로젝트 디렉토리로 이동
cd C:\DEV\Python\shortcut-finder-gui

# Node.js 의존성 설치 (최초 1회만)
npm install
```

설치 시간: 약 1-2분

## 3단계: 개발 모드 실행

```powershell
# 애플리케이션 실행
npm run tauri dev
```

- 첫 실행 시: 5-10분 (Rust 컴파일)
- 이후 실행: 30초-1분

**앱이 자동으로 실행됩니다!**

## 4단계: 애플리케이션 사용하기

### 검색 탭 사용

1. **키워드 검색**
   - 검색 모드: "키워드 검색" 선택
   - 키워드 입력: "삭제"
   - 도구 선택: "모든 도구" 또는 특정 도구
   - "검색" 버튼 클릭

2. **단축키 검색**
   - 검색 모드: "단축키 검색" 선택
   - 단축키 입력: "Ctrl+D"
   - "검색" 버튼 클릭

### 비교 탭 사용

1. **도구 간 비교**
   - 비교 모드: "도구 간 비교" 선택
   - 도구 선택: Vi, IntelliJ 체크
   - "도구 비교" 버튼 클릭

2. **기능별 비교**
   - 비교 모드: "기능별 비교" 선택
   - 기능 키워드: "줄 삭제"
   - "기능 비교" 버튼 클릭

### 목록 탭 사용

1. 도구 선택: "IntelliJ IDEA"
2. "목록 보기" 버튼 클릭
3. 카테고리별로 정리된 모든 단축키 확인

## 5단계: 실행 파일 빌드 (배포용)

```powershell
# 프로덕션 빌드
npm run tauri build
```

빌드 시간: 5-10분 (최초), 2-3분 (이후)

### 빌드 결과물

**실행 파일:**
```
src-tauri\target\release\shortcut-finder.exe
```

**설치 프로그램 (MSI):**
```
src-tauri\target\release\bundle\msi\shortcut-finder_0.1.0_x64_en-US.msi
```

## 자주 발생하는 문제

### "Rust compiler not found"

```powershell
# Rust 설치 확인
rustup update
rustup default stable
```

### "Visual Studio Build Tools not found"

- Visual Studio Installer 실행
- "C++ build tools" 설치 확인

### "npm not found"

- Node.js 재설치
- PowerShell 재시작

### 포트 1420이 이미 사용 중

```powershell
# vite.config.ts에서 포트 변경
# server.port: 1421로 수정
```

### Tauri 창이 열리지 않음

```powershell
# WebView2 Runtime 설치 확인
# Windows 10/11은 보통 기본 설치되어 있음
```

## 단축키

- **F5**: 앱 새로고침 (개발 모드)
- **F12**: 개발자 도구 열기 (개발 모드)
- **Ctrl+Q**: 앱 종료

## 다음 단계

- 📖 [상세 README 읽기](./README.md)
- 🔨 [빌드 가이드 확인](./BUILD.md)
- 🐛 버그 발견 시 GitHub Issues에 제보
- 💡 기능 제안 환영!

## 도움이 필요하신가요?

1. README.md 확인
2. BUILD.md의 문제 해결 섹션 확인
3. GitHub Issues에 질문 등록

즐거운 코딩 되세요! 🎉
