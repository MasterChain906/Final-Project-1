// ===== MOVIE DATA WITH REAL POSTER IMAGES =====
const MOVIES = [
  {
    id:1, title:"Interstellar", year:2014, genre:"Sci-Fi", rating:8.7,
    director:"Christopher Nolan",
    poster:"https://waxworkrecords.com/cdn/shop/files/Interstellar_Cover_1800x1800.jpg?v=1733159068",
    bg:"",
    desc:"A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."
  },
  {
    id:2, title:"Inception", year:2010, genre:"Thriller", rating:8.8,
    director:"Christopher Nolan",
    poster:"https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    bg:"",
    desc:"A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea."
  },
  {
    id:15, title:"The Truman Show", year:1998, genre:"Drama", rating:8.2,
    director:"Peter Weir",
    poster:"https://imgs.search.brave.com/i6lmszahdsF0WZqqrP12dTkcbKgfnfMRNqub_J0H_AA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzI4LzQ1/L2MyLzI4NDVjMjk0/OTI3NDMyNTc3ZTNh/NmVlOTAyZmJhMzk1/LmpwZw",
    bg:"",
    desc:"An insurance salesman begins to suspect that his whole life is actually some sort of reality TV show."
  },
  {
    id:3, title:"The Godfather", year:1972, genre:"Drama", rating:9.2,
    director:"Francis Ford Coppola",
    poster:"https://imgs.search.brave.com/tNNuOkewpTqK9twBeZMqOmE0tkHhOcfEHPbQ5mIH4FY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuanVzdHdhdGNo/LmNvbS9wb3N0ZXIv/MjM5ODYwNzIwL3Mz/MzIvdGhlLWdvZGZh/dGhlci1wYXJ0LWlp/aS5qcGc",
    bg:"",
    desc:"The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son."
  },
  {
    id:4, title:"Parasite", year:2019, genre:"Thriller", rating:8.5,
    director:"Bong Joon-ho",
    poster:"https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    bg:"",
    desc:"Greed and class discrimination threaten the newly formed symbiotic relationship between two families."
  },
  {
    id:5, title:"Mad Max: Fury Road", year:2015, genre:"Action", rating:8.1,
    director:"George Miller",
    poster:"https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    bg:"",
    desc:"In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in a high-speed chase."
  },
  {
    id:6, title:"The Grand Budapest Hotel", year:2014, genre:"Comedy", rating:8.1,
    director:"Wes Anderson",
    poster:"https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",
    bg:"",
    desc:"A concierge who runs a famous European hotel between the wars befriends a young lobby boy."
  },
  {
    id:7, title:"Green Book", year:2018, genre:"Drama", rating:8.2,
    director:"Peter Farrelly",
    poster:"https://imgs.search.brave.com/4cV_X5CoG0H6GpWV8tvU_7ikUNRqKUBfkmy2ATrvFFs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL00v/TVY1Qk5EVTVZVE5t/TW1JdE4yUXhOeTAw/T0dRMExUZzVNVGN0/TnpGbVlqRXpaamN3/TjJVd1hrRXlYa0Zx/Y0djQC5qcGc",
    bg:"",
    desc:"A working-class Italian-American bouncer becomes the driver for an African-American classical pianist on a tour of venues through the 1960s American South."
  },
  {
    id:16, title:"Spirited Away", year:2001, genre:"Animation", rating:8.6,
    director:"Hayao Miyazaki",
    poster:"https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    bg:"",
    desc:"A sullen 10-year-old ends up in a world ruled by gods, spirits, and witches while searching for her parents."
  },
  {
    id:8, title:"Get Out", year:2017, genre:"Horror", rating:7.8,
    director:"Jordan Peele",
    poster:"https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg",
    bg:"",
    desc:"A young Black man visits his white girlfriend's family estate — and discovers a terrifying secret."
  },
  {
    id:9, title:"La La Land", year:2016, genre:"Romance", rating:8.0,
    director:"Damien Chazelle",
    poster:"https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    bg:"",
    desc:"A jazz pianist and an aspiring actress fall in love while pursuing their dreams in Los Angeles."
  },
  {
    id:10, title:"Dune", year:2021, genre:"Sci-Fi", rating:8.0,
    director:"Denis Villeneuve",
    poster:"https://imgs.search.brave.com/r4lcYGN_gjzmxu7K-4UZ_FBKKScuArDaYy3hY56fcB0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMtcHJkLmlnbmlt/Z3MuY29tLzIwMjEv/MDgvMDkvZHVuZS1i/dXR0b24tMjAyMS0x/NjI4NTQyMTczNzc2/LmpwZw",
    bg:"",
    desc:"A noble family becomes embroiled in a war for control over a desert planet with vast resources."
  },
  {
    id:11, title:"Joker", year:2019, genre:"Drama", rating:8.3,
    director:"Todd Phillips",
    poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    bg:"",
    desc:"A failed comedian descends into madness and becomes the criminal overlord of Gotham City."
  },
  {
    id:12, title:"Spider-Man: Across the Spider-Verse", year:2023, genre:"Animation", rating:8.5,
    director:"Joaquim Dos Santos",
    poster:"https://imgs.search.brave.com/hEpRJoh4HL8CaFgweE83So4Jy-m2liPVJnYoR1dfOuw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kYWls/eXV0YWhjaHJvbmlj/bGUuY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDIzLzA2LzIy/U3BpZGVyLU1hbi1B/Y3Jvc3MtdGhlLVNw/aWRlci1WZXJzZTIy/LS02MjZ4OTAwLmpw/Zw",
    bg:"",
    desc:"Traveling across the multiverse, Miles Morales meets a new team of Spider-People, made up of heroes from different dimensions. But when the heroes clash over how to deal with a new threat, Miles finds himself at a crossroads."
  },
  {
    id:13, title:"Intouchables", year:2001, genre:"Comedy", rating:8.5,
    director:"Olivier Nakache",
    poster:"https://imgs.search.brave.com/Qy82QAoVO2mNWmxeNFfFf8OLg8wTTs7Lh9sk60_ZrCk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2FiLzU1/L2YzL2FiNTVmM2Nm/ZWQ1MjYxMTQ5MTkx/MDUzNDZjOTQyOWM3/LmpwZw",
    bg:"",
    desc:"After he becomes a quadriplegic from a paragliding accident, an aristocrat hires a young man from the projects to be his caregiver."
  },
  {
    id:14, title:"The Wolf of Wall Street", year:2013, genre:"Comedy", rating:8.2,
    director:"Martin Scorsese",
    poster:"https://imgs.search.brave.com/ApaV_n4ZQeBrLtF_BGDUY_l3MKo1uliQibPS95qodHs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtbmEuc3NsLWlt/YWdlcy1hbWF6b24u/Y29tL2ltYWdlcy9J/LzkxZyt6bjdTQ2NM/LmpwZw",
    bg:"",
    desc:"Based on the true story of Jordan Belfort, from his rise to a wealthy stock-broker living the high life to his fall involving crime, corruption and the federal government."
  },


];

