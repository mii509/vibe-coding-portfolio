const API_KEY = "82985e4693a20e1df7bc60b86bb4be93";
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`;
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");
const movieGridEl = document.getElementById("movie-grid");
const headerEl = document.querySelector(".header");

function formatReleaseDate(dateString) {
  if (!dateString) return "개봉일 미정";

  const [year, month, day] = dateString.split("-");
  return `${year}년 ${Number(month)}월 ${Number(day)}일`;
}

function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const posterWrap = document.createElement("div");
  posterWrap.className = "movie-card__poster-wrap";

  if (movie.poster_path) {
    const img = document.createElement("img");
    img.className = "movie-card__poster";
    img.src = `${IMAGE_BASE}${movie.poster_path}`;
    img.alt = movie.title;
    img.loading = "lazy";
    posterWrap.appendChild(img);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "movie-card__poster movie-card__poster--placeholder";
    placeholder.textContent = "포스터 없음";
    posterWrap.appendChild(placeholder);
  }

  const title = document.createElement("h4");
  title.className = "movie-card__title";
  title.textContent = movie.title;

  const releaseDate = document.createElement("p");
  releaseDate.className = "movie-card__date";
  releaseDate.textContent = formatReleaseDate(movie.release_date);

  const rating = document.createElement("p");
  rating.className = "movie-card__rating";
  rating.innerHTML = `<span>★</span> ${movie.vote_average.toFixed(1)}`;

  card.appendChild(posterWrap);
  card.appendChild(title);
  card.appendChild(releaseDate);
  card.appendChild(rating);

  return card;
}

async function fetchNowPlayingMovies() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`API 요청 실패 (${response.status})`);
    }

    const data = await response.json();
    loadingEl.hidden = true;

    if (!data.results || data.results.length === 0) {
      errorEl.textContent = "현재 상영 중인 영화가 없습니다.";
      errorEl.hidden = false;
      return;
    }

    data.results.forEach((movie) => {
      movieGridEl.appendChild(createMovieCard(movie));
    });
  } catch (err) {
    loadingEl.hidden = true;
    errorEl.textContent = `영화를 불러오지 못했습니다: ${err.message}`;
    errorEl.hidden = false;
  }
}

window.addEventListener("scroll", () => {
  headerEl.classList.toggle("header--scrolled", window.scrollY > 50);
});

fetchNowPlayingMovies();
