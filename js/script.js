/* Script portofolio Nadilla Fratiwi */

/* ===== Data: ganti nama file foto sesuai milikmu (folder assets/) ===== */
const PROJECTS = [
  { cat: "data",   tag: "Data Analyst",         title: "Kepuasan Mahasiswa terhadap Ruangan Kelas", img: "survei kepuasan kelas.jpg",
    desc: "Mengumpulkan data 100 responden lewat Google Forms, lalu menguji validitas, reliabilitas, dan normalitas.", stack: "Excel, SPSS, Google Forms" },
  { cat: "data",   tag: "Data Analyst",         title: "Analisis Data Tiket Pesawat", img: "tiket pesawat.jpg",
    desc: "Mengambil data dengan web scraping, menggabungkan, dan membersihkannya sebelum dianalisis.", stack: "Octoparse, KNIME, OpenRefine" },
  { cat: "data",   tag: "Business Intelligence", title: "Sentimen Media Sosial X tentang Banjir Aceh", img: "gambar sentimen.jpg",
    desc: "Menganalisis opini masyarakat dan mengidentifikasi kecenderungan sentimen terhadap banjir di Aceh.", stack: "Google Colab, Orange" },
  { cat: "web",    tag: "Web Development",      title: "Website Nadellea Florist", img: "gambar web-buket.jpg",
    desc: "Website katalog buket dengan tampilan informatif dan mudah digunakan.", stack: "HTML, CSS, JavaScript, Bootstrap" },
  { cat: "web",    tag: "Web Application",      title: "Sistem Peminjaman Ruangan", img: "sistem peminjaman ruangan.jpg",
    desc: "Aplikasi web untuk meminjam ruangan, dengan fitur untuk pengguna dan administrator.", stack: "Java, JSP, MySQL" },
  { cat: "mobile", tag: "Mobile Application",   title: "Aplikasi Absensi Mahasiswa", img: "app absensi.jpg",
    desc: "Aplikasi Flutter dengan registrasi, login, dan pencatatan kehadiran.", stack: "Flutter, SQLite, PHP, REST API, MySQL" }
];
const BOUQUETS = ["buket1.jpeg", "buket2.jpeg", "buket3.jpeg", "buket5.jpeg", "buket6.jpeg", "buket7.jpeg", "buket8.jpeg", "buket9.jpeg", "buket10.jpeg", "buket11.jpeg", "buket12.jpeg", "kumpulan buket.jpeg"];

/* Tombol foto; bila file belum ada, tampil kotak berisi label */
function thumb(src, label) {
  return `<button type="button" class="thumb" data-label="${label}" data-title="${label}" data-full="${encodeURI(src)}">
    <img src="${encodeURI(src)}" alt="${label}" loading="lazy" onerror="this.parentElement.classList.add('missing');this.remove()"></button>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Tampilkan proyek dan galeri */
  document.getElementById("projectList").innerHTML = PROJECTS.map(p => `
    <article class="col-md-6 col-lg-4 project" data-cat="${p.cat}">
      <div class="card-project">
        ${thumb("img/" + p.img, p.title)}
        <p class="tag">${p.tag}</p>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <p class="stack">${p.stack}</p>
      </div>
    </article>`).join("");
  document.getElementById("galleryList").innerHTML =
    BOUQUETS.map((f, i) => thumb("buket/" + f, "Buket " + (i + 1))).join("");

  /* 2. Efek mengetik pada hero */
  const roles = ["Mahasiswa Sistem Informasi", "Data Analyst Enthusiast", "Web & Application Developer", "Entrepreneur"];
  const typed = document.getElementById("typed");
  let r = 0, c = 0, deleting = false;
  function type() {
    const word = roles[r];
    typed.textContent = word.slice(0, c);
    if (!deleting && c < word.length) c++;
    else if (!deleting) { deleting = true; return setTimeout(type, 1400); }
    else if (c > 0) c--;
    else { deleting = false; r = (r + 1) % roles.length; }
    setTimeout(type, deleting ? 40 : 80);
  }
  if (reduceMotion) typed.textContent = roles[0]; else type();

  /* 3. Navbar: bayangan saat scroll, tutup menu setelah klik (mobile), tombol ke atas */
  const navbar = document.getElementById("navbar");
  const toTop = document.getElementById("toTop");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 10);
    toTop.hidden = window.scrollY < 400;
  });
  const menu = document.getElementById("menu");
  document.querySelectorAll("#menu .nav-link").forEach(link =>
    link.addEventListener("click", () => {
      if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    })
  );
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* 4. Filter proyek: Semua / Data / Web / Mobile */
  const buttons = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");
  buttons.forEach(btn =>
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      projects.forEach(p => p.classList.toggle("is-hidden", f !== "all" && p.dataset.cat !== f));
    })
  );

  /* 5. Klik foto proyek atau buket untuk memperbesar */
  const modal = new bootstrap.Modal(document.getElementById("photoModal"));
  document.addEventListener("click", e => {
    const t = e.target.closest(".thumb");
    if (!t || t.classList.contains("missing")) return;
    document.getElementById("photoBig").src = t.dataset.full;
    document.getElementById("photoBig").alt = t.dataset.title;
    document.getElementById("photoTitle").textContent = t.dataset.title;
    modal.show();
  });

  /* 6. Validasi formulir kontak, lalu buka aplikasi email */
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) return;
    const name = encodeURIComponent(document.getElementById("name").value.trim());
    const email = document.getElementById("email").value.trim();
    const msg = encodeURIComponent(document.getElementById("message").value.trim() + "\n\nDari: " + email);
    window.location.href = `mailto:nadillafratiwi@gmail.com?subject=Pesan dari ${name}&body=${msg}`;
    form.reset();
    form.classList.remove("was-validated");
  });

  /* 7. Tahun footer */
  document.getElementById("year").textContent = new Date().getFullYear();
});