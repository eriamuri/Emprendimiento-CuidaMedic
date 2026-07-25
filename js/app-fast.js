/**
 * CuidaMed Fast Engine & Responsive Controller
 * Optimized for instant page transitions and auto-adjusting screen views
 */

(function () {
    // 1. View Mode Preference (Phone Mockup vs Desktop Fullscreen)
    const savedMode = localStorage.getItem("cuidaMed_viewMode");
    if (savedMode === "desktop") {
        document.body.classList.add("desktop-view");
    }

    // Insert View Mode Toggle Button for Desktop users
    function createViewToggle() {
        if (window.innerWidth <= 500) return; // Skip on real mobile devices
        
        const btn = document.createElement("button");
        btn.className = "view-mode-toggle";
        btn.id = "cuidaMedViewToggle";
        
        const isDesktop = document.body.classList.contains("desktop-view");
        btn.innerHTML = isDesktop ? "📱 Modo Celular" : "🖥️ Vista Completa";
        
        btn.addEventListener("click", () => {
            document.body.classList.toggle("desktop-view");
            const newIsDesktop = document.body.classList.contains("desktop-view");
            btn.innerHTML = newIsDesktop ? "📱 Modo Celular" : "🖥️ Vista Completa";
            localStorage.setItem("cuidaMed_viewMode", newIsDesktop ? "desktop" : "phone");
        });
        
        document.body.appendChild(btn);
    }

    // 2. High-performance Instant Link Prefetching
    const prefetchedUrls = new Set();

    function prefetchPage(url) {
        if (!url || url.startsWith("#") || url.startsWith("javascript:") || prefetchedUrls.has(url)) return;
        prefetchedUrls.add(url);

        const link = document.createElement("link");
        link.rel = "prefetch";
        link.href = url;
        link.as = "document";
        document.head.appendChild(link);
    }

    function initFastNavigation() {
        // Prefetch on hover/touchstart
        document.addEventListener("mouseover", (e) => {
            const anchor = e.target.closest("a");
            if (anchor && anchor.href && anchor.origin === location.origin) {
                prefetchPage(anchor.getAttribute("href"));
            }
        }, { passive: true });

        document.addEventListener("touchstart", (e) => {
            const anchor = e.target.closest("a");
            if (anchor && anchor.href && anchor.origin === location.origin) {
                prefetchPage(anchor.getAttribute("href"));
            }
        }, { passive: true });
    }

    // 3. Optimized Live Clock (Updates DOM only when time string changes)
    let lastTimeStr = "";
    function updateClockFast() {
        const timeEl = document.getElementById("status-time");
        if (!timeEl) return;

        const now = new Date();
        const hours = String(now.getHours()).padStart(2, "0");
        const minutes = String(now.getMinutes()).padStart(2, "0");
        const timeStr = `${hours}:${minutes}`;

        if (timeStr !== lastTimeStr) {
            timeEl.textContent = timeStr;
            lastTimeStr = timeStr;
        }
    }

    // Initialize as soon as DOM is ready
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            createViewToggle();
            initFastNavigation();
            updateClockFast();
            setInterval(updateClockFast, 5000);
        });
    } else {
        createViewToggle();
        initFastNavigation();
        updateClockFast();
        setInterval(updateClockFast, 5000);
    }
})();
