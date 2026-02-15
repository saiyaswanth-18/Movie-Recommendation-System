let all_movies=[]
let random60=[]
const search_movie=document.getElementById('search_movie')

const movies_container=document.getElementById('movie_grid')
// const mve=document.querySelectorAll('.card')
fetch('../static/js/movies.json')
.then((res)=>res.json())
.then(movies=>{
  random60 = getRandomMovies(movies, 60);
  movies.forEach(movie => {
    all_movies.push(movie)
  });
  random60.forEach((movie)=>{
  const p=document.createElement('div')
  p.className='card'
  p.innerHTML=`
  <img src="${movie.movie_poster}">
  <p>${movie.title}</P>
    <div class="overlay">
      Recommend Similar Movies
  </div>
  `
  movies_container.appendChild(p)
})
})
.catch(err => console.error(err))

function getRandomMovies(movies, count) {
  const shuffled = [...movies]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random()*(i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled.slice(0, count)
}
function recommend_movies(movie_name) {
  fetch("/recommend", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ movie: movie_name })
  })
  .then(res => res.json())
  .then(data => {
    showRecommendations(data);
  });
}

function showRecommendations(movies) {
  search_movie.value="";
  movies_container.innerHTML = "";

  movies.forEach(movie => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${movie.movie_poster}">
      <p>${movie.title}</p>
        <div class="overlay">
      Recommend Similar Movies
  </div>
    `;
    movies_container.appendChild(card);
  });
}

movies_container.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  const title = card.querySelector("p").innerText;
  recommend_movies(title);
});

movies_container.addEventListener("mouseover", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  card.classList.add('recommend_movie_view')
  recommend_movies(title);
});

search_movie.addEventListener("input", () => {
  const value = search_movie.value.toLowerCase().trim();

  if (value === "") {
    renderMovies(random60);             
    return;
  }

  const filtered = all_movies.filter(movie =>
    movie.title.toLowerCase().includes(value)
  );

  renderMovies(filtered);
});


function renderMovies(movies) {
  movies_container.innerHTML = "";

  movies.forEach(movie => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${movie.movie_poster}">
      <p>${movie.title}</p>
      <div class="overlay">Recommend Similar Movies</div>
    `;
    movies_container.appendChild(card);
  });
}