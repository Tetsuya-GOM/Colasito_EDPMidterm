/**
 * PF 302 Midterm: Event Driven Programming
 * Logical implementation of all Key Events
 */

// 1. CLICK EVENTS - Sidebar & Navigation
const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');
const themeToggle = document.getElementById('theme-toggle');

const toggleSidebar = () => sidebar.classList.toggle('open');

menuBtn.addEventListener('click', toggleSidebar);
closeBtn.addEventListener('click', toggleSidebar);

// Close sidebar on outside click
document.addEventListener('click', (e) => {
    if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target !== menuBtn) {
        sidebar.classList.remove('open');
    }
});

// Dark Mode Toggle Logic
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeToggle.innerText = document.body.classList.contains('dark-mode') ? "☀️ Light" : "🌙 Dark";
});

// 2. SCROLL EVENTS - Parallax Hero
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const bg = document.querySelector('.parallax-bg');
    const text = document.querySelector('.parallax-text');

    if (scrollY < window.innerHeight) {
        bg.style.transform = `translateY(${scrollY * 0.4}px)`;
        text.style.transform = `translateY(${scrollY * 0.2}px)`;
    }
});

// 3. INTERSECTION OBSERVER - Video Auto-Play & Reveal
const observerOptions = { threshold: 0.4 };

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Feature: Auto play/pause video based on visibility
        if (entry.target.tagName === 'VIDEO') {
            entry.isIntersecting ? entry.target.play() : entry.target.pause();
        }
        
        // Feature: Trigger reveal animations
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal, video').forEach(el => observer.observe(el));

// 4. MOUSE EVENTS - Project Hover Previews
const cards = document.querySelectorAll('.card');
const previewDisplay = document.getElementById('preview-text');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        previewDisplay.innerText = card.getAttribute('data-preview');
    });
    
    card.addEventListener('mouseleave', () => {
        previewDisplay.innerText = "Hover over a project to see details";
    });
});

// 5. KEYBOARD EVENTS - ESC to close & Arrow Navigation
document.addEventListener('keydown', (e) => {
    // ESC key closes sidebar
    if (e.key === "Escape") sidebar.classList.remove('open');

    // Arrow keys for section navigation (scrolls 300px)
    if (e.key === "ArrowDown") window.scrollBy({ top: 300, behavior: 'smooth' });
    if (e.key === "ArrowUp") window.scrollBy({ top: -300, behavior: 'smooth' });
});

// 6. SMART SIDEBAR - Screen Resize Adaptation
window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
        sidebar.classList.remove('open');
    }
});