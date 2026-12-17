(() => {
  const map = document.getElementById('visitor-map');
  if (!map) return;

  const resize = () => {
    map.style.setProperty('--visitor-map-scale', Math.min(1, map.clientWidth / 420));
  };
  resize();
  if ('ResizeObserver' in window) {
    new ResizeObserver(resize).observe(map);
  } else {
    window.addEventListener('resize', resize);
  }
})();
