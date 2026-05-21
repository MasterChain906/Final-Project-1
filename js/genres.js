// ===== GENRES PAGE =====
$(document).ready(function () {
  // jQuery hover glow on genre cards
  $('.genre-card').each(function () {
    const color = $(this).css('--gc') || '#c9a84c';
    $(this).hover(
      function () {
        $(this).css('box-shadow', `0 0 30px rgba(0,0,0,0.4)`);
      },
      function () {
        $(this).css('box-shadow', '');
      }
    );
  });

  // Animate orbit dot
  let angle = 0;
  const radius = 110;
  function rotateOrbit() {
    angle += 0.8;
    const rad = (angle * Math.PI) / 180;
    const x = Math.cos(rad) * radius;
    const y = Math.sin(rad) * (radius * 0.36);
    const dot = document.querySelector('.orbit-dot');
    if (dot) {
      dot.style.left = `calc(50% + ${x}px)`;
      dot.style.top  = `calc(50% + ${y}px)`;
      dot.style.transform = 'translate(-50%, -50%)';
      // Scale to simulate depth
      const scale = 0.7 + 0.3 * ((Math.sin(rad) + 1) / 2);
      dot.style.transform += ` scale(${scale})`;
      dot.style.opacity = (0.5 + 0.5 * ((Math.sin(rad) + 1) / 2)).toString();
    }
    requestAnimationFrame(rotateOrbit);
  }
  rotateOrbit();

  // Staggered card entrance
  $('.genre-card').each(function (i) {
    $(this).css({ opacity: 0, transform: 'scale(0.9) translateY(10px)' });
    setTimeout(() => {
      $(this).css({
        transition: 'opacity 0.5s ease, transform 0.5s ease',
        opacity: 1,
        transform: 'scale(1) translateY(0)'
      });
    }, 80 * i);
  });
});
