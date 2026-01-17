// .env 파일에서 API 키 가져오기
const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

// DOM 요소 선택
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherResult = document.getElementById('weatherResult');
const errorMessage = document.getElementById('errorMessage');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const weatherStatus = document.getElementById('weatherStatus');
const humidity = document.getElementById('humidity');

// 날씨 정보 가져오기
async function fetchWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=kr`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('도시를 찾을 수 없습니다');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
}

// 날씨 상태에 따른 배경색 변경
function updateBackground(weatherMain) {
  // 기존 날씨 클래스 제거
  document.body.classList.remove('weather-clear', 'weather-clouds', 'weather-rain');

  // 날씨 상태에 따라 클래스 추가
  if (weatherMain === 'Clear') {
    document.body.classList.add('weather-clear');
  } else if (weatherMain === 'Clouds') {
    document.body.classList.add('weather-clouds');
  } else if (['Rain', 'Drizzle', 'Thunderstorm'].includes(weatherMain)) {
    document.body.classList.add('weather-rain');
  }
}

// 날씨 정보 표시
function displayWeather(data) {
  const weatherMain = data.weather[0].main;

  cityName.textContent = data.name;
  temperature.textContent = `${Math.round(data.main.temp)}°C`;
  weatherStatus.textContent = data.weather[0].description;
  humidity.textContent = `${data.main.humidity}%`;

  // 배경색 변경
  updateBackground(weatherMain);

  weatherResult.classList.remove('hidden');
  errorMessage.classList.add('hidden');
}

// 에러 메시지 표시
function displayError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove('hidden');
  weatherResult.classList.add('hidden');
}

// 날씨 검색 실행
async function searchWeather() {
  const city = cityInput.value.trim();

  if (!city) {
    displayError('도시 이름을 입력해주세요');
    return;
  }

  try {
    const weatherData = await fetchWeather(city);
    displayWeather(weatherData);
  } catch (error) {
    displayError('도시를 찾을 수 없습니다. 다시 확인해주세요.');
  }
}

// 이벤트 리스너 등록
searchBtn.addEventListener('click', searchWeather);

// 엔터 키로도 검색 가능
cityInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    searchWeather();
  }
});
