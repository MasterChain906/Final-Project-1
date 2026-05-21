// movies.js — depends on MOVIES array from main.js

let filtered = [...MOVIES];

function renderMovies(list) {
  const $grid = $('#moviesGrid');
  const $no = $('#noResults');
  const $count = $('#resultsCount');
  $grid.empty();
  if (!list.length) { $no.show(); $count.text(''); return; }
  $no.hide();
  $count.text(`Showing ${list.length} of ${MOVIES.length} films`);
  list.forEach((m, i) => $grid.append(buildMovieCard(m, i)));
}

function applyFilters() {
  const search = $('#searchInput').val().toLowerCase();
  const genre = $('#genreFilter').val();
  const sort = $('#sortFilter').val();

  filtered = MOVIES.filter(m => {
    const matchSearch = !search || m.title.toLowerCase().includes(search) || m.director.toLowerCase().includes(search);
    const matchGenre = !genre || m.genre === genre;
    return matchSearch && matchGenre;
  });

  if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
  else if (sort === 'year') filtered.sort((a, b) => b.year - a.year);
  else if (sort === 'title') filtered.sort((a, b) => a.title.localeCompare(b.title));

  renderMovies(filtered);
}

$('#searchBtn, #genreFilter, #sortFilter').on('click change', applyFilters);
$('#searchInput').on('keyup', applyFilters);
$('#clearFilters').on('click', function () {
  $('#searchInput').val(''); $('#genreFilter').val(''); $('#sortFilter').val('rating');
  applyFilters();
});

$(document).ready(() => renderMovies(MOVIES));
