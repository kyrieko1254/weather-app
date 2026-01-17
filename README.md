# 날씨 알리미

OpenWeatherMap API를 활용한 날씨 조회 웹 애플리케이션입니다.

## 주요 기능

- 도시 이름으로 현재 날씨 검색
- 온도(섭씨), 날씨 상태, 습도 표시
- 날씨 상태에 따른 배경색 변경
  - 맑음: 밝은 파란색
  - 흐림: 회색
  - 비: 어두운 파란색

## 기술 스택

- HTML, CSS, JavaScript
- Vite
- OpenWeatherMap API

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. API 키 설정

`.env` 파일을 생성하고 OpenWeatherMap API 키를 설정합니다.

```
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

API 키는 [OpenWeatherMap](https://openweathermap.org/api)에서 무료로 발급받을 수 있습니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속합니다.

### 4. 빌드

```bash
npm run build
```

## 사용 방법

1. 검색창에 도시 이름을 입력합니다 (예: Seoul, Tokyo, New York)
2. "날씨 확인" 버튼을 클릭하거나 Enter 키를 누릅니다
3. 현재 날씨 정보가 화면에 표시됩니다

## 프로젝트 구조

```
weather-app/
├── index.html          # 메인 HTML
├── src/
│   ├── main.js         # API 호출 및 앱 로직
│   └── style.css       # 스타일시트
├── .env                # API 키 (git 제외)
├── .gitignore
├── package.json
└── README.md
```
