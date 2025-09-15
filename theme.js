// theme.js
// - menerapkan tema dark sejak awal (menggunakan class 'dark' di <html>)
// - menyuntikkan tombol toggle di pojok kanan atas di SEMUA halaman

(function earlyApply(){
  try{
    if(localStorage.getItem('AJIB_THEME')==='dark'){
      document.documentElement.classList.add('dark');
    }
  }catch(e){}
})();

window.addEventListener('DOMContentLoaded', ()=>{
  // inject toggle button
  const btn = document.createElement('button');
  btn.id = 'themeToggle';
  btn.className = 'theme-toggle';
  btn.setAttribute('aria-label','Toggle theme');
  btn.innerHTML = `
    <div class="toggle-rail">
      <!-- matahari -->
      <svg viewBox="0 0 24 24"><path d="M6.76 4.84l-1.8-1.79-1.42 1.41 1.79 1.8 1.43-1.42zm10.48 0l1.8-1.79 1.42 1.41-1.79 1.8-1.43-1.42zM12 4h0V1h0v3zm0 19h0v-3h0v3zM4 13H1v-2h3v2zm22 0h-3v-2h3v2zM6.76 19.16l-1.43 1.42-1.79-1.8 1.42-1.41 1.8 1.79zm10.48 0l1.43 1.42 1.79-1.8-1.42-1.41-1.8 1.79zM12 8a4 4 0 100 8 4 4 0 000-8z"/></svg>
      <!-- bulan -->
      <svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
    </div>`;
  document.body.appendChild(btn);

  btn.addEventListener('click', ()=>{
    const dark = document.documentElement.classList.toggle('dark');
    try{ localStorage.setItem('AJIB_THEME', dark ? 'dark' : 'light'); }catch(e){}
  });

  // auto-highlight sidebar active item bila ada data-route
  const file = (location.pathname.split('/').pop() || '').toLowerCase();
  document.querySelectorAll('.side-item[data-route]').forEach(b=>{
    const r=(b.getAttribute('data-route')||'').toLowerCase();
    b.classList.toggle('active', r===file);
  });
});
