# Windows 빌드 가이드

Tauri 기반 Shortcut Finder GUI를 Windows에서 빌드하는 상세 가이드입니다.

## 사전 준비

### 1. Rust 설치

```powershell
# Rustup 설치 (https://rustup.rs/)
# 다운로드 후 실행
rustup-init.exe

# 설치 확인
rustc --version
cargo --version
```

### 2. Node.js 설치

```powershell
# Node.js 18 이상 설치 (https://nodejs.org/)
# 다운로드 후 실행

# 설치 확인
node --version
npm --version
```

### 3. Visual Studio Build Tools 설치

**방법 1: Visual Studio Installer**
1. Visual Studio 2022 다운로드
2. "Desktop development with C++" 워크로드 선택
3. 설치

**방법 2: Build Tools만 설치**
1. Build Tools for Visual Studio 2022 다운로드
2. "C++ build tools" 선택
3. 설치

### 4. WebView2 Runtime 확인

Windows 10/11에는 기본 포함되어 있습니다.
확인: `C:\Program Files (x86)\Microsoft\EdgeWebView\Application`

## 빌드 단계

### 1. 프로젝트 클론/이동

```powershell
cd C:\DEV\Python\shortcut-finder-gui
```

### 2. 의존성 설치

```powershell
# Node.js 패키지 설치
npm install

# Cargo 의존성은 자동으로 설치됨
```

### 3. 개발 모드 실행 (선택사항)

```powershell
# 개발 서버 실행 - 빌드 전 테스트
npm run tauri dev
```

앱이 실행되면:
- 검색 기능 테스트
- 비교 기능 테스트
- UI 확인

### 4. 프로덕션 빌드

```powershell
# 전체 빌드 (TypeScript 컴파일 + Rust 빌드)
npm run tauri build
```

빌드 시간: 첫 빌드 약 5-10분, 이후 빌드 약 2-3분

### 5. 빌드 출력물 확인

빌드 완료 후 다음 위치에서 파일 확인:

**실행 파일:**
```
src-tauri\target\release\shortcut-finder.exe
```

**설치 프로그램 (MSI):**
```
src-tauri\target\release\bundle\msi\shortcut-finder_0.1.0_x64_en-US.msi
```

**NSIS 설치 프로그램 (선택사항):**
```
src-tauri\target\release\bundle\nsis\shortcut-finder_0.1.0_x64-setup.exe
```

## 빌드 설정 커스터마이징

### tauri.conf.json 수정

```json
{
  "package": {
    "productName": "Shortcut Finder",
    "version": "0.1.0"
  },
  "tauri": {
    "bundle": {
      "identifier": "com.shortcut-finder.app",
      "icon": [
        "icons/32x32.png",
        "icons/128x128.png",
        "icons/icon.ico"
      ],
      "windows": {
        "certificateThumbprint": null,
        "digestAlgorithm": "sha256",
        "timestampUrl": ""
      }
    }
  }
}
```

### 아이콘 변경

1. 아이콘 준비:
   - 32x32.png
   - 128x128.png
   - icon.ico (Windows용)

2. 위치: `src-tauri/icons/`

3. `tauri.conf.json`에서 경로 지정

## 배포

### 실행 파일 배포

```powershell
# 단순 복사
copy src-tauri\target\release\shortcut-finder.exe C:\배포폴더\
```

**필요 파일:**
- `shortcut-finder.exe`
- WebView2 Runtime (Windows 10/11에 기본 포함)

### MSI 설치 프로그램 배포

```powershell
# MSI 파일 배포
copy "src-tauri\target\release\bundle\msi\shortcut-finder_0.1.0_x64_en-US.msi" C:\배포폴더\
```

사용자가 MSI 파일 실행 시 자동 설치

## 문제 해결

### 오류: "Rust compiler not found"

```powershell
# Rust 환경 변수 확인
echo %CARGO_HOME%
echo %RUSTUP_HOME%

# 재설치
rustup update
```

### 오류: "Visual Studio Build Tools not found"

```powershell
# Visual Studio Installer 실행
# "C++ build tools" 설치 확인
```

### 오류: "npm run tauri not found"

```powershell
# Tauri CLI 설치 확인
npm install -D @tauri-apps/cli

# 또는 전역 설치
npm install -g @tauri-apps/cli
```

### 오류: WebView2 관련 오류

```powershell
# WebView2 Runtime 수동 설치
# https://developer.microsoft.com/microsoft-edge/webview2/
```

### 빌드가 너무 느림

```powershell
# Release 빌드 최적화 레벨 조정
# Cargo.toml에 추가:
# [profile.release]
# opt-level = "z"  # 크기 최적화
# lto = true       # Link Time Optimization
```

## 성능 최적화

### 1. 빌드 크기 줄이기

`src-tauri/Cargo.toml`:
```toml
[profile.release]
opt-level = "z"
lto = true
codegen-units = 1
panic = "abort"
strip = true
```

### 2. 빌드 속도 높이기

```powershell
# Rust 증분 컴파일 활성화
set CARGO_INCREMENTAL=1

# 병렬 빌드
set CARGO_BUILD_JOBS=4
```

### 3. 캐시 활용

```powershell
# sccache 설치 (선택사항)
cargo install sccache
set RUSTC_WRAPPER=sccache
```

## 자동화 스크립트

### build.ps1 (PowerShell)

```powershell
# 전체 빌드 자동화
Write-Host "Starting Shortcut Finder build..."

# 의존성 설치
npm install

# 빌드
npm run tauri build

# 결과 복사
$outputDir = ".\dist"
New-Item -ItemType Directory -Force -Path $outputDir

Copy-Item "src-tauri\target\release\shortcut-finder.exe" $outputDir
Copy-Item "src-tauri\target\release\bundle\msi\*.msi" $outputDir

Write-Host "Build complete! Files in $outputDir"
```

실행:
```powershell
.\build.ps1
```

## 서명 (선택사항)

### 코드 서명 인증서 적용

```powershell
# signtool 사용
signtool sign /f certificate.pfx /p password /tr http://timestamp.digicert.com /td sha256 /fd sha256 shortcut-finder.exe
```

## CI/CD (GitHub Actions 예시)

`.github/workflows/build.yml`:
```yaml
name: Build

on:
  push:
    tags:
      - 'v*'

jobs:
  build-windows:
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - uses: actions-rs/toolchain@v1
        with:
          toolchain: stable
      - run: npm install
      - run: npm run tauri build
      - uses: actions/upload-artifact@v3
        with:
          name: windows-build
          path: src-tauri/target/release/bundle/
```

## 추가 리소스

- [Tauri 공식 문서](https://tauri.app/v1/guides/)
- [Rust 설치 가이드](https://www.rust-lang.org/tools/install)
- [Node.js 다운로드](https://nodejs.org/)
- [Visual Studio Build Tools](https://visualstudio.microsoft.com/downloads/)
