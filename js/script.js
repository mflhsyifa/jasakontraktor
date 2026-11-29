// Animasi muncul saat scroll (AOS)
if (window.AOS) AOS.init({ duration: 700, once: true });

// Lightbox galeri
if (window.GLightbox) GLightbox({ selector: '.glightbox' });

// Tombol kembali ke atas
const toTop = document.getElementById('toTop');
if (toTop) {
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('show', window.scrollY > 400);
  });
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Dropdown jenis kolam
document.querySelectorAll('#welcome .dropdown-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    item.closest('.dropdown').querySelector('.dropdown-toggle').textContent = item.textContent;
  });
});

// Menu: tutup offcanvas dulu, baru scroll ke section (di HP)
const navOffcanvas = document.getElementById('navbarleft');
document.querySelectorAll('#navbarleft a[href^="#"]:not([href="#"]):not(.dropdown-toggle)').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const go = () => target.scrollIntoView({ behavior: 'smooth' });
    const oc = bootstrap.Offcanvas.getInstance(navOffcanvas);
    if (oc && navOffcanvas.classList.contains('show')) {
      navOffcanvas.addEventListener('hidden.bs.offcanvas', go, { once: true });
      oc.hide();
    } else {
      go();
    }
  });
});
