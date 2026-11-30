/**
 * One Field Geometry — Main JavaScript
 * Core interactions: navigation, tabs, smooth scroll
 */

(function() {
    'use strict';

    // Mobile navigation toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navList = document.querySelector('.nav-list');

    if (navToggle && navList) {
        navToggle.addEventListener('click', () => {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !expanded);
            navList.classList.toggle('active');
        });

        // Close nav on link click
        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.setAttribute('aria-expanded', 'false');
                navList.classList.remove('active');
            });
        });

        // Close nav on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navList.classList.contains('active')) {
                navToggle.setAttribute('aria-expanded', 'false');
                navList.classList.remove('active');
                navToggle.focus();
            }
        });
    }

    // Phenomena atlas tabs
    const atlasTabs = document.querySelectorAll('.atlas-tab');
    const atlasPanels = document.querySelectorAll('.atlas-panel');

    atlasTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;

            atlasTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            atlasPanels.forEach(p => p.classList.remove('active'));

            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            document.getElementById(`panel-${target}`)?.classList.add('active');
        });

        // Keyboard navigation
        tab.addEventListener('keydown', (e) => {
            const tabs = Array.from(atlasTabs);
            const idx = tabs.indexOf(tab);
            let newIdx = idx;

            if (e.key === 'ArrowRight') newIdx = (idx + 1) % tabs.length;
            else if (e.key === 'ArrowLeft') newIdx = (idx - 1 + tabs.length) % tabs.length;
            else if (e.key === 'Home') newIdx = 0;
            else if (e.key === 'End') newIdx = tabs.length - 1;
            else return;

            e.preventDefault();
            tabs[newIdx].focus();
            tabs[newIdx].click();
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
                const targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight;
                window.scrollTo({ top: targetPos, behavior: 'smooth' });
                target.focus({ preventScroll: true });
            }
        });
    });

    // Active nav highlighting on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-list a[href^="#"]');

    const observerOptions = { rootMargin: '-100px 0px -60% 0px', threshold: 0 };
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));

    // Reduce motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
        document.documentElement.style.scrollBehavior = 'auto';
        document.querySelectorAll('*').forEach(el => {
            el.style.animationDuration = '0.01ms';
            el.style.transitionDuration = '0.01ms';
        });
    }

})();