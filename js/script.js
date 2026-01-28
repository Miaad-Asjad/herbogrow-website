//  MOBILE MENU TOGGLE 
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

// SMOOTH SCROLL FOR NAV LINKS
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    targetSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    // close mobile menu after click
    document.getElementById("navLinks").classList.remove("show");
  });
});

// SCROLL ANIMATIONS 
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".animate").forEach(el => observer.observe(el));
