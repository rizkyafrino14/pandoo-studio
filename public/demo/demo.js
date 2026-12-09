// Saat demo ditampilkan sebagai pratinjau di dalam halaman utama, sembunyikan bilah Pandoo.
if (window.self !== window.top) document.documentElement.classList.add('embed');
// Tautan di dalam demo hanya contoh.
document.addEventListener('click', (e) => {
  if (e.target.closest('a[href="#"]')) e.preventDefault();
});