// ===== NAVBAR SCROLL =====
$(window).scroll(function () {
  if ($(this).scrollTop() > 60) $('#mainNav').addClass('scrolled');
  else $('#mainNav').removeClass('scrolled');
});


// ===== STATS COUNTER =====
function animateCounter($el) {
  const target = parseInt($el.data('target'));
  const duration = 1800;
  const step = Math.ceil(target / (duration / 16));
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    $el.text(current >= 1000000 ? (current/1000000).toFixed(1)+'M' : current >= 1000 ? Math.round(current/1000)+'K' : current);
    if (current >= target) clearInterval(timer);
  }, 16);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { animateCounter($(entry.target)); counterObserver.unobserve(entry.target); }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

// ===== HOME: TOP PICKS CARDS =====
function renderTopPicks() {
  const $row = $('#topPicksRow');
  if (!$row.length) return;
  const picks = MOVIES.slice(0, 4);
  picks.forEach((m, i) => $row.append(buildMovieCard(m, i)));
}

function buildMovieCard(m, delay = 0) {
  const stars = '★'.repeat(Math.round(m.rating)) + '☆'.repeat(10 - Math.round(m.rating));
  return `
    <div class="col-6 col-md-3" style="animation-delay:${delay * 0.1}s">
      <div class="movie-card" data-id="${m.id}" onclick="openQuickView(${m.id})">
        <div class="movie-poster">
          <img src="${m.poster}" alt="${m.title}" loading="lazy" onerror="this.style.display='none';this.parentElement.style.background='#1e1e1e'"/>
          <span class="movie-poster-badge">${m.genre}</span>
          <div class="poster-overlay">
            <button class="btn btn-cine btn-sm">Quick View</button>
          </div>
        </div>
        <div class="movie-body">
          <div class="movie-title">${m.title}</div>
          <div class="movie-meta">${m.genre} · ${m.year}</div>
          <div class="rating">
            <big class="fas fa-star">★</big> <small>${m.rating}</small></div>
        </div>
        </div>
      </div>
    </div>`;
}

// ===== QUICK VIEW MODAL =====
function openQuickView(id) {
  const m = MOVIES.find(x => x.id === id);
  if (!m) return;
  $('#modalMovieTitle').text(m.title);
  $('#modalMovieBody').html(`
    <div class="d-flex gap-3 align-items-start">
      <img src="${m.poster}" alt="${m.title}" class="modal-poster" onerror="this.style.display='none'"/>
      <div>
        <p class="mb-2"><span class="modal-info-label">Director</span><br>${m.director}</p>
        <p class="mb-2"><span class="modal-info-label">Genre</span><br>${m.genre}</p>
        <p class="mb-2"><span class="modal-info-label">Year</span><br>${m.year}</p>
        <p class="mb-2"><span class="modal-info-label">Rating</span><br><span style="color:var(--red)">${'★'.repeat(Math.round(m.rating))}</span> ${m.rating}/10</p>
        <p class="mt-2" style="color:var(--muted);font-size:0.9rem">${m.desc}</p>
      </div>
    </div>
  `);
  new bootstrap.Modal(document.getElementById('quickViewModal')).show();
}

// ===== NEWSLETTER =====
$('#newsletterForm').on('submit', function (e) {
  e.preventDefault();
  const email = $('#nlEmail').val().trim();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const $msg = $('#nlMessage');
  if (!emailRe.test(email)) {
    $msg.html('<span style="color:var(--red)">Please enter a valid email address.</span>').show();
    return;
  }
  $msg.html('<span style="color:#4ade80"><i class="bi bi-check-circle-fill me-1"></i>You\'re in! Welcome to CineVault.</span>').show();
  $('#nlEmail').val('');
});

// ===== FADE-IN =====
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) $(entry.target).css({ opacity: 1, transform: 'translateY(0)' });
  });
}, { threshold: 0.1 });

$(document).ready(function () {
  $('section').css({ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.6s ease, transform 0.6s ease' });
  document.querySelectorAll('section').forEach(el => fadeObserver.observe(el));
  renderTopPicks();
  $('.social-icon').hover(
    function () { $(this).css('transform', 'scale(1.3) translateY(-2px)'); },
    function () { $(this).css('transform', 'scale(1) translateY(0)'); }
  );
});
