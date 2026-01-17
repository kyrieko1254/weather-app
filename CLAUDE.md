# 날씨 알리미 앱

OpenWeatherMap API를 사용한 날씨 조회 웹 애플리케이션

## 기술 스택

- HTML, CSS, JavaScript
- Vite (빌드 도구)
- OpenWeatherMap API

## 프로젝트 구조

```
weather-app/
├── index.html        # 메인 HTML 파일
├── src/
│   ├── main.js       # API 호출 및 앱 로직
│   └── style.css     # 스타일시트
├── .env              # API 키 저장 (git 제외)
├── package.json      # 프로젝트 설정
└── .gitignore        # git 제외 파일 목록
```

## 실행 방법

```bash
npm install
npm run dev
```

## 환경 변수

`.env` 파일에 OpenWeather API 키 설정 필요:

```
VITE_OPENWEATHER_API_KEY=your_api_key
```
